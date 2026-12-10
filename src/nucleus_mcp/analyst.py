"""Plain-English executive question router backed by governed Nucleus MCP tools."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import tempfile

from .audit import AuditLedger
from .guardrails import RoleContext
from .mcp_server import NucleusMCPServer
from .warehouse import build_warehouse


def ask_analyst(
    question: str,
    *,
    db_path: str | Path,
    role_ctx: RoleContext | None = None,
    audit_ledger: AuditLedger | None = None,
) -> dict:
    """Route an executive question strictly through governed MCP tools and cite SQL + next steps."""
    text = question.strip()
    if not text:
        raise ValueError("Question cannot be empty.")
    lower = text.casefold()
    server = NucleusMCPServer(db_path=db_path, role_ctx=role_ctx, audit_ledger=audit_ledger)

    # 1. Lowest / bottom N locations
    bottom_match = re.search(r"\b(?:lowest|bottom|worst|weakest)\s+(\d+)?", lower)
    if bottom_match or ("location" in lower and ("slip" in lower or "underperform" in lower or "lag" in lower)):
        limit = int(bottom_match.group(1)) if bottom_match and bottom_match.group(1) else 3
        limit = max(1, min(limit, 20))
        metric = "net_contribution" if "contribution" in lower else ("hold_pct" if "hold" in lower else "yield_per_unit_day")
        res = server.call_tool("rank_locations", {"metric": metric, "order": "asc", "limit": limit})
        top_row = res["rows"][0]
        return {
            "question": text,
            "tool": "rank_locations",
            "sql": res["sql"],
            "role": res["role"],
            "allowed_regions": res["allowed_regions"],
            "rows": res["rows"],
            "interpretation": (
                f"{top_row['location_name']} ({top_row['region']}) ranks lowest on {metric} at "
                f"{top_row[metric]} across {top_row['active_units']} active units."
            ),
            "next_step": "Run two-way product-vs-location attribution before authorizing cabinet replacement.",
        }

    # 2. Top N locations
    top_match = re.search(r"\b(?:top|highest|best|strongest)\s+(\d+)?", lower)
    if top_match and "location" in lower:
        limit = int(top_match.group(1)) if top_match.group(1) else 5
        limit = max(1, min(limit, 20))
        metric = "net_contribution" if "contribution" in lower else "yield_per_unit_day"
        res = server.call_tool("rank_locations", {"metric": metric, "order": "desc", "limit": limit})
        leader = res["rows"][0]
        return {
            "question": text,
            "tool": "rank_locations",
            "sql": res["sql"],
            "role": res["role"],
            "allowed_regions": res["allowed_regions"],
            "rows": res["rows"],
            "interpretation": (
                f"{leader['location_name']} ({leader['region']}) leads authorized sites on {metric} "
                f"at {leader[metric]}."
            ),
            "next_step": "Benchmark product mix and hold structure against lagging peer sites in the same tier.",
        }

    # 3. Regional comparison
    if "region" in lower or "compare" in lower:
        res = server.call_tool(
            "query_governed_view",
            {
                "sql": (
                    "SELECT region, location_count, active_units, gross_revenue, net_contribution, "
                    "hold_pct, margin_pct, yield_per_unit_day FROM v_region_performance "
                    "ORDER BY net_contribution DESC"
                )
            },
        )
        lead = res["rows"][0]
        return {
            "question": text,
            "tool": "query_governed_view",
            "sql": res["sql"],
            "role": res["role"],
            "allowed_regions": res["allowed_regions"],
            "rows": res["rows"],
            "interpretation": (
                f"{lead['region']} leads on net contribution at ${lead['net_contribution']:,.2f} "
                f"with {lead['hold_pct']}% hold and {lead['margin_pct']}% margin."
            ),
            "next_step": "Inspect weekly trend variance for regions below network average yield per unit-day.",
        }

    # 4. Weekly trend
    if "trend" in lower or "weekly" in lower or "week" in lower:
        res = server.call_tool(
            "query_governed_view",
            {
                "sql": (
                    "SELECT week_start, ROUND(SUM(gross_revenue), 2) AS gross_revenue, "
                    "ROUND(SUM(net_contribution), 2) AS net_contribution, "
                    "ROUND(100.0 * SUM(gross_revenue) / NULLIF(SUM(handle_volume), 0), 2) AS hold_pct "
                    "FROM v_weekly_trend GROUP BY week_start ORDER BY week_start DESC"
                ),
                "max_rows": 12,
            },
        )
        latest = res["rows"][0]
        return {
            "question": text,
            "tool": "query_governed_view",
            "sql": res["sql"],
            "role": res["role"],
            "allowed_regions": res["allowed_regions"],
            "rows": res["rows"],
            "interpretation": (
                f"Latest week ({latest['week_start']}) posted ${latest['net_contribution']:,.2f} net contribution "
                f"at {latest['hold_pct']}% hold."
            ),
            "next_step": "Compare trailing 4 weeks against Holt-Winters confidence bands to separate trend from noise.",
        }

    # 5. Product mix
    if "product" in lower or "category" in lower or "mix" in lower:
        clean_res = server.call_tool(
            "query_governed_view",
            {
                "sql": (
                    "SELECT product_category, product_family, "
                    "ROUND(SUM(handle_volume), 2) AS handle_volume, "
                    "ROUND(SUM(gross_revenue), 2) AS gross_revenue, "
                    "ROUND(SUM(net_contribution), 2) AS net_contribution "
                    "FROM v_product_mix GROUP BY product_category, product_family "
                    "ORDER BY net_contribution DESC"
                ),
                "max_rows": 20,
            },
        )
        lead = clean_res["rows"][0]
        return {
            "question": text,
            "tool": "query_governed_view",
            "sql": clean_res["sql"],
            "role": clean_res["role"],
            "allowed_regions": clean_res["allowed_regions"],
            "rows": clean_res["rows"],
            "interpretation": (
                f"{lead['product_category']} is the largest net-contribution category at ${lead['net_contribution']:,.2f}."
            ),
            "next_step": "Evaluate Taguchi economy tuning across mid-tier categories for incremental floor lift.",
        }

    # 6. Default: executive summary
    summary = server.call_tool("get_executive_summary")
    net = summary["network"]
    return {
        "question": text,
        "tool": "get_executive_summary",
        "sql": summary["sql_executed"],
        "role": summary["role"],
        "allowed_regions": summary["allowed_regions"],
        "network": net,
        "regions": summary["regions"],
        "interpretation": (
            f"Authorized scope covers {net['location_count']} locations and {net['active_units']} active units, "
            f"generating ${net['net_contribution']:,.2f} net contribution at {net['hold_pct']}% hold."
        ),
        "next_step": "Ask for lowest-yield sites, regional mix, or weekly hold trends to drill deeper.",
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Ask plain-English analytics questions through governed Nucleus views.")
    parser.add_argument("question", nargs="?", default="Which 3 locations had the lowest yield per unit day?")
    parser.add_argument("--role", choices=("executive", "regional_manager"), default="executive")
    parser.add_argument("--regions", nargs="*", default=None)
    args = parser.parse_args()

    with tempfile.TemporaryDirectory() as tmp:
        db_path = Path(tmp) / "nucleus.db"
        build_warehouse(db_path)
        allowed = tuple(args.regions) if args.role == "regional_manager" and args.regions else (
            ("Ontario",) if args.role == "regional_manager" else None
        )
        ctx = RoleContext(user_id=f"analyst-{args.role}", role=args.role, allowed_regions=allowed)
        out = ask_analyst(args.question, db_path=db_path, role_ctx=ctx)
        print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
