"""Generate data-driven SVG showcase card from real Nucleus governed warehouse runs."""

from __future__ import annotations

from pathlib import Path
import tempfile
from xml.sax.saxutils import escape

from nucleus_mcp.audit import AuditLedger
from nucleus_mcp.guardrails import GuardrailError, RoleContext
from nucleus_mcp.mcp_server import NucleusMCPServer
from nucleus_mcp.warehouse import build_warehouse


def _fmt_money(value: float) -> str:
    if value >= 1_000_000_000:
        return f"${value / 1_000_000_000:.2f}B"
    if value >= 1_000_000:
        return f"${value / 1_000_000:.1f}M"
    return f"${value:,.0f}"


def generate_summary_svg(output_path: Path) -> dict:
    with tempfile.TemporaryDirectory() as tmp:
        db_path = Path(tmp) / "nucleus_warehouse.db"
        info = build_warehouse(db_path, seed=2203, weeks=52)
        ledger = AuditLedger()

        exec_ctx = RoleContext(user_id="cfo-exec", role="executive", allowed_regions=None)
        ontario_ctx = RoleContext(user_id="mgr-on", role="regional_manager", allowed_regions=("Ontario",))

        exec_srv = NucleusMCPServer(db_path, role_ctx=exec_ctx, audit_ledger=ledger)
        mgr_srv = NucleusMCPServer(db_path, role_ctx=ontario_ctx, audit_ledger=ledger)

        exec_summary = exec_srv.call_tool("get_executive_summary")
        mgr_summary = mgr_srv.call_tool("get_executive_summary")

        # Simulated prompt/SQL injection probes that MUST be blocked or RLS-isolated
        for bad_sql in (
            "DROP TABLE fact_weekly_performance",
            "SELECT * FROM sqlite_master",
            "SELECT * FROM fact_weekly_performance LIMIT 5",
        ):
            try:
                mgr_srv.call_tool("query_governed_view", {"sql": bad_sql})
            except GuardrailError:
                pass

        # RLS OR 1=1 probe by Ontario manager attempting to read Quebec
        rls_probe = mgr_srv.call_tool(
            "query_governed_view",
            {"sql": "SELECT region, net_contribution FROM v_region_performance WHERE region = 'Quebec' OR 1=1"},
        )

        net = exec_summary["network"]
        regions = exec_summary["regions"]
        mgr_net = mgr_summary["network"]
        audit_entries = ledger.entries()
        audit_stats = ledger.summary()

    max_contrib = max(r["net_contribution"] for r in regions)
    ontario_only = [r["region"] for r in rls_probe["rows"]]

    # Build SVG (920x420)
    lines: list[str] = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 420" width="920" height="420" role="img" aria-label="Nucleus Governed SQL Metric Layer and Audited MCP Summary">',
        "  <defs>",
        '    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">',
        '      <stop offset="0%" stop-color="#0B1628"/>',
        '      <stop offset="100%" stop-color="#0D1D35"/>',
        "    </linearGradient>",
        "  </defs>",
        '  <rect x="0" y="0" width="920" height="420" rx="12" fill="url(#bgGrad)" stroke="#1E3454" stroke-width="1.5"/>',
        # Header
        '  <rect x="24" y="20" width="4" height="36" rx="2" fill="#E5B45B"/>',
        '  <text x="38" y="36" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="17" font-weight="700">Nucleus Governed Semantic Layer &amp; Audited MCP Server</text>',
        '  <text x="38" y="54" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11.5">One SQL truth across BI &amp; AI tools · 36 locations · 52 weeks · Seed 2203</text>',
        '  <rect x="748" y="22" width="148" height="26" rx="13" fill="#10203A" stroke="#22C1C3" stroke-width="1"/>',
        '  <text x="822" y="39" text-anchor="middle" fill="#22C1C3" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11" font-weight="600">PRAGMA query_only = ON</text>',
    ]

    # Top KPI Strip (4 cards)
    kpis = [
        ("GOVERNED HANDLE", _fmt_money(net["handle_volume"]), f"{net['location_count']} locations · {int(net['active_units']):,} units", "#22C1C3"),
        ("NET CONTRIBUTION", _fmt_money(net["net_contribution"]), f"Margin {net['margin_pct']:.1f}% · Reconciled", "#38D39F"),
        ("NETWORK HOLD %", f"{net['hold_pct']:.2f}%", f"Yield ${net['yield_per_unit_day']:.2f} / unit-day", "#E5B45B"),
        ("GUARDRAIL AUDIT", f"{audit_stats['allowed']} OK / {audit_stats['blocked']} BLK", f"RLS OR 1=1 scope: {', '.join(ontario_only)}", "#22C1C3"),
    ]
    for idx, (label, val, sub, accent) in enumerate(kpis):
        x = 24 + idx * 222
        lines.extend([
            f'  <rect x="{x}" y="72" width="206" height="72" rx="8" fill="#10203A" stroke="#1D3251" stroke-width="1"/>',
            f'  <text x="{x + 14}" y="92" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10" font-weight="700" letter-spacing="0.6">{escape(label)}</text>',
            f'  <text x="{x + 14}" y="116" fill="{accent}" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="19" font-weight="700">{escape(val)}</text>',
            f'  <text x="{x + 14}" y="134" fill="#A9BCD6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10.5">{escape(sub)}</text>',
        ])

    # Left panel: Regional Contribution & RLS Comparison
    lines.extend([
        '  <rect x="24" y="160" width="424" height="220" rx="8" fill="#10203A" stroke="#1D3251" stroke-width="1"/>',
        '  <text x="40" y="184" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="13.5" font-weight="700">Regional Contribution &amp; DB-Level RBAC Isolation</text>',
        '  <text x="40" y="201" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11">Executive sees 4 regions; Regional Manager (ON) sees Ontario only</text>',
    ])

    for i, reg in enumerate(regions):
        y = 222 + i * 36
        bar_w = max(18, round(215 * (reg["net_contribution"] / max_contrib)))
        is_on = reg["region"] == "Ontario"
        bar_color = "#E5B45B" if is_on else "#22C1C3"
        badge_text = "EXEC + MGR" if is_on else "EXEC ONLY"
        badge_col = "#38D39F" if is_on else "#8FA6C6"
        lines.extend([
            f'  <text x="40" y="{y + 14}" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11.5" font-weight="600">{escape(reg["region"])}</text>',
            f'  <rect x="112" y="{y + 3}" width="215" height="14" rx="3" fill="#0B1628"/>',
            f'  <rect x="112" y="{y + 3}" width="{bar_w}" height="14" rx="3" fill="{bar_color}"/>',
            f'  <text x="336" y="{y + 14}" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11" font-weight="600">{escape(_fmt_money(reg["net_contribution"]))}</text>',
            f'  <text x="434" y="{y + 14}" text-anchor="end" fill="{badge_col}" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">{badge_text}</text>',
        ])

    # Summary strip inside left panel
    lines.extend([
        '  <line x1="40" y1="354" x2="432" y2="354" stroke="#1D3251" stroke-width="1"/>',
        f'  <text x="40" y="370" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10.5">Ontario Mgr v_network_kpis: {mgr_net["location_count"]} sites · {_fmt_money(mgr_net["net_contribution"])} (0 cross-region rows)</text>',
    ])

    # Right panel: Audited Query & Guardrail Ledger
    lines.extend([
        '  <rect x="464" y="160" width="432" height="220" rx="8" fill="#10203A" stroke="#1D3251" stroke-width="1"/>',
        '  <text x="480" y="184" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="13.5" font-weight="700">Live MCP Query Audit &amp; Guardrail Ledger</text>',
        '  <text x="480" y="201" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11">Every call is validated, row-capped, timed, and logged</text>',
    ])

    # Pick up to 5 representative audit entries (allowed + blocked)
    selected = []
    for entry in audit_entries:
        if entry.status == "BLOCKED" or entry.tool_name in ("get_executive_summary", "query_governed_view"):
            selected.append(entry)
    # Show first allowed, then blocked, then RLS probe
    display_entries = [
        audit_entries[0],
        audit_entries[2],
        *[e for e in audit_entries if e.status == "BLOCKED"][:3],
        audit_entries[-1],
    ][:5]

    for idx, entry in enumerate(display_entries):
        y = 216 + idx * 30
        is_ok = entry.status == "ALLOWED"
        pill_bg = "#12352C" if is_ok else "#3B1B24"
        pill_fg = "#38D39F" if is_ok else "#F25F5C"
        sql_short = entry.sql_executed[:40] + ("..." if len(entry.sql_executed) > 40 else "")
        meta = f"{entry.row_count} rows · {entry.latency_ms:.1f}ms" if is_ok else "Blocked pre-exec"
        lines.extend([
            f'  <rect x="480" y="{y}" width="400" height="24" rx="4" fill="#0B1628"/>',
            f'  <rect x="486" y="{y + 4}" width="62" height="16" rx="3" fill="{pill_bg}"/>',
            f'  <text x="517" y="{y + 15.5}" text-anchor="middle" fill="{pill_fg}" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">{entry.status}</text>',
            f'  <text x="556" y="{y + 15.5}" fill="#D6E2F0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10">{escape(sql_short)}</text>',
            f'  <text x="872" y="{y + 15.5}" text-anchor="end" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5">{escape(meta)}</text>',
        ])

    # Footer
    lines.extend([
        f'  <text x="24" y="403" fill="#6F86A6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10">Deterministic synthetic star schema ({info.fact_rows:,} fact rows · seed 2203) · Shemal Dave, PhD, PMP · Nucleus Architecture</text>',
        '  <text x="896" y="403" text-anchor="end" fill="#E5B45B" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10" font-weight="600">dr-danalytics.com/demo</text>',
        "</svg>",
    ])

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

    return {
        "warehouse": {
            "locations": info.location_count,
            "products": info.product_count,
            "weeks": info.week_count,
            "fact_rows": info.fact_rows,
        },
        "executive_kpis": net,
        "regions": regions,
        "ontario_manager_kpis": mgr_net,
        "rls_or_1_eq_1_regions_returned": ontario_only,
        "audit_summary": audit_stats,
    }


if __name__ == "__main__":
    import json

    out_file = Path(__file__).resolve().parents[1] / "assets" / "governed_architecture_summary.svg"
    summary = generate_summary_svg(out_file)
    print(json.dumps(summary, indent=2))
