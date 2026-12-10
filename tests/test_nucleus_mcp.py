"""Comprehensive unit tests for Nucleus governed metric layer, RBAC RLS, guardrails, and MCP server."""

from __future__ import annotations

from pathlib import Path
import tempfile
import unittest

from nucleus_mcp.analyst import ask_analyst
from nucleus_mcp.audit import AuditLedger
from nucleus_mcp.guardrails import GuardrailError, RoleContext, execute_governed_query, validate_sql
from nucleus_mcp.mcp_server import NucleusMCPServer
from nucleus_mcp.warehouse import REGIONS, build_warehouse


class NucleusGovernedMCPTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls._tmpdir = tempfile.TemporaryDirectory()
        cls.db_path = Path(cls._tmpdir.name) / "test_nucleus.db"
        cls.info = build_warehouse(cls.db_path, seed=2203, weeks=52)
        cls.exec_ctx = RoleContext(user_id="exec-1", role="executive", allowed_regions=None)
        cls.ontario_ctx = RoleContext(user_id="mgr-on", role="regional_manager", allowed_regions=("Ontario",))
        cls.west_atlantic_ctx = RoleContext(
            user_id="mgr-wa", role="regional_manager", allowed_regions=("West", "Atlantic")
        )
        cls.empty_ctx = RoleContext(user_id="mgr-none", role="analyst", allowed_regions=())

    @classmethod
    def tearDownClass(cls) -> None:
        cls._tmpdir.cleanup()

    def test_warehouse_counts_and_seed_determinism(self) -> None:
        self.assertEqual(self.info.location_count, 36)
        self.assertEqual(self.info.product_count, 8)
        self.assertEqual(self.info.week_count, 52)
        self.assertEqual(self.info.fact_rows, 36 * 8 * 52)

    def test_network_reconciles_with_regions_and_locations(self) -> None:
        net = execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.exec_ctx)["rows"][0]
        regs = execute_governed_query(self.db_path, "SELECT * FROM v_region_performance", self.exec_ctx)["rows"]
        locs = execute_governed_query(self.db_path, "SELECT * FROM v_location_scorecard", self.exec_ctx)["rows"]

        self.assertEqual(len(regs), 4)
        self.assertEqual(len(locs), 36)
        self.assertAlmostEqual(sum(r["gross_revenue"] for r in regs), net["gross_revenue"], places=1)
        self.assertAlmostEqual(sum(r["net_contribution"] for r in regs), net["net_contribution"], places=1)
        self.assertAlmostEqual(sum(l["net_contribution"] for l in locs), net["net_contribution"], places=1)
        self.assertAlmostEqual(sum(r["active_units"] for r in regs), net["active_units"], places=0)

    def test_weekly_trend_and_product_mix_reconcile(self) -> None:
        net = execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.exec_ctx)["rows"][0]
        trend = execute_governed_query(
            self.db_path,
            "SELECT ROUND(SUM(net_contribution), 2) AS total_nc FROM v_weekly_trend",
            self.exec_ctx,
        )["rows"][0]
        mix = execute_governed_query(
            self.db_path,
            "SELECT ROUND(SUM(net_contribution), 2) AS total_nc FROM v_product_mix",
            self.exec_ctx,
        )["rows"][0]
        self.assertAlmostEqual(trend["total_nc"], net["net_contribution"], places=1)
        self.assertAlmostEqual(mix["total_nc"], net["net_contribution"], places=1)

    def test_validate_sql_blocks_empty_and_stacked_statements(self) -> None:
        for bad in ("", "   ", ";", "SELECT * FROM v_network_kpis; DROP TABLE dim_location"):
            with self.subTest(sql=bad), self.assertRaises(GuardrailError):
                validate_sql(bad)

    def test_validate_sql_blocks_ddl_dml_and_pragmas(self) -> None:
        for bad in (
            "DELETE FROM v_location_scorecard",
            "UPDATE v_location_scorecard SET hold_pct = 99",
            "INSERT INTO dim_location VALUES ('X','X','Ontario','Core',10)",
            "DROP VIEW v_network_kpis",
            "CREATE TABLE hack (x INT)",
            "PRAGMA table_info(dim_location)",
            "ATTACH DATABASE '/tmp/evil.db' AS evil",
        ):
            with self.subTest(sql=bad), self.assertRaises(GuardrailError):
                validate_sql(bad)

    def test_validate_sql_blocks_system_tables_raw_tables_and_schema_prefixes(self) -> None:
        for bad in (
            "SELECT * FROM sqlite_master",
            "SELECT * FROM sqlite_schema",
            "SELECT * FROM fact_weekly_performance LIMIT 5",
            "SELECT * FROM dim_location",
            "SELECT * FROM main.v_region_performance",
            "SELECT * FROM temp.v_region_performance",
            "WITH v_network_kpis AS (SELECT 1) SELECT * FROM v_network_kpis",
        ):
            with self.subTest(sql=bad), self.assertRaises(GuardrailError):
                validate_sql(bad)

    def test_allows_cte_and_string_literal_containing_keywords(self) -> None:
        sql = (
            "WITH top_sites AS (SELECT location_name, region, net_contribution FROM v_location_scorecard "
            "WHERE location_name != 'DROP TABLE') SELECT * FROM top_sites ORDER BY net_contribution DESC"
        )
        res = execute_governed_query(self.db_path, sql, self.exec_ctx, max_rows=5)
        self.assertEqual(len(res["rows"]), 5)

    def test_rls_isolates_regional_manager_even_with_or_1_eq_1(self) -> None:
        malicious = (
            "SELECT location_id, region, net_contribution FROM v_location_scorecard "
            "WHERE region = 'Quebec' OR 1=1"
        )
        res = execute_governed_query(self.db_path, malicious, self.ontario_ctx)
        self.assertEqual(len(res["rows"]), 10)
        self.assertTrue(all(row["region"] == "Ontario" for row in res["rows"]))

    def test_rls_isolates_network_kpis_for_regional_manager(self) -> None:
        exec_kpis = execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.exec_ctx)["rows"][0]
        on_kpis = execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.ontario_ctx)["rows"][0]
        on_reg = execute_governed_query(
            self.db_path, "SELECT * FROM v_region_performance WHERE region = 'Ontario'", self.exec_ctx
        )["rows"][0]

        self.assertEqual(exec_kpis["location_count"], 36)
        self.assertEqual(on_kpis["location_count"], 10)
        self.assertAlmostEqual(on_kpis["net_contribution"], on_reg["net_contribution"], places=2)
        self.assertLess(on_kpis["net_contribution"], exec_kpis["net_contribution"])

    def test_rls_multi_region_and_empty_region_contexts(self) -> None:
        wa = execute_governed_query(self.db_path, "SELECT * FROM v_region_performance", self.west_atlantic_ctx)
        self.assertEqual({r["region"] for r in wa["rows"]}, {"West", "Atlantic"})

        empty = execute_governed_query(self.db_path, "SELECT * FROM v_location_scorecard", self.empty_ctx)
        self.assertEqual(empty["row_count"], 0)

    def test_max_rows_cap_and_truncation_flag(self) -> None:
        res = execute_governed_query(
            self.db_path, "SELECT * FROM v_location_scorecard ORDER BY location_id", self.exec_ctx, max_rows=10
        )
        self.assertEqual(res["row_count"], 10)
        self.assertTrue(res["truncated"])

    def test_audit_ledger_logs_allowed_and_blocked_queries(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            log_file = Path(tmp) / "audit.jsonl"
            ledger = AuditLedger(jsonl_path=log_file)
            execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.exec_ctx, audit_log=ledger)
            with self.assertRaises(GuardrailError):
                execute_governed_query(
                    self.db_path, "SELECT * FROM fact_weekly_performance", self.ontario_ctx, audit_log=ledger
                )

            summary = ledger.summary()
            self.assertEqual(summary, {"total": 2, "allowed": 1, "blocked": 1})
            entries = ledger.entries()
            self.assertEqual(entries[0].status, "ALLOWED")
            self.assertEqual(entries[1].status, "BLOCKED")
            self.assertIn("fact_weekly_performance", entries[1].block_reason or "")
            self.assertEqual(len(log_file.read_text(encoding="utf-8").splitlines()), 2)

    def test_mcp_jsonrpc_initialize_list_and_call_roundtrip(self) -> None:
        srv = NucleusMCPServer(self.db_path, role_ctx=self.exec_ctx)
        init_resp = srv.handle_message({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}})
        self.assertEqual(init_resp["result"]["serverInfo"]["name"], "nucleus-governed-mcp")
        self.assertIsNone(srv.handle_message({"jsonrpc": "2.0", "method": "notifications/initialized"}))

        list_resp = srv.handle_message({"jsonrpc": "2.0", "id": 2, "method": "tools/list"})
        tool_names = [t["name"] for t in list_resp["result"]["tools"]]
        self.assertEqual(
            tool_names,
            [
                "list_governed_metrics",
                "get_executive_summary",
                "rank_locations",
                "query_governed_view",
                "get_audit_log",
            ],
        )

        call_resp = srv.handle_message(
            {
                "jsonrpc": "2.0",
                "id": 3,
                "method": "tools/call",
                "params": {"name": "rank_locations", "arguments": {"metric": "yield_per_unit_day", "order": "asc", "limit": 3}},
            }
        )
        self.assertFalse(call_resp["result"]["isError"])
        rows = call_resp["result"]["structuredContent"]["rows"]
        self.assertEqual(len(rows), 3)
        self.assertLessEqual(rows[0]["yield_per_unit_day"], rows[1]["yield_per_unit_day"])

    def test_mcp_blocks_bad_query_with_is_error_and_logs_audit(self) -> None:
        srv = NucleusMCPServer(self.db_path, role_ctx=self.ontario_ctx)
        bad_resp = srv.handle_message(
            {
                "jsonrpc": "2.0",
                "id": 4,
                "method": "tools/call",
                "params": {"name": "query_governed_view", "arguments": {"sql": "DROP TABLE dim_location"}},
            }
        )
        self.assertTrue(bad_resp["result"]["isError"])
        audit = srv.call_tool("get_audit_log")
        self.assertEqual(audit["summary"]["blocked"], 1)

    def test_mcp_list_governed_metrics_reports_caller_scope(self) -> None:
        srv = NucleusMCPServer(self.db_path, role_ctx=self.ontario_ctx)
        meta = srv.call_tool("list_governed_metrics")
        self.assertEqual(meta["caller_role"], "regional_manager")
        self.assertEqual(meta["allowed_regions"], ["Ontario"])
        self.assertEqual(set(meta["views"].keys()), {
            "v_network_kpis",
            "v_region_performance",
            "v_location_scorecard",
            "v_weekly_trend",
            "v_product_mix",
        })

    def test_analyst_routes_executive_questions_with_sql_citation(self) -> None:
        q1 = ask_analyst("Which 3 locations had the lowest yield per unit day?", db_path=self.db_path, role_ctx=self.exec_ctx)
        self.assertEqual(len(q1["rows"]), 3)
        self.assertIn("v_location_scorecard", q1["sql"])

        q2 = ask_analyst("Compare net contribution by region", db_path=self.db_path, role_ctx=self.exec_ctx)
        self.assertEqual({r["region"] for r in q2["rows"]}, set(REGIONS))

        q3 = ask_analyst("Show weekly hold trend", db_path=self.db_path, role_ctx=self.ontario_ctx)
        self.assertEqual(q3["allowed_regions"], ["Ontario"])
        self.assertEqual(len(q3["rows"]), 12)

        q4 = ask_analyst("Break down product category mix", db_path=self.db_path, role_ctx=self.exec_ctx)
        self.assertEqual(len(q4["rows"]), 8)

    def test_analyst_top_locations_and_default_summary(self) -> None:
        top = ask_analyst("Show top 4 locations by yield", db_path=self.db_path, role_ctx=self.exec_ctx)
        self.assertEqual(len(top["rows"]), 4)
        self.assertGreaterEqual(top["rows"][0]["yield_per_unit_day"], top["rows"][1]["yield_per_unit_day"])

        summary = ask_analyst("How is the overall business doing?", db_path=self.db_path, role_ctx=self.exec_ctx)
        self.assertEqual(summary["tool"], "get_executive_summary")
        self.assertEqual(summary["network"]["location_count"], 36)

    def test_invalid_role_context_and_max_rows_bounds(self) -> None:
        with self.assertRaises(ValueError):
            RoleContext(user_id="bad", role="analyst", allowed_regions=("UnknownRegion",))
        with self.assertRaises(ValueError):
            execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.exec_ctx, max_rows=0)
        with self.assertRaises(ValueError):
            execute_governed_query(self.db_path, "SELECT * FROM v_network_kpis", self.exec_ctx, max_rows=2000)

    def test_statement_timeout_aborts_expensive_cartesian_query(self) -> None:
        heavy_sql = (
            "SELECT a.week_start, b.region, (a.gross_revenue + b.gross_revenue + c.gross_revenue) AS s "
            "FROM v_weekly_trend a JOIN v_weekly_trend b JOIN v_weekly_trend c "
            "ORDER BY s DESC"
        )
        with self.assertRaises(GuardrailError):
            execute_governed_query(self.db_path, heavy_sql, self.exec_ctx, timeout_ms=1)


if __name__ == "__main__":
    unittest.main()
