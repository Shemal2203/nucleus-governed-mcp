"""Read-only SQL guardrails, view allowlist, RBAC row-level security, and timeouts."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re
import sqlite3
import time

from .audit import AuditLedger
from .warehouse import GOVERNED_VIEWS, REGIONS


class GuardrailError(PermissionError):
    """Raised when a SQL statement or execution violates governance controls."""


@dataclass(frozen=True)
class RoleContext:
    """Authenticated caller permissions enforced in the database layer."""

    user_id: str
    role: str
    allowed_regions: tuple[str, ...] | None = None  # None means unrestricted executive access

    def __post_init__(self) -> None:
        if self.allowed_regions is not None:
            invalid = [r for r in self.allowed_regions if r not in REGIONS]
            if invalid:
                raise ValueError(f"Unknown regions in RoleContext: {invalid}")


_FORBIDDEN_KEYWORDS = re.compile(
    r"\b("
    r"INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|ATTACH|DETACH|"
    r"PRAGMA|VACUUM|REINDEX|BEGIN|COMMIT|ROLLBACK|SAVEPOINT|RELEASE|ANALYZE"
    r")\b",
    re.IGNORECASE,
)

_FORBIDDEN_OBJECTS = re.compile(
    r"\b("
    r"sqlite_master|sqlite_schema|sqlite_temp_master|sqlite_temp_schema|"
    r"dim_location|dim_product|fact_weekly_performance"
    r")\b",
    re.IGNORECASE,
)

_SCHEMA_QUALIFIER = re.compile(r"\b(?:main|temp)\s*\.", re.IGNORECASE)
_FROM_JOIN_PATTERN = re.compile(r"\b(?:FROM|JOIN)\s+([a-zA-Z_][a-zA-Z0-9_]*)\b", re.IGNORECASE)
_CTE_NAME_PATTERN = re.compile(r"(?:\bWITH\b|,)\s*([a-zA-Z_][a-zA-Z0-9_]*)\s+AS\s*\(", re.IGNORECASE)


def _mask_string_literals_and_strip_comments(sql: str) -> str:
    """Remove SQL comments and blank out string literals so lexical checks don't misfire."""
    # Remove block comments and line comments outside single/double quotes safely via state scan
    out: list[str] = []
    i = 0
    n = len(sql)
    while i < n:
        ch = sql[i]
        if ch == "-" and i + 1 < n and sql[i + 1] == "-":
            while i < n and sql[i] != "\n":
                i += 1
            out.append(" ")
            continue
        if ch == "/" and i + 1 < n and sql[i + 1] == "*":
            end = sql.find("*/", i + 2)
            if end == -1:
                raise GuardrailError("Unterminated SQL block comment.")
            i = end + 2
            out.append(" ")
            continue
        if ch in ("'", '"'):
            quote = ch
            out.append(quote)
            i += 1
            while i < n:
                if sql[i] == quote:
                    if i + 1 < n and sql[i + 1] == quote:
                        i += 2
                        continue
                    i += 1
                    break
                i += 1
            out.append(quote)
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def _strip_comments_preserve_strings(sql: str) -> str:
    """Strip SQL comments while preserving string literals intact for execution."""
    out: list[str] = []
    i = 0
    n = len(sql)
    while i < n:
        ch = sql[i]
        if ch == "-" and i + 1 < n and sql[i + 1] == "-":
            while i < n and sql[i] != "\n":
                i += 1
            out.append(" ")
            continue
        if ch == "/" and i + 1 < n and sql[i + 1] == "*":
            end = sql.find("*/", i + 2)
            if end == -1:
                raise GuardrailError("Unterminated SQL block comment.")
            i = end + 2
            out.append(" ")
            continue
        if ch in ("'", '"'):
            quote = ch
            start = i
            i += 1
            while i < n:
                if sql[i] == quote:
                    if i + 1 < n and sql[i + 1] == quote:
                        i += 2
                        continue
                    i += 1
                    break
                i += 1
            out.append(sql[start:i])
            continue
        out.append(ch)
        i += 1
    return "".join(out).strip()


def validate_sql(sql: str) -> str:
    """Validate that SQL is a single read-only query against governed semantic views."""
    if not isinstance(sql, str) or not sql.strip():
        raise GuardrailError("Query cannot be empty.")

    cleaned = _strip_comments_preserve_strings(sql)
    masked = _mask_string_literals_and_strip_comments(sql).strip()

    if cleaned.endswith(";"):
        cleaned = cleaned[:-1].rstrip()
    if masked.endswith(";"):
        masked = masked[:-1].rstrip()

    if not cleaned:
        raise GuardrailError("Query cannot be empty.")
    if ";" in masked:
        raise GuardrailError("Multiple SQL statements are prohibited.")

    upper = masked.upper()
    if not (upper.startswith("SELECT") or upper.startswith("WITH")):
        raise GuardrailError("Only read-only SELECT queries are permitted.")
    if "SELECT" not in upper:
        raise GuardrailError("Query must contain a SELECT clause.")

    keyword_match = _FORBIDDEN_KEYWORDS.search(masked)
    if keyword_match:
        raise GuardrailError(f"Disallowed SQL operation: {keyword_match.group(1).upper()}.")

    if _SCHEMA_QUALIFIER.search(masked):
        raise GuardrailError("Schema-qualified table references (main./temp.) are blocked.")

    forbidden_obj = _FORBIDDEN_OBJECTS.search(masked)
    if forbidden_obj:
        raise GuardrailError(
            f"Direct access to system or raw warehouse object '{forbidden_obj.group(1)}' is blocked. "
            "Query governed views (v_*) only."
        )

    cte_names = {m.group(1).lower() for m in _CTE_NAME_PATTERN.finditer(masked)}
    for governed in GOVERNED_VIEWS:
        if governed in cte_names:
            raise GuardrailError(f"CTE names cannot shadow governed view '{governed}'.")

    allowed_relations = set(GOVERNED_VIEWS) | cte_names
    referenced = [m.group(1) for m in _FROM_JOIN_PATTERN.finditer(masked)]
    if not referenced:
        raise GuardrailError("Query must read from at least one governed semantic view.")

    disallowed = [rel for rel in referenced if rel.lower() not in allowed_relations]
    if disallowed:
        raise GuardrailError(
            f"Unknown or ungoverned relation(s): {', '.join(disallowed)}. "
            f"Allowed views: {', '.join(GOVERNED_VIEWS)}."
        )

    return cleaned


def _install_rls_temp_views(conn: sqlite3.Connection, allowed_regions: tuple[str, ...]) -> None:
    """Shadow governed views with TEMP VIEWs filtered strictly to the caller's authorized regions."""
    # Regions are already validated against REGIONS allowlist; single-quote safely anyway.
    if allowed_regions:
        quoted = ", ".join("'" + r.replace("'", "''") + "'" for r in allowed_regions)
        region_filter = f"l.region IN ({quoted})"
    else:
        region_filter = "1 = 0"

    conn.executescript(
        f"""
        CREATE TEMP VIEW v_region_performance AS
        SELECT
            l.region AS region,
            COUNT(DISTINCT l.location_id) AS location_count,
            COUNT(DISTINCT f.week_start) AS weeks_observed,
            ROUND(SUM(f.handle_volume), 2) AS handle_volume,
            ROUND(SUM(f.gross_revenue), 2) AS gross_revenue,
            ROUND(SUM(f.gross_revenue - f.operating_cost), 2) AS net_contribution,
            ROUND(100.0 * SUM(f.gross_revenue) / NULLIF(SUM(f.handle_volume), 0), 2) AS hold_pct,
            ROUND(100.0 * SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.gross_revenue), 0), 2) AS margin_pct,
            ROUND(SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.unit_days), 0), 2) AS yield_per_unit_day,
            ROUND(SUM(f.unit_days) / (7.0 * COUNT(DISTINCT f.week_start)), 1) AS active_units
        FROM main.fact_weekly_performance f
        JOIN main.dim_location l ON f.location_id = l.location_id
        WHERE {region_filter}
        GROUP BY l.region;

        CREATE TEMP VIEW v_network_kpis AS
        SELECT
            COUNT(DISTINCT f.location_id) AS location_count,
            COUNT(DISTINCT f.week_start) AS weeks_observed,
            ROUND(SUM(f.handle_volume), 2) AS handle_volume,
            ROUND(SUM(f.gross_revenue), 2) AS gross_revenue,
            ROUND(SUM(f.gross_revenue - f.operating_cost), 2) AS net_contribution,
            ROUND(100.0 * SUM(f.gross_revenue) / NULLIF(SUM(f.handle_volume), 0), 2) AS hold_pct,
            ROUND(100.0 * SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.gross_revenue), 0), 2) AS margin_pct,
            ROUND(SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.unit_days), 0), 2) AS yield_per_unit_day,
            ROUND(SUM(f.unit_days) / (7.0 * COUNT(DISTINCT f.week_start)), 1) AS active_units
        FROM main.fact_weekly_performance f
        JOIN main.dim_location l ON f.location_id = l.location_id
        WHERE {region_filter};

        CREATE TEMP VIEW v_location_scorecard AS
        SELECT * FROM main.v_location_scorecard l
        WHERE {region_filter};

        CREATE TEMP VIEW v_weekly_trend AS
        SELECT * FROM main.v_weekly_trend l
        WHERE {region_filter};

        CREATE TEMP VIEW v_product_mix AS
        SELECT * FROM main.v_product_mix l
        WHERE {region_filter};
        """
    )


def execute_governed_query(
    db_path: str | Path,
    sql: str,
    role_ctx: RoleContext,
    *,
    max_rows: int = 200,
    timeout_ms: int = 1500,
    audit_log: AuditLedger | None = None,
    tool_name: str = "query_governed_view",
) -> dict:
    """Validate, row-scope, time-bound, execute, and audit a read-only SQL query."""
    if max_rows < 1 or max_rows > 1000:
        raise ValueError("max_rows must be between 1 and 1000.")

    started = time.perf_counter()
    try:
        cleaned_sql = validate_sql(sql)
    except GuardrailError as err:
        elapsed_ms = (time.perf_counter() - started) * 1000.0
        if audit_log is not None:
            audit_log.record(
                user_id=role_ctx.user_id,
                role=role_ctx.role,
                allowed_regions=role_ctx.allowed_regions,
                tool_name=tool_name,
                sql_executed=sql,
                row_count=0,
                latency_ms=elapsed_ms,
                status="BLOCKED",
                block_reason=str(err),
            )
        raise

    resolved = Path(db_path).resolve()
    conn = sqlite3.connect(f"file:{resolved}?mode=ro", uri=True)
    conn.row_factory = sqlite3.Row
    try:
        if role_ctx.allowed_regions is not None:
            _install_rls_temp_views(conn, role_ctx.allowed_regions)

        conn.execute("PRAGMA query_only = ON")
        deadline = time.perf_counter() + (timeout_ms / 1000.0)
        conn.set_progress_handler(lambda: 1 if time.perf_counter() > deadline else 0, 5000)

        wrapped_sql = f"SELECT * FROM ({cleaned_sql}) AS _governed LIMIT ?"
        cursor = conn.execute(wrapped_sql, (max_rows + 1,))
        fetched = cursor.fetchmany(max_rows + 1)
        truncated = len(fetched) > max_rows
        rows = [dict(row) for row in fetched[:max_rows]]
        columns = [desc[0] for desc in cursor.description] if cursor.description else []
    except sqlite3.OperationalError as err:
        elapsed_ms = (time.perf_counter() - started) * 1000.0
        reason = "Query exceeded statement timeout." if "interrupted" in str(err).lower() else str(err)
        if audit_log is not None:
            audit_log.record(
                user_id=role_ctx.user_id,
                role=role_ctx.role,
                allowed_regions=role_ctx.allowed_regions,
                tool_name=tool_name,
                sql_executed=cleaned_sql,
                row_count=0,
                latency_ms=elapsed_ms,
                status="BLOCKED",
                block_reason=reason,
            )
        raise GuardrailError(reason) from err
    finally:
        conn.close()

    elapsed_ms = (time.perf_counter() - started) * 1000.0
    if audit_log is not None:
        audit_log.record(
            user_id=role_ctx.user_id,
            role=role_ctx.role,
            allowed_regions=role_ctx.allowed_regions,
            tool_name=tool_name,
            sql_executed=cleaned_sql,
            row_count=len(rows),
            latency_ms=elapsed_ms,
            status="ALLOWED",
        )

    return {
        "columns": columns,
        "rows": rows,
        "row_count": len(rows),
        "truncated": truncated,
        "latency_ms": round(elapsed_ms, 3),
        "sql": cleaned_sql,
        "role": role_ctx.role,
        "allowed_regions": list(role_ctx.allowed_regions) if role_ctx.allowed_regions is not None else ["ALL"],
    }
