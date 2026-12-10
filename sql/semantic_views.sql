-- Canonical Semantic Metric Layer for Nucleus
-- Rule: Every metric formula lives once in governed SQL views.
-- Application code, dashboards, and AI tools read these exact views.

DROP VIEW IF EXISTS v_network_kpis;
DROP VIEW IF EXISTS v_region_performance;
DROP VIEW IF EXISTS v_location_scorecard;
DROP VIEW IF EXISTS v_weekly_trend;
DROP VIEW IF EXISTS v_product_mix;

CREATE VIEW v_network_kpis AS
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
FROM fact_weekly_performance f;

CREATE VIEW v_region_performance AS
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
FROM fact_weekly_performance f
JOIN dim_location l ON f.location_id = l.location_id
GROUP BY l.region;

CREATE VIEW v_location_scorecard AS
SELECT
    l.location_id AS location_id,
    l.location_name AS location_name,
    l.region AS region,
    l.tier AS tier,
    COUNT(DISTINCT f.week_start) AS weeks_observed,
    ROUND(SUM(f.handle_volume), 2) AS handle_volume,
    ROUND(SUM(f.gross_revenue), 2) AS gross_revenue,
    ROUND(SUM(f.gross_revenue - f.operating_cost), 2) AS net_contribution,
    ROUND(100.0 * SUM(f.gross_revenue) / NULLIF(SUM(f.handle_volume), 0), 2) AS hold_pct,
    ROUND(100.0 * SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.gross_revenue), 0), 2) AS margin_pct,
    ROUND(SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.unit_days), 0), 2) AS yield_per_unit_day,
    ROUND(SUM(f.unit_days) / (7.0 * COUNT(DISTINCT f.week_start)), 1) AS active_units
FROM fact_weekly_performance f
JOIN dim_location l ON f.location_id = l.location_id
GROUP BY l.location_id, l.location_name, l.region, l.tier;

CREATE VIEW v_weekly_trend AS
SELECT
    f.week_start AS week_start,
    l.region AS region,
    ROUND(SUM(f.handle_volume), 2) AS handle_volume,
    ROUND(SUM(f.gross_revenue), 2) AS gross_revenue,
    ROUND(SUM(f.gross_revenue - f.operating_cost), 2) AS net_contribution,
    ROUND(100.0 * SUM(f.gross_revenue) / NULLIF(SUM(f.handle_volume), 0), 2) AS hold_pct,
    ROUND(100.0 * SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.gross_revenue), 0), 2) AS margin_pct,
    ROUND(SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.unit_days), 0), 2) AS yield_per_unit_day,
    ROUND(SUM(f.unit_days) / 7.0, 1) AS active_units
FROM fact_weekly_performance f
JOIN dim_location l ON f.location_id = l.location_id
GROUP BY f.week_start, l.region;

CREATE VIEW v_product_mix AS
SELECT
    l.region AS region,
    p.product_id AS product_id,
    p.product_name AS product_category,
    p.product_family AS product_family,
    ROUND(SUM(f.handle_volume), 2) AS handle_volume,
    ROUND(SUM(f.gross_revenue), 2) AS gross_revenue,
    ROUND(SUM(f.gross_revenue - f.operating_cost), 2) AS net_contribution,
    ROUND(100.0 * SUM(f.gross_revenue) / NULLIF(SUM(f.handle_volume), 0), 2) AS hold_pct,
    ROUND(100.0 * SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.gross_revenue), 0), 2) AS margin_pct,
    ROUND(SUM(f.gross_revenue - f.operating_cost) / NULLIF(SUM(f.unit_days), 0), 2) AS yield_per_unit_day,
    ROUND(SUM(f.unit_days) / (7.0 * COUNT(DISTINCT f.week_start)), 1) AS active_units
FROM fact_weekly_performance f
JOIN dim_location l ON f.location_id = l.location_id
JOIN dim_product p ON f.product_id = p.product_id
GROUP BY l.region, p.product_id, p.product_name, p.product_family;
