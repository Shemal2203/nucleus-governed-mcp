# Nucleus Governed Semantic Layer & MCP Server

[![CI](https://github.com/Shemal2203/nucleus-governed-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/Shemal2203/nucleus-governed-mcp/actions/workflows/ci.yml)
[![Live Web Lab](https://img.shields.io/badge/Live%20Web%20Lab-shemal2203.github.io-38D39F?style=flat-square)](https://shemal2203.github.io/nucleus-governed-mcp/)
![Python 3.12](https://img.shields.io/badge/Python-3.12%20Stdlib-306998?style=flat-square&logo=python&logoColor=white)
![MCP JSON-RPC 2.0](https://img.shields.io/badge/MCP-JSON--RPC%202.0-176A73?style=flat-square)
![License MIT](https://img.shields.io/badge/License-MIT-E5B45B?style=flat-square)

> **Live Interactive Browser Lab:** [**Launch Nucleus Governed SQL & MCP Security Sandbox →**](https://shemal2203.github.io/nucleus-governed-mcp/) *(test RBAC RLS & red-team injection guardrails live on GitHub Pages)*

> **Architectural Rule:** *No metric is ever computed in application code. Every formula lives once in governed SQL views — BI screens and AI assistants read the exact same definitions.*

Reference architecture for [Nucleus](https://dr-danalytics.com/platform) ([live demo](https://dr-danalytics.com/demo)), wiring an LLM assistant (such as Claude over MCP stdio) into an analytical warehouse with **SQL-layer semantic governance**, **database-enforced RBAC row-level security**, **read-only execution guardrails**, and an **append-only query audit ledger**.

<p align="center">
  <a href="https://shemal2203.github.io/nucleus-governed-mcp/">
    <img src="./assets/governed_architecture_summary.svg" alt="Nucleus Governed Semantic Layer and Audited MCP Summary" width="100%" />
  </a>
</p>

## System Architecture

```mermaid
flowchart LR
    LLM["AI Client (Claude / MCP Host)"] -->|"JSON-RPC 2.0 stdio"| MCP["NucleusMCPServer (5 Governed Tools)"]
    MCP --> VAL["validate_sql() — Read-Only AST & View Allowlist"]
    VAL -->|"Blocked: DDL, DML, sqlite_master, raw tables"| AUDIT["AuditLedger (ALLOWED / BLOCKED + Latency)"]
    VAL -->|"Approved SELECT on v_*"| RLS["DB-Layer RBAC TEMP VIEWs (Region Scope)"]
    RLS -->|"PRAGMA query_only = ON + Progress Timeout"| WH[("SQLite Star Schema + sql/semantic_views.sql")]
    WH -->|"Reconciled Rows + Cited SQL"| LLM
    WH -->|"Identical Metric Definitions"| BI["Executive BI Screens"]
```

## Security & Governance Model

| Control Layer | Enforcement Mechanism | Tested Attack / Failure Prevented |
| :--- | :--- | :--- |
| **Canonical Metric Layer** | All formulas defined once in [`sql/semantic_views.sql`](sql/semantic_views.sql) (`v_network_kpis`, `v_region_performance`, `v_location_scorecard`, `v_weekly_trend`, `v_product_mix`) | Definition drift between dashboards, analysts, and LLM answers |
| **Read-Only Connection** | SQLite URI `?mode=ro` + `PRAGMA query_only = ON` | Any write, schema mutation, or persistence side effect |
| **SQL Allowlist Validator** | Single-statement `SELECT`/`WITH` parser rejecting `INSERT`/`UPDATE`/`DELETE`/`DROP`/`PRAGMA`/`ATTACH`, `sqlite_*`, schema prefixes (`main.`/`temp.`), and raw `fact_*`/`dim_*` tables | Prompt injection attempting DDL/DML, metadata scraping, or bypassing semantic views |
| **Database-Level RLS** | Parameterized `TEMP VIEW` shadowing per `RoleContext(allowed_regions)` | `WHERE region = 'Quebec' OR 1=1` cross-region exfiltration by a scoped manager |
| **Resource Caps** | `LIMIT max_rows + 1` truncation detection + `conn.set_progress_handler` deadline | Runaway cross-joins or unbounded result dumps |
| **Audit Ledger** | Append-only structured JSONL + in-memory log capturing user, role, SQL, rows, latency, and block reason | Unmonitored AI queries or silent blocked attempts |

## Benchmark Snapshot (Seed `2203`, 36 Sites × 8 Categories × 52 Weeks)

Generated directly from [`scripts/generate_assets.py`](scripts/generate_assets.py):

| Scope / Role | Locations | Active Units | Handle Volume | Gross Revenue | Net Contribution | Hold % | Yield / Unit-Day |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Executive (All Regions)** | 36 | 4,702.0 | $1,153,360,340.18 | $101,283,822.35 | $63,469,062.17 | 8.78% | $37.08 |
| **Ontario (`regional_manager`)** | 10 | 1,234.0 | $345,329,404.85 | $31,255,763.13 | $20,154,784.76 | 9.05% | $44.87 |
| **West (Exec Only)** | 10 | 1,280.0 | $325,197,541.74 | $28,838,876.46 | $18,315,470.72 | 8.87% | $39.31 |
| **Quebec (Exec Only)** | 9 | 1,137.0 | $280,971,409.10 | $24,304,412.55 | $14,958,687.73 | 8.65% | $36.14 |
| **Atlantic (Exec Only)** | 7 | 1,051.0 | $201,861,984.49 | $16,884,770.21 | $10,040,118.96 | 8.36% | $26.24 |

## Exposed MCP Tools

1. `list_governed_metrics` — Canonical SQL formulas, semantic views, and caller's authorized scope.
2. `get_executive_summary` — Network KPI strip reconciled with regional performance rollup.
3. `rank_locations` — Top/bottom authorized locations ordered by `yield_per_unit_day`, `net_contribution`, `gross_revenue`, `hold_pct`, or `margin_pct`.
4. `query_governed_view` — Custom read-only SQL strictly against governed `v_*` views under RBAC + timeout guardrails.
5. `get_audit_log` — Recent `ALLOWED` and `BLOCKED` entries with latency and executed SQL.

## Quick Start (Zero External Dependencies)

```bash
git clone https://github.com/Shemal2203/nucleus-governed-mcp.git
cd nucleus-governed-mcp

# 1. Run all 19 unit & security tests
PYTHONPATH=src python3 -m unittest discover -s tests -v

# 2. Ask the governed analyst CLI (executive vs. scoped regional manager)
PYTHONPATH=src python3 -m nucleus_mcp.analyst "Which 3 locations had the lowest yield per unit day?"
PYTHONPATH=src python3 -m nucleus_mcp.analyst "Compare net contribution by region" --role regional_manager --regions Ontario

# 3. Regenerate the SVG visual summary
PYTHONPATH=src python3 scripts/generate_assets.py
```

### Claude Desktop MCP Configuration

```json
{
  "mcpServers": {
    "nucleus-governed-analytics": {
      "command": "python3",
      "args": ["-m", "nucleus_mcp.mcp_server", "--role", "regional_manager", "--regions", "Ontario"],
      "env": {
        "PYTHONPATH": "/path/to/nucleus-governed-mcp/src"
      }
    }
  }
}
```

---
Built by **Dr. Shemal Dave, PhD, PMP** · [Dr.D-Analytics Services](https://dr-danalytics.com/) · [Nucleus Live Demo](https://dr-danalytics.com/demo)
