"""Deterministic star-schema warehouse and canonical SQL view builder."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta
from pathlib import Path
import random
import sqlite3

REGIONS: tuple[str, ...] = ("Ontario", "Quebec", "West", "Atlantic")
GOVERNED_VIEWS: tuple[str, ...] = (
    "v_network_kpis",
    "v_region_performance",
    "v_location_scorecard",
    "v_weekly_trend",
    "v_product_mix",
)

REGION_SITE_COUNTS: dict[str, int] = {
    "Ontario": 10,
    "Quebec": 9,
    "West": 10,
    "Atlantic": 7,
}

REGION_PARAMS: dict[str, tuple[float, float, float]] = {
    # (volume_multiplier, hold_rate, cost_ratio)
    "Ontario": (1.18, 0.088, 0.36),
    "Quebec": (1.02, 0.084, 0.39),
    "West": (1.10, 0.086, 0.37),
    "Atlantic": (0.86, 0.081, 0.41),
}

PRODUCTS: tuple[tuple[str, str, str, float, float, float, float], ...] = (
    # product_id, product_name, product_family, unit_share, vol_per_unit, hold_delta, cost_delta
    ("PRD-01", "Core Video Terminals", "Floor Hardware", 0.28, 3400.0, 0.002, -0.02),
    ("PRD-02", "Premium Cabinets", "Floor Hardware", 0.18, 4650.0, 0.007, -0.03),
    ("PRD-03", "Progressive Link Pods", "Linked Jackpots", 0.14, 5200.0, 0.011, 0.04),
    ("PRD-04", "Electronic Table Games", "Table Automation", 0.12, 4100.0, -0.012, -0.04),
    ("PRD-05", "Stepper Classics", "Floor Hardware", 0.10, 2900.0, 0.004, -0.05),
    ("PRD-06", "VIP High-Limit", "Premium Tiers", 0.08, 6900.0, -0.006, 0.05),
    ("PRD-07", "Instant Play Kiosks", "Self-Service", 0.06, 2150.0, 0.015, -0.06),
    ("PRD-08", "Loyalty & Digital Tie-In", "Omnichannel", 0.04, 2400.0, 0.009, 0.08),
)

CITY_NAMES: dict[str, list[str]] = {
    "Ontario": [
        "Toronto Harbour", "Mississauga Central", "Brampton North", "Ottawa Valley",
        "Hamilton Pier", "London West", "Windsor Crossing", "Niagara Falls",
        "Kitchener Hub", "Barrie Gateway",
    ],
    "Quebec": [
        "Montreal Ville", "Laval Metro", "Quebec City Old", "Gatineau River",
        "Sherbrooke East", "Trois-Rivieres", "Longueuil South", "Brossard Plaza",
        "Saguenay North",
    ],
    "West": [
        "Vancouver Burrard", "Burnaby Station", "Surrey Central", "Calgary Stampede",
        "Edmonton Ice", "Winnipeg Forks", "Saskatoon River", "Regina Plains",
        "Victoria Harbour", "Kelowna Lake",
    ],
    "Atlantic": [
        "Halifax Pier", "Dartmouth Crossing", "Moncton Hub", "Saint John Port",
        "Fredericton Capital", "St. Johns Harbour", "Charlottetown Bay",
    ],
}


@dataclass(frozen=True)
class WarehouseInfo:
    db_path: Path
    location_count: int
    product_count: int
    week_count: int
    fact_rows: int


def default_sql_path() -> Path:
    return Path(__file__).resolve().parents[2] / "sql" / "semantic_views.sql"


def _allocate_unit_shares(total_units: int) -> list[int]:
    """Split a location's installed units cleanly across the 8 product categories."""
    counts = [max(1, round(total_units * prod[3])) for prod in PRODUCTS]
    diff = total_units - sum(counts)
    idx = 0
    while diff != 0:
        if diff > 0:
            counts[idx % len(counts)] += 1
            diff -= 1
        elif counts[idx % len(counts)] > 1:
            counts[idx % len(counts)] -= 1
            diff += 1
        idx += 1
    return counts


def build_warehouse(
    db_path: str | Path,
    *,
    seed: int = 2203,
    weeks: int = 52,
    sql_views_path: str | Path | None = None,
) -> WarehouseInfo:
    """Create and populate the governed Nucleus SQLite warehouse with canonical views."""
    target = Path(db_path)
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists():
        target.unlink()

    views_path = Path(sql_views_path) if sql_views_path else default_sql_path()
    views_sql = views_path.read_text(encoding="utf-8")

    rng = random.Random(seed)
    conn = sqlite3.connect(target)
    try:
        conn.executescript(
            """
            PRAGMA foreign_keys = ON;

            CREATE TABLE dim_location (
                location_id TEXT PRIMARY KEY,
                location_name TEXT NOT NULL,
                region TEXT NOT NULL,
                tier TEXT NOT NULL,
                installed_units INTEGER NOT NULL
            );

            CREATE TABLE dim_product (
                product_id TEXT PRIMARY KEY,
                product_name TEXT NOT NULL,
                product_family TEXT NOT NULL,
                target_margin_pct REAL NOT NULL
            );

            CREATE TABLE fact_weekly_performance (
                week_start TEXT NOT NULL,
                location_id TEXT NOT NULL,
                product_id TEXT NOT NULL,
                handle_volume REAL NOT NULL,
                gross_revenue REAL NOT NULL,
                operating_cost REAL NOT NULL,
                active_units INTEGER NOT NULL,
                unit_days INTEGER NOT NULL,
                PRIMARY KEY (week_start, location_id, product_id),
                FOREIGN KEY (location_id) REFERENCES dim_location (location_id),
                FOREIGN KEY (product_id) REFERENCES dim_product (product_id)
            );
            """
        )

        locations: list[tuple[str, str, str, str, int, float]] = []
        loc_num = 1
        for region in REGIONS:
            for idx, city in enumerate(CITY_NAMES[region]):
                tier = "Flagship" if idx < 3 else ("Core" if idx < 7 else "Growth")
                units = (
                    rng.randint(155, 210)
                    if tier == "Flagship"
                    else (rng.randint(95, 145) if tier == "Core" else rng.randint(55, 90))
                )
                loc_factor = 1.0
                # Deliberately seed underperforming and overperforming sites for diagnostics
                if loc_num in (9, 24, 34):
                    loc_factor = 0.72
                elif loc_num in (1, 11, 20):
                    loc_factor = 1.24
                else:
                    loc_factor = rng.uniform(0.90, 1.12)
                locations.append((f"LOC-{loc_num:03d}", city, region, tier, units, loc_factor))
                loc_num += 1

        conn.executemany(
            "INSERT INTO dim_location VALUES (?, ?, ?, ?, ?)",
            [(loc[0], loc[1], loc[2], loc[3], loc[4]) for loc in locations],
        )

        conn.executemany(
            "INSERT INTO dim_product VALUES (?, ?, ?, ?)",
            [(p[0], p[1], p[2], round(100.0 * (1.0 - (0.37 + p[6])), 1)) for p in PRODUCTS],
        )

        start_monday = date(2025, 12, 15)
        fact_rows: list[tuple[str, str, str, float, float, float, int, int]] = []
        for week_idx in range(weeks):
            week_day = start_monday + timedelta(days=7 * week_idx)
            week_str = week_day.isoformat()
            # Realistic annual retail/gaming seasonality + slight organic growth
            month = week_day.month
            season = 1.14 if month in (11, 12, 7, 8) else (0.91 if month in (1, 2) else 1.0)
            trend = 1.0 + 0.0018 * week_idx

            for loc_id, _name, region, _tier, total_units, loc_factor in locations:
                reg_vol_mult, reg_hold, reg_cost = REGION_PARAMS[region]
                unit_splits = _allocate_unit_shares(total_units)
                for prod, prod_units in zip(PRODUCTS, unit_splits):
                    prod_id, _pname, _pfamily, _share, vol_per_unit, hold_delta, cost_delta = prod
                    noise = rng.gauss(1.0, 0.045)
                    handle = round(
                        max(500.0, prod_units * vol_per_unit * reg_vol_mult * loc_factor * season * trend * noise),
                        2,
                    )
                    hold = max(0.045, min(0.14, reg_hold + hold_delta + rng.gauss(0.0, 0.003)))
                    gross_rev = round(handle * hold, 2)
                    cost_ratio = max(0.22, min(0.58, reg_cost + cost_delta + rng.gauss(0.0, 0.015)))
                    op_cost = round(gross_rev * cost_ratio, 2)
                    unit_days = prod_units * 7
                    fact_rows.append(
                        (week_str, loc_id, prod_id, handle, gross_rev, op_cost, prod_units, unit_days)
                    )

        conn.executemany(
            "INSERT INTO fact_weekly_performance VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            fact_rows,
        )
        conn.executescript(views_sql)
        conn.commit()
    finally:
        conn.close()

    return WarehouseInfo(
        db_path=target,
        location_count=len(locations),
        product_count=len(PRODUCTS),
        week_count=weeks,
        fact_rows=len(fact_rows),
    )
