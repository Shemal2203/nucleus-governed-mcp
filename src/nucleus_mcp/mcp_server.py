"""Model Context Protocol (MCP) JSON-RPC 2.0 server exposing governed Nucleus tools."""

from __future__ import annotations

import argparse
from dataclasses import asdict
import json
from pathlib import Path
import sys
import tempfile

from .audit import AuditLedger
from .guardrails import GuardrailError, RoleContext, execute_governed_query
from .warehouse import GOVERNED_VIEWS, REGIONS, build_warehouse

PROTOCOL_VERSION = "2024-11-05"

METRIC_CATALOG = {
    "rule": "No metric is ever computed in application code. All definitions live once in sql/semantic_views.sql.",
    "views": {
        "v_network_kpis": "Authorized network-wide KPI strip (handle, gross revenue, net contribution, hold %, margin %, yield/unit-day, active units).",
        "v_region_performance": "Regional rollup across Ontario, Quebec, West, and Atlantic.",
        "v_location_scorecard": "Site-level performance across 36 locations with tier and unit economics.",
        "v_weekly_trend": "52-week time series by region for trend and anomaly checks.",
        "v_product_mix": "Category economics by region across 8 product categories.",
    },
    "metrics": {
        "handle_volume": "SUM(handle_volume)",
        "gross_revenue": "SUM(gross_revenue)",
        "net_contribution": "SUM(gross_revenue - operating_cost)",
        "hold_pct": "ROUND(100.0 * SUM(gross_revenue) / NULLIF(SUM(handle_volume), 0), 2)",
        "margin_pct": "ROUND(100.0 * SUM(gross_revenue - operating_cost) / NULLIF(SUM(gross_revenue), 0), 2)",
        "yield_per_unit_day": "ROUND(SUM(gross_revenue - operating_cost) / NULLIF(SUM(unit_days), 0), 2)",
    },
}

TOOL_DEFINITIONS = [
    {
        "name": "list_governed_metrics",
        "description": "Return the canonical SQL metric definitions and governed views available to the caller.",
        "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
    },
    {
        "name": "get_executive_summary",
        "description": "Read authorized network KPIs and regional breakdown from v_network_kpis and v_region_performance.",
        "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
    },
    {
        "name": "rank_locations",
        "description": "Rank authorized locations by a governed metric (yield_per_unit_day, net_contribution, gross_revenue, hold_pct, margin_pct).",
        "inputSchema": {
            "type": "object",
            "properties": {
                "metric": {
                    "type": "string",
                    "enum": ["yield_per_unit_day", "net_contribution", "gross_revenue", "hold_pct", "margin_pct"],
                    "default": "yield_per_unit_day",
                },
                "order": {"type": "string", "enum": ["asc", "desc"], "default": "desc"},
                "limit": {"type": "integer", "minimum": 1, "maximum": 50, "default": 5},
            },
            "additionalProperties": False,
        },
    },
    {
        "name": "query_governed_view",
        "description": "Execute a read-only SELECT query strictly against governed v_* semantic views with RLS and timeout guardrails.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "sql": {"type": "string", "minLength": 1},
                "max_rows": {"type": "integer", "minimum": 1, "maximum": 500, "default": 100},
            },
            "required": ["sql"],
            "additionalProperties": False,
        },
    },
    {
        "name": "get_audit_log",
        "description": "Inspect recent audited queries including ALLOWED and BLOCKED calls with latency and SQL.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "limit": {"type": "integer", "minimum": 1, "maximum": 100, "default": 20},
            },
            "additionalProperties": False,
        },
    },
]

_RANK_METRICS = {
    "yield_per_unit_day",
    "net_contribution",
    "gross_revenue",
    "hold_pct",
    "margin_pct",
}


class NucleusMCPServer:
    """In-process and stdio JSON-RPC 2.0 MCP server for governed analytics."""

    def __init__(
        self,
        db_path: str | Path,
        role_ctx: RoleContext | None = None,
        audit_ledger: AuditLedger | None = None,
    ) -> None:
        self.db_path = Path(db_path)
        self.role_ctx = role_ctx or RoleContext(user_id="exec-demo", role="executive", allowed_regions=None)
        self.audit_ledger = audit_ledger or AuditLedger()

    def call_tool(self, name: str, arguments: dict | None = None) -> dict:
        args = arguments or {}
        if name == "list_governed_metrics":
            return {
                **METRIC_CATALOG,
                "caller_role": self.role_ctx.role,
                "allowed_regions": list(self.role_ctx.allowed_regions) if self.role_ctx.allowed_regions is not None else list(REGIONS),
            }

        if name == "get_executive_summary":
            net = execute_governed_query(
                self.db_path,
                "SELECT * FROM v_network_kpis",
                self.role_ctx,
                audit_log=self.audit_ledger,
                tool_name=name,
            )
            regions = execute_governed_query(
                self.db_path,
                "SELECT * FROM v_region_performance ORDER BY net_contribution DESC",
                self.role_ctx,
                audit_log=self.audit_ledger,
                tool_name=name,
            )
            return {
                "network": net["rows"][0] if net["rows"] else {},
                "regions": regions["rows"],
                "sql_executed": [net["sql"], regions["sql"]],
                "role": self.role_ctx.role,
                "allowed_regions": net["allowed_regions"],
            }

        if name == "rank_locations":
            metric = args.get("metric", "yield_per_unit_day")
            if metric not in _RANK_METRICS:
                raise ValueError(f"Unsupported ranking metric '{metric}'.")
            order = str(args.get("order", "desc")).lower()
            if order not in ("asc", "desc"):
                raise ValueError("order must be 'asc' or 'desc'.")
            limit = int(args.get("limit", 5))
            if limit < 1 or limit > 50:
                raise ValueError("limit must be between 1 and 50.")
            sql = (
                "SELECT location_id, location_name, region, tier, active_units, "
                "gross_revenue, net_contribution, hold_pct, margin_pct, yield_per_unit_day "
                f"FROM v_location_scorecard ORDER BY {metric} {order.upper()}, location_id ASC LIMIT {limit}"
            )
            return execute_governed_query(
                self.db_path,
                sql,
                self.role_ctx,
                max_rows=limit,
                audit_log=self.audit_ledger,
                tool_name=name,
            )

        if name == "query_governed_view":
            sql = args.get("sql")
            if not isinstance(sql, str):
                raise ValueError("'sql' string parameter is required.")
            max_rows = int(args.get("max_rows", 100))
            return execute_governed_query(
                self.db_path,
                sql,
                self.role_ctx,
                max_rows=max_rows,
                audit_log=self.audit_ledger,
                tool_name=name,
            )

        if name == "get_audit_log":
            limit = int(args.get("limit", 20))
            return {
                "summary": self.audit_ledger.summary(),
                "entries": [asdict(e) for e in self.audit_ledger.entries(limit=limit)],
            }

        raise KeyError(f"Unknown tool: {name}")

    def handle_message(self, message: dict) -> dict | None:
        """Process one JSON-RPC 2.0 message and return a response dict (or None for notifications)."""
        req_id = message.get("id")
        method = message.get("method")
        params = message.get("params") or {}

        if method == "notifications/initialized":
            return None

        if method == "initialize":
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {
                    "protocolVersion": PROTOCOL_VERSION,
                    "capabilities": {"tools": {"listChanged": False}},
                    "serverInfo": {"name": "nucleus-governed-mcp", "version": "1.0.0"},
                },
            }

        if method == "ping":
            return {"jsonrpc": "2.0", "id": req_id, "result": {}}

        if method == "tools/list":
            return {"jsonrpc": "2.0", "id": req_id, "result": {"tools": TOOL_DEFINITIONS}}

        if method == "tools/call":
            tool_name = params.get("name", "")
            tool_args = params.get("arguments") or {}
            try:
                payload = self.call_tool(tool_name, tool_args)
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "content": [{"type": "text", "text": json.dumps(payload, indent=2)}],
                        "structuredContent": payload,
                        "isError": False,
                    },
                }
            except (GuardrailError, ValueError, KeyError) as err:
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "content": [{"type": "text", "text": f"Governed tool error: {err}"}],
                        "isError": True,
                    },
                }

        if req_id is None:
            return None
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "error": {"code": -32601, "message": f"Method not found: {method}"},
        }

    def serve_stdio(self) -> None:
        """Run a newline-delimited JSON-RPC 2.0 stdio loop for MCP clients."""
        for raw_line in sys.stdin:
            line = raw_line.strip()
            if not line:
                continue
            try:
                msg = json.loads(line)
            except json.JSONDecodeError as err:
                resp = {
                    "jsonrpc": "2.0",
                    "id": None,
                    "error": {"code": -32700, "message": f"Parse error: {err}"},
                }
                sys.stdout.write(json.dumps(resp) + "\n")
                sys.stdout.flush()
                continue
            resp = self.handle_message(msg)
            if resp is not None:
                sys.stdout.write(json.dumps(resp) + "\n")
                sys.stdout.flush()


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the Nucleus governed MCP stdio server.")
    parser.add_argument("--db", type=Path, default=None, help="Path to SQLite warehouse (builds temp demo DB if omitted).")
    parser.add_argument("--role", choices=("executive", "regional_manager"), default="executive")
    parser.add_argument("--regions", nargs="*", default=None, help="Allowed regions for regional_manager.")
    args = parser.parse_args()

    temp_dir: tempfile.TemporaryDirectory[str] | None = None
    db_path = args.db
    if db_path is None:
        temp_dir = tempfile.TemporaryDirectory()
        db_path = Path(temp_dir.name) / "nucleus_warehouse.db"
        build_warehouse(db_path)

    allowed = tuple(args.regions) if args.role == "regional_manager" and args.regions else (
        ("Ontario",) if args.role == "regional_manager" else None
    )
    role_ctx = RoleContext(user_id=f"cli-{args.role}", role=args.role, allowed_regions=allowed)
    server = NucleusMCPServer(db_path=db_path, role_ctx=role_ctx)
    try:
        server.serve_stdio()
    finally:
        if temp_dir is not None:
            temp_dir.cleanup()


if __name__ == "__main__":
    main()
