(() => {
  "use strict";

  const SEED_DATA = {"seed": 2203, "fact_rows": 14976, "exec_kpis": {"location_count": 36, "weeks_observed": 52, "handle_volume": 1153360340.18, "gross_revenue": 101283822.35, "net_contribution": 63469062.17, "hold_pct": 8.78, "margin_pct": 62.66, "yield_per_unit_day": 37.08, "active_units": 4702.0}, "region_perf": [{"region": "Ontario", "location_count": 10, "weeks_observed": 52, "handle_volume": 345329404.85, "gross_revenue": 31255763.13, "net_contribution": 20154784.76, "hold_pct": 9.05, "margin_pct": 64.48, "yield_per_unit_day": 44.87, "active_units": 1234.0}, {"region": "West", "location_count": 10, "weeks_observed": 52, "handle_volume": 325197541.74, "gross_revenue": 28838876.46, "net_contribution": 18315470.72, "hold_pct": 8.87, "margin_pct": 63.51, "yield_per_unit_day": 39.31, "active_units": 1280.0}, {"region": "Quebec", "location_count": 9, "weeks_observed": 52, "handle_volume": 280971409.1, "gross_revenue": 24304412.55, "net_contribution": 14958687.73, "hold_pct": 8.65, "margin_pct": 61.55, "yield_per_unit_day": 36.14, "active_units": 1137.0}, {"region": "Atlantic", "location_count": 7, "weeks_observed": 52, "handle_volume": 201861984.49, "gross_revenue": 16884770.21, "net_contribution": 10040118.96, "hold_pct": 8.36, "margin_pct": 59.46, "yield_per_unit_day": 26.24, "active_units": 1051.0}], "location_rows": [{"location_id": "LOC-001", "location_name": "Toronto Harbour", "region": "Ontario", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 63452978.96, "gross_revenue": 5741575.56, "operating_cost": 2039437.72, "net_contribution": 3702137.84, "unit_days": 68796, "active_units": 189.0, "hold_pct": 9.05, "margin_pct": 64.48, "yield_per_unit_day": 53.81}, {"location_id": "LOC-002", "location_name": "Mississauga Central", "region": "Ontario", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 55780172.59, "gross_revenue": 5049201.84, "operating_cost": 1791684.35, "net_contribution": 3257517.49, "unit_days": 73892, "active_units": 203.0, "hold_pct": 9.05, "margin_pct": 64.52, "yield_per_unit_day": 44.08}, {"location_id": "LOC-003", "location_name": "Brampton North", "region": "Ontario", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 49692874.52, "gross_revenue": 4499784.35, "operating_cost": 1600701.71, "net_contribution": 2899082.64, "unit_days": 62972, "active_units": 173.0, "hold_pct": 9.06, "margin_pct": 64.43, "yield_per_unit_day": 46.04}, {"location_id": "LOC-004", "location_name": "Ottawa Valley", "region": "Ontario", "tier": "Core", "weeks_observed": 52, "handle_volume": 28610594.31, "gross_revenue": 2585212.68, "operating_cost": 918560.08, "net_contribution": 1666652.6, "unit_days": 35672, "active_units": 98.0, "hold_pct": 9.04, "margin_pct": 64.47, "yield_per_unit_day": 46.72}, {"location_id": "LOC-005", "location_name": "Hamilton Pier", "region": "Ontario", "tier": "Core", "weeks_observed": 52, "handle_volume": 27203797.6, "gross_revenue": 2460853.59, "operating_cost": 873303.4, "net_contribution": 1587550.19, "unit_days": 35672, "active_units": 98.0, "hold_pct": 9.05, "margin_pct": 64.51, "yield_per_unit_day": 44.5}, {"location_id": "LOC-006", "location_name": "London West", "region": "Ontario", "tier": "Core", "weeks_observed": 52, "handle_volume": 25984420.71, "gross_revenue": 2353746.91, "operating_cost": 833828.07, "net_contribution": 1519918.84, "unit_days": 37856, "active_units": 104.0, "hold_pct": 9.06, "margin_pct": 64.57, "yield_per_unit_day": 40.15}, {"location_id": "LOC-007", "location_name": "Windsor Crossing", "region": "Ontario", "tier": "Core", "weeks_observed": 52, "handle_volume": 36901074.77, "gross_revenue": 3334846.7, "operating_cost": 1183849.2, "net_contribution": 2150997.5, "unit_days": 48776, "active_units": 134.0, "hold_pct": 9.04, "margin_pct": 64.5, "yield_per_unit_day": 44.1}, {"location_id": "LOC-008", "location_name": "Niagara Falls", "region": "Ontario", "tier": "Growth", "weeks_observed": 52, "handle_volume": 21268594.35, "gross_revenue": 1923464.55, "operating_cost": 688512.89, "net_contribution": 1234951.66, "unit_days": 25480, "active_units": 70.0, "hold_pct": 9.04, "margin_pct": 64.2, "yield_per_unit_day": 48.47}, {"location_id": "LOC-009", "location_name": "Kitchener Hub", "region": "Ontario", "tier": "Growth", "weeks_observed": 52, "handle_volume": 16979650.22, "gross_revenue": 1541474.27, "operating_cost": 545418.34, "net_contribution": 996055.93, "unit_days": 31668, "active_units": 87.0, "hold_pct": 9.08, "margin_pct": 64.62, "yield_per_unit_day": 31.45}, {"location_id": "LOC-010", "location_name": "Barrie Gateway", "region": "Ontario", "tier": "Growth", "weeks_observed": 52, "handle_volume": 19455246.82, "gross_revenue": 1765602.68, "operating_cost": 625682.61, "net_contribution": 1139920.07, "unit_days": 28392, "active_units": 78.0, "hold_pct": 9.08, "margin_pct": 64.56, "yield_per_unit_day": 40.15}, {"location_id": "LOC-011", "location_name": "Montreal Ville", "region": "Quebec", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 51330479.6, "gross_revenue": 4438810.25, "operating_cost": 1706469.8, "net_contribution": 2732340.45, "unit_days": 64428, "active_units": 177.0, "hold_pct": 8.65, "margin_pct": 61.56, "yield_per_unit_day": 42.41}, {"location_id": "LOC-012", "location_name": "Laval Metro", "region": "Quebec", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 41958944.6, "gross_revenue": 3636942.2, "operating_cost": 1398526.46, "net_contribution": 2238415.74, "unit_days": 63336, "active_units": 174.0, "hold_pct": 8.67, "margin_pct": 61.55, "yield_per_unit_day": 35.34}, {"location_id": "LOC-013", "location_name": "Quebec City Old", "region": "Quebec", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 44096677.52, "gross_revenue": 3806082.92, "operating_cost": 1462441.21, "net_contribution": 2343641.71, "unit_days": 67340, "active_units": 185.0, "hold_pct": 8.63, "margin_pct": 61.58, "yield_per_unit_day": 34.8}, {"location_id": "LOC-014", "location_name": "Gatineau River", "region": "Quebec", "tier": "Core", "weeks_observed": 52, "handle_volume": 29915147.93, "gross_revenue": 2583175.18, "operating_cost": 998306.56, "net_contribution": 1584868.62, "unit_days": 44408, "active_units": 122.0, "hold_pct": 8.64, "margin_pct": 61.35, "yield_per_unit_day": 35.69}, {"location_id": "LOC-015", "location_name": "Sherbrooke East", "region": "Quebec", "tier": "Core", "weeks_observed": 52, "handle_volume": 21619271.16, "gross_revenue": 1867476.21, "operating_cost": 718714.34, "net_contribution": 1148761.87, "unit_days": 36400, "active_units": 100.0, "hold_pct": 8.64, "margin_pct": 61.51, "yield_per_unit_day": 31.56}, {"location_id": "LOC-016", "location_name": "Trois-Rivieres", "region": "Quebec", "tier": "Core", "weeks_observed": 52, "handle_volume": 27112150.48, "gross_revenue": 2349372.0, "operating_cost": 903706.99, "net_contribution": 1445665.01, "unit_days": 40040, "active_units": 110.0, "hold_pct": 8.67, "margin_pct": 61.53, "yield_per_unit_day": 36.11}, {"location_id": "LOC-017", "location_name": "Longueuil South", "region": "Quebec", "tier": "Core", "weeks_observed": 52, "handle_volume": 29705110.41, "gross_revenue": 2566810.44, "operating_cost": 985088.37, "net_contribution": 1581722.07, "unit_days": 43680, "active_units": 120.0, "hold_pct": 8.64, "margin_pct": 61.62, "yield_per_unit_day": 36.21}, {"location_id": "LOC-018", "location_name": "Brossard Plaza", "region": "Quebec", "tier": "Growth", "weeks_observed": 52, "handle_volume": 20462560.29, "gross_revenue": 1771259.72, "operating_cost": 679687.41, "net_contribution": 1091572.31, "unit_days": 29484, "active_units": 81.0, "hold_pct": 8.66, "margin_pct": 61.63, "yield_per_unit_day": 37.02}, {"location_id": "LOC-019", "location_name": "Saguenay North", "region": "Quebec", "tier": "Growth", "weeks_observed": 52, "handle_volume": 14771067.11, "gross_revenue": 1284483.63, "operating_cost": 492783.68, "net_contribution": 791699.95, "unit_days": 24752, "active_units": 68.0, "hold_pct": 8.7, "margin_pct": 61.64, "yield_per_unit_day": 31.99}, {"location_id": "LOC-020", "location_name": "Vancouver Burrard", "region": "West", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 57182525.86, "gross_revenue": 5081407.71, "operating_cost": 1856193.13, "net_contribution": 3225214.58, "unit_days": 66248, "active_units": 182.0, "hold_pct": 8.89, "margin_pct": 63.47, "yield_per_unit_day": 48.68}, {"location_id": "LOC-021", "location_name": "Burnaby Station", "region": "West", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 46253095.81, "gross_revenue": 4112349.14, "operating_cost": 1497445.11, "net_contribution": 2614904.03, "unit_days": 67704, "active_units": 186.0, "hold_pct": 8.89, "margin_pct": 63.59, "yield_per_unit_day": 38.62}, {"location_id": "LOC-022", "location_name": "Surrey Central", "region": "West", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 49665676.18, "gross_revenue": 4395778.98, "operating_cost": 1607596.97, "net_contribution": 2788182.01, "unit_days": 67340, "active_units": 185.0, "hold_pct": 8.85, "margin_pct": 63.43, "yield_per_unit_day": 41.4}, {"location_id": "LOC-023", "location_name": "Calgary Stampede", "region": "West", "tier": "Core", "weeks_observed": 52, "handle_volume": 34632276.26, "gross_revenue": 3068397.37, "operating_cost": 1115815.11, "net_contribution": 1952582.26, "unit_days": 52052, "active_units": 143.0, "hold_pct": 8.86, "margin_pct": 63.64, "yield_per_unit_day": 37.51}, {"location_id": "LOC-024", "location_name": "Edmonton Ice", "region": "West", "tier": "Core", "weeks_observed": 52, "handle_volume": 24959401.41, "gross_revenue": 2212883.57, "operating_cost": 808168.83, "net_contribution": 1404714.74, "unit_days": 50232, "active_units": 138.0, "hold_pct": 8.87, "margin_pct": 63.48, "yield_per_unit_day": 27.96}, {"location_id": "LOC-025", "location_name": "Winnipeg Forks", "region": "West", "tier": "Core", "weeks_observed": 52, "handle_volume": 26956435.67, "gross_revenue": 2388511.37, "operating_cost": 872853.63, "net_contribution": 1515657.74, "unit_days": 37856, "active_units": 104.0, "hold_pct": 8.86, "margin_pct": 63.46, "yield_per_unit_day": 40.04}, {"location_id": "LOC-026", "location_name": "Saskatoon River", "region": "West", "tier": "Core", "weeks_observed": 52, "handle_volume": 26052002.18, "gross_revenue": 2310445.23, "operating_cost": 842738.48, "net_contribution": 1467706.75, "unit_days": 40040, "active_units": 110.0, "hold_pct": 8.87, "margin_pct": 63.52, "yield_per_unit_day": 36.66}, {"location_id": "LOC-027", "location_name": "Regina Plains", "region": "West", "tier": "Growth", "weeks_observed": 52, "handle_volume": 18857526.3, "gross_revenue": 1675360.18, "operating_cost": 609981.12, "net_contribution": 1065379.06, "unit_days": 28756, "active_units": 79.0, "hold_pct": 8.88, "margin_pct": 63.59, "yield_per_unit_day": 37.05}, {"location_id": "LOC-028", "location_name": "Victoria Harbour", "region": "West", "tier": "Growth", "weeks_observed": 52, "handle_volume": 22623612.61, "gross_revenue": 1999934.99, "operating_cost": 728777.16, "net_contribution": 1271157.83, "unit_days": 29848, "active_units": 82.0, "hold_pct": 8.84, "margin_pct": 63.56, "yield_per_unit_day": 42.59}, {"location_id": "LOC-029", "location_name": "Kelowna Lake", "region": "West", "tier": "Growth", "weeks_observed": 52, "handle_volume": 18014989.46, "gross_revenue": 1593807.92, "operating_cost": 583836.2, "net_contribution": 1009971.72, "unit_days": 25844, "active_units": 71.0, "hold_pct": 8.85, "margin_pct": 63.37, "yield_per_unit_day": 39.08}, {"location_id": "LOC-030", "location_name": "Halifax Pier", "region": "Atlantic", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 44121585.31, "gross_revenue": 3698676.69, "operating_cost": 1499679.79, "net_contribution": 2198996.9, "unit_days": 74984, "active_units": 206.0, "hold_pct": 8.38, "margin_pct": 59.45, "yield_per_unit_day": 29.33}, {"location_id": "LOC-031", "location_name": "Dartmouth Crossing", "region": "Atlantic", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 37293217.29, "gross_revenue": 3122136.51, "operating_cost": 1267506.79, "net_contribution": 1854629.72, "unit_days": 71708, "active_units": 197.0, "hold_pct": 8.37, "margin_pct": 59.4, "yield_per_unit_day": 25.86}, {"location_id": "LOC-032", "location_name": "Moncton Hub", "region": "Atlantic", "tier": "Flagship", "weeks_observed": 52, "handle_volume": 34633528.93, "gross_revenue": 2889814.09, "operating_cost": 1171374.08, "net_contribution": 1718440.01, "unit_days": 60060, "active_units": 165.0, "hold_pct": 8.34, "margin_pct": 59.47, "yield_per_unit_day": 28.61}, {"location_id": "LOC-033", "location_name": "Saint John Port", "region": "Atlantic", "tier": "Core", "weeks_observed": 52, "handle_volume": 23470132.54, "gross_revenue": 1965214.17, "operating_cost": 798245.87, "net_contribution": 1166968.3, "unit_days": 44408, "active_units": 122.0, "hold_pct": 8.37, "margin_pct": 59.38, "yield_per_unit_day": 26.28}, {"location_id": "LOC-034", "location_name": "Fredericton Capital", "region": "Atlantic", "tier": "Core", "weeks_observed": 52, "handle_volume": 16500584.27, "gross_revenue": 1382209.82, "operating_cost": 559591.64, "net_contribution": 822618.18, "unit_days": 42588, "active_units": 117.0, "hold_pct": 8.38, "margin_pct": 59.51, "yield_per_unit_day": 19.32}, {"location_id": "LOC-035", "location_name": "St. Johns Harbour", "region": "Atlantic", "tier": "Core", "weeks_observed": 52, "handle_volume": 25760884.59, "gross_revenue": 2149467.63, "operating_cost": 870120.13, "net_contribution": 1279347.5, "unit_days": 51324, "active_units": 141.0, "hold_pct": 8.34, "margin_pct": 59.52, "yield_per_unit_day": 24.93}, {"location_id": "LOC-036", "location_name": "Charlottetown Bay", "region": "Atlantic", "tier": "Core", "weeks_observed": 52, "handle_volume": 20082051.56, "gross_revenue": 1677251.3, "operating_cost": 678132.95, "net_contribution": 999118.35, "unit_days": 37492, "active_units": 103.0, "hold_pct": 8.35, "margin_pct": 59.57, "yield_per_unit_day": 26.65}], "product_rows": [{"region": "Atlantic", "product_id": "PRD-01", "product_category": "Core Video Terminals", "product_family": "Floor Hardware", "handle_volume": 47361255.24, "gross_revenue": 3937673.19, "operating_cost": 1537938.33, "net_contribution": 2399734.86, "unit_days": 107380, "active_units": 295.0, "hold_pct": 8.31, "margin_pct": 60.94, "yield_per_unit_day": 22.35}, {"region": "Atlantic", "product_id": "PRD-02", "product_category": "Premium Cabinets", "product_family": "Floor Hardware", "handle_volume": 41399537.27, "gross_revenue": 3652362.84, "operating_cost": 1388471.99, "net_contribution": 2263890.85, "unit_days": 68796, "active_units": 189.0, "hold_pct": 8.82, "margin_pct": 61.98, "yield_per_unit_day": 32.91}, {"region": "Atlantic", "product_id": "PRD-03", "product_category": "Progressive Link Pods", "product_family": "Linked Jackpots", "handle_volume": 36199723.17, "gross_revenue": 3335456.61, "operating_cost": 1500129.9, "net_contribution": 1835326.71, "unit_days": 53508, "active_units": 147.0, "hold_pct": 9.21, "margin_pct": 55.02, "yield_per_unit_day": 34.3}, {"region": "Atlantic", "product_id": "PRD-04", "product_category": "Electronic Table Games", "product_family": "Table Automation", "handle_volume": 24446068.12, "gross_revenue": 1687895.72, "operating_cost": 625937.1, "net_contribution": 1061958.62, "unit_days": 46228, "active_units": 127.0, "hold_pct": 6.9, "margin_pct": 62.92, "yield_per_unit_day": 22.97}, {"region": "Atlantic", "product_id": "PRD-05", "product_category": "Stepper Classics", "product_family": "Floor Hardware", "handle_volume": 14372791.64, "gross_revenue": 1217382.99, "operating_cost": 438036.2, "net_contribution": 779346.79, "unit_days": 38220, "active_units": 105.0, "hold_pct": 8.47, "margin_pct": 64.02, "yield_per_unit_day": 20.39}, {"region": "Atlantic", "product_id": "PRD-06", "product_category": "VIP High-Limit", "product_family": "Premium Tiers", "handle_volume": 26915270.59, "gross_revenue": 2009629.26, "operating_cost": 927603.47, "net_contribution": 1082025.79, "unit_days": 30212, "active_units": 83.0, "hold_pct": 7.47, "margin_pct": 53.84, "yield_per_unit_day": 35.81}, {"region": "Atlantic", "product_id": "PRD-07", "product_category": "Instant Play Kiosks", "product_family": "Self-Service", "handle_volume": 6292698.96, "gross_revenue": 604591.12, "operating_cost": 211142.97, "net_contribution": 393448.15, "unit_days": 22568, "active_units": 62.0, "hold_pct": 9.61, "margin_pct": 65.08, "yield_per_unit_day": 17.43}, {"region": "Atlantic", "product_id": "PRD-08", "product_category": "Loyalty & Digital Tie-In", "product_family": "Omnichannel", "handle_volume": 4874639.5, "gross_revenue": 439778.48, "operating_cost": 215391.29, "net_contribution": 224387.19, "unit_days": 15652, "active_units": 43.0, "hold_pct": 9.02, "margin_pct": 51.02, "yield_per_unit_day": 14.34}, {"region": "Ontario", "product_id": "PRD-01", "product_category": "Core Video Terminals", "product_family": "Floor Hardware", "handle_volume": 80397424.65, "gross_revenue": 7224213.47, "operating_cost": 2459705.62, "net_contribution": 4764507.85, "unit_days": 125944, "active_units": 346.0, "hold_pct": 8.99, "margin_pct": 65.95, "yield_per_unit_day": 37.83}, {"region": "Ontario", "product_id": "PRD-02", "product_category": "Premium Cabinets", "product_family": "Floor Hardware", "handle_volume": 71573957.9, "gross_revenue": 6787650.42, "operating_cost": 2238294.19, "net_contribution": 4549356.23, "unit_days": 81536, "active_units": 224.0, "hold_pct": 9.48, "margin_pct": 67.02, "yield_per_unit_day": 55.8}, {"region": "Ontario", "product_id": "PRD-03", "product_category": "Progressive Link Pods", "product_family": "Linked Jackpots", "handle_volume": 61634403.5, "gross_revenue": 6089916.17, "operating_cost": 2438921.64, "net_contribution": 3650994.53, "unit_days": 62972, "active_units": 173.0, "hold_pct": 9.88, "margin_pct": 59.95, "yield_per_unit_day": 57.98}, {"region": "Ontario", "product_id": "PRD-04", "product_category": "Electronic Table Games", "product_family": "Table Automation", "handle_volume": 41534816.84, "gross_revenue": 3163574.61, "operating_cost": 1013475.35, "net_contribution": 2150099.26, "unit_days": 53508, "active_units": 147.0, "hold_pct": 7.62, "margin_pct": 67.96, "yield_per_unit_day": 40.18}, {"region": "Ontario", "product_id": "PRD-05", "product_category": "Stepper Classics", "product_family": "Floor Hardware", "handle_volume": 24379787.23, "gross_revenue": 2239786.91, "operating_cost": 692144.8, "net_contribution": 1547642.11, "unit_days": 44772, "active_units": 123.0, "hold_pct": 9.19, "margin_pct": 69.1, "yield_per_unit_day": 34.57}, {"region": "Ontario", "product_id": "PRD-06", "product_category": "VIP High-Limit", "product_family": "Premium Tiers", "handle_volume": 46911767.41, "gross_revenue": 3855925.77, "operating_cost": 1578139.48, "net_contribution": 2277786.29, "unit_days": 36036, "active_units": 99.0, "hold_pct": 8.22, "margin_pct": 59.07, "yield_per_unit_day": 63.21}, {"region": "Ontario", "product_id": "PRD-07", "product_category": "Instant Play Kiosks", "product_family": "Self-Service", "handle_volume": 10784909.35, "gross_revenue": 1108723.75, "operating_cost": 334417.26, "net_contribution": 774306.49, "unit_days": 26572, "active_units": 73.0, "hold_pct": 10.28, "margin_pct": 69.84, "yield_per_unit_day": 29.14}, {"region": "Ontario", "product_id": "PRD-08", "product_category": "Loyalty & Digital Tie-In", "product_family": "Omnichannel", "handle_volume": 8112337.97, "gross_revenue": 785972.03, "operating_cost": 345880.03, "net_contribution": 440092.0, "unit_days": 17836, "active_units": 49.0, "hold_pct": 9.69, "margin_pct": 55.99, "yield_per_unit_day": 24.67}, {"region": "Quebec", "product_id": "PRD-01", "product_category": "Core Video Terminals", "product_family": "Floor Hardware", "handle_volume": 65720927.87, "gross_revenue": 5649411.65, "operating_cost": 2088265.46, "net_contribution": 3561146.19, "unit_days": 116480, "active_units": 320.0, "hold_pct": 8.6, "margin_pct": 63.04, "yield_per_unit_day": 30.57}, {"region": "Quebec", "product_id": "PRD-02", "product_category": "Premium Cabinets", "product_family": "Floor Hardware", "handle_volume": 57843330.98, "gross_revenue": 5249126.6, "operating_cost": 1886845.46, "net_contribution": 3362281.14, "unit_days": 74620, "active_units": 205.0, "hold_pct": 9.07, "margin_pct": 64.05, "yield_per_unit_day": 45.06}, {"region": "Quebec", "product_id": "PRD-03", "product_category": "Progressive Link Pods", "product_family": "Linked Jackpots", "handle_volume": 50222414.65, "gross_revenue": 4767476.5, "operating_cost": 2046344.61, "net_contribution": 2721131.89, "unit_days": 57876, "active_units": 159.0, "hold_pct": 9.49, "margin_pct": 57.08, "yield_per_unit_day": 47.02}, {"region": "Quebec", "product_id": "PRD-04", "product_category": "Electronic Table Games", "product_family": "Table Automation", "handle_volume": 33789808.82, "gross_revenue": 2430699.64, "operating_cost": 850627.08, "net_contribution": 1580072.56, "unit_days": 49504, "active_units": 136.0, "hold_pct": 7.19, "margin_pct": 65.0, "yield_per_unit_day": 31.92}, {"region": "Quebec", "product_id": "PRD-05", "product_category": "Stepper Classics", "product_family": "Floor Hardware", "handle_volume": 19919195.43, "gross_revenue": 1756077.47, "operating_cost": 597826.47, "net_contribution": 1158251.0, "unit_days": 41132, "active_units": 113.0, "hold_pct": 8.82, "margin_pct": 65.96, "yield_per_unit_day": 28.16}, {"region": "Quebec", "product_id": "PRD-06", "product_category": "VIP High-Limit", "product_family": "Premium Tiers", "handle_volume": 38072080.46, "gross_revenue": 2967235.77, "operating_cost": 1300856.32, "net_contribution": 1666379.45, "unit_days": 33124, "active_units": 91.0, "hold_pct": 7.79, "margin_pct": 56.16, "yield_per_unit_day": 50.31}, {"region": "Quebec", "product_id": "PRD-07", "product_category": "Instant Play Kiosks", "product_family": "Self-Service", "handle_volume": 8885048.88, "gross_revenue": 877718.85, "operating_cost": 290035.06, "net_contribution": 587683.79, "unit_days": 24752, "active_units": 68.0, "hold_pct": 9.88, "margin_pct": 66.96, "yield_per_unit_day": 23.74}, {"region": "Quebec", "product_id": "PRD-08", "product_category": "Loyalty & Digital Tie-In", "product_family": "Omnichannel", "handle_volume": 6518602.01, "gross_revenue": 606666.07, "operating_cost": 284924.36, "net_contribution": 321741.71, "unit_days": 16380, "active_units": 45.0, "hold_pct": 9.31, "margin_pct": 53.03, "yield_per_unit_day": 19.64}, {"region": "West", "product_id": "PRD-01", "product_category": "Core Video Terminals", "product_family": "Floor Hardware", "handle_volume": 76292529.26, "gross_revenue": 6739371.71, "operating_cost": 2359050.05, "net_contribution": 4380321.66, "unit_days": 131404, "active_units": 361.0, "hold_pct": 8.83, "margin_pct": 65.0, "yield_per_unit_day": 33.33}, {"region": "West", "product_id": "PRD-02", "product_category": "Premium Cabinets", "product_family": "Floor Hardware", "handle_volume": 66901651.34, "gross_revenue": 6217543.69, "operating_cost": 2116324.46, "net_contribution": 4101219.23, "unit_days": 84084, "active_units": 231.0, "hold_pct": 9.29, "margin_pct": 65.96, "yield_per_unit_day": 48.78}, {"region": "West", "product_id": "PRD-03", "product_category": "Progressive Link Pods", "product_family": "Linked Jackpots", "handle_volume": 57828605.32, "gross_revenue": 5608188.94, "operating_cost": 2295741.78, "net_contribution": 3312447.16, "unit_days": 64792, "active_units": 178.0, "hold_pct": 9.7, "margin_pct": 59.06, "yield_per_unit_day": 51.12}, {"region": "West", "product_id": "PRD-04", "product_category": "Electronic Table Games", "product_family": "Table Automation", "handle_volume": 39097252.71, "gross_revenue": 2901059.42, "operating_cost": 954844.56, "net_contribution": 1946214.86, "unit_days": 55692, "active_units": 153.0, "hold_pct": 7.42, "margin_pct": 67.09, "yield_per_unit_day": 34.95}, {"region": "West", "product_id": "PRD-05", "product_category": "Stepper Classics", "product_family": "Floor Hardware", "handle_volume": 22954848.54, "gross_revenue": 2068877.62, "operating_cost": 661354.1, "net_contribution": 1407523.52, "unit_days": 46228, "active_units": 127.0, "hold_pct": 9.01, "margin_pct": 68.03, "yield_per_unit_day": 30.45}, {"region": "West", "product_id": "PRD-06", "product_category": "VIP High-Limit", "product_family": "Premium Tiers", "handle_volume": 44376601.86, "gross_revenue": 3557280.89, "operating_cost": 1494576.18, "net_contribution": 2062704.71, "unit_days": 37492, "active_units": 103.0, "hold_pct": 8.02, "margin_pct": 57.99, "yield_per_unit_day": 55.02}, {"region": "West", "product_id": "PRD-07", "product_category": "Instant Play Kiosks", "product_family": "Self-Service", "handle_volume": 10303606.58, "gross_revenue": 1039487.67, "operating_cost": 323200.74, "net_contribution": 716286.93, "unit_days": 28028, "active_units": 77.0, "hold_pct": 10.09, "margin_pct": 68.91, "yield_per_unit_day": 25.56}, {"region": "West", "product_id": "PRD-08", "product_category": "Loyalty & Digital Tie-In", "product_family": "Omnichannel", "handle_volume": 7442446.13, "gross_revenue": 707066.52, "operating_cost": 318313.87, "net_contribution": 388752.65, "unit_days": 18200, "active_units": 50.0, "hold_pct": 9.5, "margin_pct": 54.98, "yield_per_unit_day": 21.36}], "weekly_rows": [{"week_start": "2025-12-15", "region": "Atlantic", "handle_volume": 4098507.75, "gross_revenue": 340269.45, "operating_cost": 139035.24, "net_contribution": 201234.21, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.3, "margin_pct": 59.14, "yield_per_unit_day": 27.35}, {"week_start": "2025-12-15", "region": "Ontario", "handle_volume": 6947211.33, "gross_revenue": 632496.47, "operating_cost": 224286.29, "net_contribution": 408210.18, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.1, "margin_pct": 64.54, "yield_per_unit_day": 47.26}, {"week_start": "2025-12-15", "region": "Quebec", "handle_volume": 5693502.74, "gross_revenue": 491180.41, "operating_cost": 189815.64, "net_contribution": 301364.77, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.63, "margin_pct": 61.36, "yield_per_unit_day": 37.86}, {"week_start": "2025-12-15", "region": "West", "handle_volume": 6532722.2, "gross_revenue": 584167.6, "operating_cost": 213770.8, "net_contribution": 370396.8, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.94, "margin_pct": 63.41, "yield_per_unit_day": 41.34}, {"week_start": "2025-12-22", "region": "Atlantic", "handle_volume": 4095539.54, "gross_revenue": 339611.56, "operating_cost": 137070.63, "net_contribution": 202540.93, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.29, "margin_pct": 59.64, "yield_per_unit_day": 27.53}, {"week_start": "2025-12-22", "region": "Ontario", "handle_volume": 7019871.7, "gross_revenue": 641332.5, "operating_cost": 228183.9, "net_contribution": 413148.6, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.14, "margin_pct": 64.42, "yield_per_unit_day": 47.83}, {"week_start": "2025-12-22", "region": "Quebec", "handle_volume": 5676912.99, "gross_revenue": 489328.44, "operating_cost": 188003.6, "net_contribution": 301324.84, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.62, "margin_pct": 61.58, "yield_per_unit_day": 37.86}, {"week_start": "2025-12-22", "region": "West", "handle_volume": 6570637.95, "gross_revenue": 581619.41, "operating_cost": 212949.61, "net_contribution": 368669.8, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.85, "margin_pct": 63.39, "yield_per_unit_day": 41.15}, {"week_start": "2025-12-29", "region": "Atlantic", "handle_volume": 4144973.33, "gross_revenue": 347962.76, "operating_cost": 140702.9, "net_contribution": 207259.86, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.56, "yield_per_unit_day": 28.17}, {"week_start": "2025-12-29", "region": "Ontario", "handle_volume": 6988850.46, "gross_revenue": 632450.43, "operating_cost": 227148.5, "net_contribution": 405301.93, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.05, "margin_pct": 64.08, "yield_per_unit_day": 46.92}, {"week_start": "2025-12-29", "region": "Quebec", "handle_volume": 5708212.62, "gross_revenue": 494911.92, "operating_cost": 188882.33, "net_contribution": 306029.59, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.67, "margin_pct": 61.84, "yield_per_unit_day": 38.45}, {"week_start": "2025-12-29", "region": "West", "handle_volume": 6666691.11, "gross_revenue": 589235.27, "operating_cost": 215241.44, "net_contribution": 373993.83, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.84, "margin_pct": 63.47, "yield_per_unit_day": 41.74}, {"week_start": "2026-01-05", "region": "Atlantic", "handle_volume": 3290041.08, "gross_revenue": 274927.0, "operating_cost": 111106.15, "net_contribution": 163820.85, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.36, "margin_pct": 59.59, "yield_per_unit_day": 22.27}, {"week_start": "2026-01-05", "region": "Ontario", "handle_volume": 5582597.39, "gross_revenue": 505977.69, "operating_cost": 180316.39, "net_contribution": 325661.3, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.36, "yield_per_unit_day": 37.7}, {"week_start": "2026-01-05", "region": "Quebec", "handle_volume": 4581140.92, "gross_revenue": 397532.57, "operating_cost": 152842.89, "net_contribution": 244689.68, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.68, "margin_pct": 61.55, "yield_per_unit_day": 30.74}, {"week_start": "2026-01-05", "region": "West", "handle_volume": 5260908.55, "gross_revenue": 464950.43, "operating_cost": 170569.35, "net_contribution": 294381.08, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.84, "margin_pct": 63.31, "yield_per_unit_day": 32.86}, {"week_start": "2026-01-12", "region": "Atlantic", "handle_volume": 3255714.03, "gross_revenue": 272169.9, "operating_cost": 110201.91, "net_contribution": 161967.99, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.36, "margin_pct": 59.51, "yield_per_unit_day": 22.02}, {"week_start": "2026-01-12", "region": "Ontario", "handle_volume": 5567712.33, "gross_revenue": 506158.35, "operating_cost": 179628.97, "net_contribution": 326529.38, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.09, "margin_pct": 64.51, "yield_per_unit_day": 37.8}, {"week_start": "2026-01-12", "region": "Quebec", "handle_volume": 4587575.33, "gross_revenue": 397489.01, "operating_cost": 154135.47, "net_contribution": 243353.54, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.66, "margin_pct": 61.22, "yield_per_unit_day": 30.58}, {"week_start": "2026-01-12", "region": "West", "handle_volume": 5314796.91, "gross_revenue": 471624.75, "operating_cost": 171092.83, "net_contribution": 300531.92, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.87, "margin_pct": 63.72, "yield_per_unit_day": 33.54}, {"week_start": "2026-01-19", "region": "Atlantic", "handle_volume": 3299335.81, "gross_revenue": 275427.55, "operating_cost": 110927.53, "net_contribution": 164500.02, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.35, "margin_pct": 59.73, "yield_per_unit_day": 22.36}, {"week_start": "2026-01-19", "region": "Ontario", "handle_volume": 5649168.64, "gross_revenue": 509248.72, "operating_cost": 180182.74, "net_contribution": 329065.98, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.01, "margin_pct": 64.62, "yield_per_unit_day": 38.1}, {"week_start": "2026-01-19", "region": "Quebec", "handle_volume": 4572924.71, "gross_revenue": 393387.2, "operating_cost": 150287.95, "net_contribution": 243099.25, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.6, "margin_pct": 61.8, "yield_per_unit_day": 30.54}, {"week_start": "2026-01-19", "region": "West", "handle_volume": 5328820.26, "gross_revenue": 470468.93, "operating_cost": 172788.62, "net_contribution": 297680.31, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.83, "margin_pct": 63.27, "yield_per_unit_day": 33.22}, {"week_start": "2026-01-26", "region": "Atlantic", "handle_volume": 3319442.85, "gross_revenue": 277193.44, "operating_cost": 112368.33, "net_contribution": 164825.11, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.35, "margin_pct": 59.46, "yield_per_unit_day": 22.4}, {"week_start": "2026-01-26", "region": "Ontario", "handle_volume": 5669458.18, "gross_revenue": 512747.51, "operating_cost": 183322.11, "net_contribution": 329425.4, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.04, "margin_pct": 64.25, "yield_per_unit_day": 38.14}, {"week_start": "2026-01-26", "region": "Quebec", "handle_volume": 4579251.83, "gross_revenue": 393136.6, "operating_cost": 150380.07, "net_contribution": 242756.53, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.59, "margin_pct": 61.75, "yield_per_unit_day": 30.5}, {"week_start": "2026-01-26", "region": "West", "handle_volume": 5313847.07, "gross_revenue": 469597.33, "operating_cost": 172677.68, "net_contribution": 296919.65, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.84, "margin_pct": 63.23, "yield_per_unit_day": 33.14}, {"week_start": "2026-02-02", "region": "Atlantic", "handle_volume": 3307093.38, "gross_revenue": 278566.27, "operating_cost": 112353.29, "net_contribution": 166212.98, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.42, "margin_pct": 59.67, "yield_per_unit_day": 22.59}, {"week_start": "2026-02-02", "region": "Ontario", "handle_volume": 5615860.35, "gross_revenue": 509949.18, "operating_cost": 181938.32, "net_contribution": 328010.86, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.08, "margin_pct": 64.32, "yield_per_unit_day": 37.97}, {"week_start": "2026-02-02", "region": "Quebec", "handle_volume": 4611493.7, "gross_revenue": 395769.37, "operating_cost": 151172.91, "net_contribution": 244596.46, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.58, "margin_pct": 61.8, "yield_per_unit_day": 30.73}, {"week_start": "2026-02-02", "region": "West", "handle_volume": 5348597.01, "gross_revenue": 476496.54, "operating_cost": 173901.91, "net_contribution": 302594.63, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.91, "margin_pct": 63.5, "yield_per_unit_day": 33.77}, {"week_start": "2026-02-09", "region": "Atlantic", "handle_volume": 3268849.31, "gross_revenue": 274436.61, "operating_cost": 110584.93, "net_contribution": 163851.68, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.4, "margin_pct": 59.7, "yield_per_unit_day": 22.27}, {"week_start": "2026-02-09", "region": "Ontario", "handle_volume": 5588538.22, "gross_revenue": 505726.92, "operating_cost": 178921.91, "net_contribution": 326805.01, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.05, "margin_pct": 64.62, "yield_per_unit_day": 37.83}, {"week_start": "2026-02-09", "region": "Quebec", "handle_volume": 4616149.29, "gross_revenue": 399386.72, "operating_cost": 154169.78, "net_contribution": 245216.94, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.65, "margin_pct": 61.4, "yield_per_unit_day": 30.81}, {"week_start": "2026-02-09", "region": "West", "handle_volume": 5312514.23, "gross_revenue": 474165.81, "operating_cost": 173300.24, "net_contribution": 300865.57, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.93, "margin_pct": 63.45, "yield_per_unit_day": 33.58}, {"week_start": "2026-02-16", "region": "Atlantic", "handle_volume": 3307181.46, "gross_revenue": 276889.59, "operating_cost": 111996.55, "net_contribution": 164893.04, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.37, "margin_pct": 59.55, "yield_per_unit_day": 22.41}, {"week_start": "2026-02-16", "region": "Ontario", "handle_volume": 5739186.53, "gross_revenue": 519213.04, "operating_cost": 184354.4, "net_contribution": 334858.64, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.05, "margin_pct": 64.49, "yield_per_unit_day": 38.77}, {"week_start": "2026-02-16", "region": "Quebec", "handle_volume": 4592641.17, "gross_revenue": 398498.38, "operating_cost": 154371.6, "net_contribution": 244126.78, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.68, "margin_pct": 61.26, "yield_per_unit_day": 30.67}, {"week_start": "2026-02-16", "region": "West", "handle_volume": 5340482.0, "gross_revenue": 471847.43, "operating_cost": 171832.61, "net_contribution": 300014.82, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.84, "margin_pct": 63.58, "yield_per_unit_day": 33.48}, {"week_start": "2026-02-23", "region": "Atlantic", "handle_volume": 3303763.32, "gross_revenue": 274844.04, "operating_cost": 110440.56, "net_contribution": 164403.48, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.32, "margin_pct": 59.82, "yield_per_unit_day": 22.35}, {"week_start": "2026-02-23", "region": "Ontario", "handle_volume": 5713666.02, "gross_revenue": 519120.27, "operating_cost": 183830.33, "net_contribution": 335289.94, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.09, "margin_pct": 64.59, "yield_per_unit_day": 38.82}, {"week_start": "2026-02-23", "region": "Quebec", "handle_volume": 4602628.63, "gross_revenue": 395240.66, "operating_cost": 152819.7, "net_contribution": 242420.96, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.59, "margin_pct": 61.34, "yield_per_unit_day": 30.46}, {"week_start": "2026-02-23", "region": "West", "handle_volume": 5358537.74, "gross_revenue": 472348.36, "operating_cost": 171773.47, "net_contribution": 300574.89, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.81, "margin_pct": 63.63, "yield_per_unit_day": 33.55}, {"week_start": "2026-03-02", "region": "Atlantic", "handle_volume": 3654478.46, "gross_revenue": 306641.38, "operating_cost": 123789.48, "net_contribution": 182851.9, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.63, "yield_per_unit_day": 24.85}, {"week_start": "2026-03-02", "region": "Ontario", "handle_volume": 6241993.51, "gross_revenue": 568605.1, "operating_cost": 199849.38, "net_contribution": 368755.72, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.11, "margin_pct": 64.85, "yield_per_unit_day": 42.69}, {"week_start": "2026-03-02", "region": "Quebec", "handle_volume": 5075783.94, "gross_revenue": 438371.68, "operating_cost": 168464.66, "net_contribution": 269907.02, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.64, "margin_pct": 61.57, "yield_per_unit_day": 33.91}, {"week_start": "2026-03-02", "region": "West", "handle_volume": 5858594.48, "gross_revenue": 521108.04, "operating_cost": 188975.65, "net_contribution": 332132.39, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.74, "yield_per_unit_day": 37.07}, {"week_start": "2026-03-09", "region": "Atlantic", "handle_volume": 3684285.09, "gross_revenue": 305470.81, "operating_cost": 124248.54, "net_contribution": 181222.27, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.29, "margin_pct": 59.33, "yield_per_unit_day": 24.63}, {"week_start": "2026-03-09", "region": "Ontario", "handle_volume": 6249913.64, "gross_revenue": 566548.1, "operating_cost": 200391.29, "net_contribution": 366156.81, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.63, "yield_per_unit_day": 42.39}, {"week_start": "2026-03-09", "region": "Quebec", "handle_volume": 5149709.73, "gross_revenue": 449150.32, "operating_cost": 172100.83, "net_contribution": 277049.49, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.72, "margin_pct": 61.68, "yield_per_unit_day": 34.81}, {"week_start": "2026-03-09", "region": "West", "handle_volume": 5853318.67, "gross_revenue": 523029.55, "operating_cost": 191203.97, "net_contribution": 331825.58, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.94, "margin_pct": 63.44, "yield_per_unit_day": 37.03}, {"week_start": "2026-03-16", "region": "Atlantic", "handle_volume": 3654931.86, "gross_revenue": 306711.1, "operating_cost": 124438.0, "net_contribution": 182273.1, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.43, "yield_per_unit_day": 24.78}, {"week_start": "2026-03-16", "region": "Ontario", "handle_volume": 6310317.88, "gross_revenue": 571601.79, "operating_cost": 202574.69, "net_contribution": 369027.1, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.56, "yield_per_unit_day": 42.72}, {"week_start": "2026-03-16", "region": "Quebec", "handle_volume": 5137506.21, "gross_revenue": 444284.0, "operating_cost": 172355.24, "net_contribution": 271928.76, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.65, "margin_pct": 61.21, "yield_per_unit_day": 34.17}, {"week_start": "2026-03-16", "region": "West", "handle_volume": 5926672.92, "gross_revenue": 526603.2, "operating_cost": 190380.9, "net_contribution": 336222.3, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.85, "yield_per_unit_day": 37.52}, {"week_start": "2026-03-23", "region": "Atlantic", "handle_volume": 3689129.86, "gross_revenue": 305229.54, "operating_cost": 124764.83, "net_contribution": 180464.71, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.27, "margin_pct": 59.12, "yield_per_unit_day": 24.53}, {"week_start": "2026-03-23", "region": "Ontario", "handle_volume": 6313254.42, "gross_revenue": 572942.95, "operating_cost": 202473.1, "net_contribution": 370469.85, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.08, "margin_pct": 64.66, "yield_per_unit_day": 42.89}, {"week_start": "2026-03-23", "region": "Quebec", "handle_volume": 5134778.15, "gross_revenue": 443597.57, "operating_cost": 170431.47, "net_contribution": 273166.1, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.64, "margin_pct": 61.58, "yield_per_unit_day": 34.32}, {"week_start": "2026-03-23", "region": "West", "handle_volume": 6028817.59, "gross_revenue": 533853.51, "operating_cost": 194783.71, "net_contribution": 339069.8, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.86, "margin_pct": 63.51, "yield_per_unit_day": 37.84}, {"week_start": "2026-03-30", "region": "Atlantic", "handle_volume": 3636118.83, "gross_revenue": 300614.88, "operating_cost": 120686.5, "net_contribution": 179928.38, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.27, "margin_pct": 59.85, "yield_per_unit_day": 24.46}, {"week_start": "2026-03-30", "region": "Ontario", "handle_volume": 6299043.56, "gross_revenue": 568927.3, "operating_cost": 202317.83, "net_contribution": 366609.47, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.44, "yield_per_unit_day": 42.44}, {"week_start": "2026-03-30", "region": "Quebec", "handle_volume": 5141067.58, "gross_revenue": 441205.24, "operating_cost": 169771.2, "net_contribution": 271434.04, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.58, "margin_pct": 61.52, "yield_per_unit_day": 34.1}, {"week_start": "2026-03-30", "region": "West", "handle_volume": 5816492.12, "gross_revenue": 521955.3, "operating_cost": 189897.03, "net_contribution": 332058.27, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.97, "margin_pct": 63.62, "yield_per_unit_day": 37.06}, {"week_start": "2026-04-06", "region": "Atlantic", "handle_volume": 3687108.39, "gross_revenue": 309348.02, "operating_cost": 125408.35, "net_contribution": 183939.67, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.46, "yield_per_unit_day": 25.0}, {"week_start": "2026-04-06", "region": "Ontario", "handle_volume": 6325289.8, "gross_revenue": 574292.36, "operating_cost": 205385.23, "net_contribution": 368907.13, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.08, "margin_pct": 64.24, "yield_per_unit_day": 42.71}, {"week_start": "2026-04-06", "region": "Quebec", "handle_volume": 5162227.06, "gross_revenue": 443898.1, "operating_cost": 169777.76, "net_contribution": 274120.34, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.6, "margin_pct": 61.75, "yield_per_unit_day": 34.44}, {"week_start": "2026-04-06", "region": "West", "handle_volume": 5865104.88, "gross_revenue": 522579.58, "operating_cost": 188091.6, "net_contribution": 334487.98, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.91, "margin_pct": 64.01, "yield_per_unit_day": 37.33}, {"week_start": "2026-04-13", "region": "Atlantic", "handle_volume": 3666912.7, "gross_revenue": 308494.13, "operating_cost": 123831.11, "net_contribution": 184663.02, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.41, "margin_pct": 59.86, "yield_per_unit_day": 25.1}, {"week_start": "2026-04-13", "region": "Ontario", "handle_volume": 6311230.55, "gross_revenue": 573510.34, "operating_cost": 202856.49, "net_contribution": 370653.85, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.09, "margin_pct": 64.63, "yield_per_unit_day": 42.91}, {"week_start": "2026-04-13", "region": "Quebec", "handle_volume": 5149900.6, "gross_revenue": 448540.34, "operating_cost": 171564.4, "net_contribution": 276975.94, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.71, "margin_pct": 61.75, "yield_per_unit_day": 34.8}, {"week_start": "2026-04-13", "region": "West", "handle_volume": 5953699.18, "gross_revenue": 529270.08, "operating_cost": 193492.95, "net_contribution": 335777.13, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.44, "yield_per_unit_day": 37.48}, {"week_start": "2026-04-20", "region": "Atlantic", "handle_volume": 3691959.09, "gross_revenue": 310138.2, "operating_cost": 126066.94, "net_contribution": 184071.26, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.4, "margin_pct": 59.35, "yield_per_unit_day": 25.02}, {"week_start": "2026-04-20", "region": "Ontario", "handle_volume": 6330146.39, "gross_revenue": 571533.94, "operating_cost": 202950.47, "net_contribution": 368583.47, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.49, "yield_per_unit_day": 42.67}, {"week_start": "2026-04-20", "region": "Quebec", "handle_volume": 5099326.21, "gross_revenue": 442159.1, "operating_cost": 171069.32, "net_contribution": 271089.78, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.67, "margin_pct": 61.31, "yield_per_unit_day": 34.06}, {"week_start": "2026-04-20", "region": "West", "handle_volume": 5930481.37, "gross_revenue": 530093.42, "operating_cost": 194029.69, "net_contribution": 336063.73, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.94, "margin_pct": 63.4, "yield_per_unit_day": 37.51}, {"week_start": "2026-04-27", "region": "Atlantic", "handle_volume": 3724945.56, "gross_revenue": 311748.79, "operating_cost": 126650.0, "net_contribution": 185098.79, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.37, "margin_pct": 59.37, "yield_per_unit_day": 25.16}, {"week_start": "2026-04-27", "region": "Ontario", "handle_volume": 6291896.16, "gross_revenue": 570114.73, "operating_cost": 200966.15, "net_contribution": 369148.58, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.75, "yield_per_unit_day": 42.74}, {"week_start": "2026-04-27", "region": "Quebec", "handle_volume": 5160444.47, "gross_revenue": 444877.75, "operating_cost": 171274.85, "net_contribution": 273602.9, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.62, "margin_pct": 61.5, "yield_per_unit_day": 34.38}, {"week_start": "2026-04-27", "region": "West", "handle_volume": 5977366.7, "gross_revenue": 532467.23, "operating_cost": 194175.78, "net_contribution": 338291.45, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.91, "margin_pct": 63.53, "yield_per_unit_day": 37.76}, {"week_start": "2026-05-04", "region": "Atlantic", "handle_volume": 3726101.61, "gross_revenue": 311146.61, "operating_cost": 125925.83, "net_contribution": 185220.78, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.35, "margin_pct": 59.53, "yield_per_unit_day": 25.18}, {"week_start": "2026-05-04", "region": "Ontario", "handle_volume": 6347065.38, "gross_revenue": 573132.83, "operating_cost": 202697.17, "net_contribution": 370435.66, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.63, "yield_per_unit_day": 42.88}, {"week_start": "2026-05-04", "region": "Quebec", "handle_volume": 5186809.09, "gross_revenue": 450692.1, "operating_cost": 172164.45, "net_contribution": 278527.65, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.69, "margin_pct": 61.8, "yield_per_unit_day": 35.0}, {"week_start": "2026-05-04", "region": "West", "handle_volume": 5916824.84, "gross_revenue": 527049.05, "operating_cost": 192273.93, "net_contribution": 334775.12, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.91, "margin_pct": 63.52, "yield_per_unit_day": 37.36}, {"week_start": "2026-05-11", "region": "Atlantic", "handle_volume": 3657054.54, "gross_revenue": 307468.25, "operating_cost": 125121.3, "net_contribution": 182346.95, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.41, "margin_pct": 59.31, "yield_per_unit_day": 24.79}, {"week_start": "2026-05-11", "region": "Ontario", "handle_volume": 6392417.59, "gross_revenue": 576669.72, "operating_cost": 203270.54, "net_contribution": 373399.18, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.02, "margin_pct": 64.75, "yield_per_unit_day": 43.23}, {"week_start": "2026-05-11", "region": "Quebec", "handle_volume": 5135879.49, "gross_revenue": 446035.6, "operating_cost": 171534.67, "net_contribution": 274500.93, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.68, "margin_pct": 61.54, "yield_per_unit_day": 34.49}, {"week_start": "2026-05-11", "region": "West", "handle_volume": 5985892.72, "gross_revenue": 524100.86, "operating_cost": 191506.56, "net_contribution": 332594.3, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.76, "margin_pct": 63.46, "yield_per_unit_day": 37.12}, {"week_start": "2026-05-18", "region": "Atlantic", "handle_volume": 3768199.59, "gross_revenue": 316023.08, "operating_cost": 127028.43, "net_contribution": 188994.65, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.8, "yield_per_unit_day": 25.69}, {"week_start": "2026-05-18", "region": "Ontario", "handle_volume": 6339707.1, "gross_revenue": 572921.93, "operating_cost": 205272.31, "net_contribution": 367649.62, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.04, "margin_pct": 64.17, "yield_per_unit_day": 42.56}, {"week_start": "2026-05-18", "region": "Quebec", "handle_volume": 5177794.42, "gross_revenue": 449389.67, "operating_cost": 174599.59, "net_contribution": 274790.08, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.68, "margin_pct": 61.15, "yield_per_unit_day": 34.53}, {"week_start": "2026-05-18", "region": "West", "handle_volume": 6036238.99, "gross_revenue": 534640.76, "operating_cost": 194325.83, "net_contribution": 340314.93, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.86, "margin_pct": 63.65, "yield_per_unit_day": 37.98}, {"week_start": "2026-05-25", "region": "Atlantic", "handle_volume": 3705884.66, "gross_revenue": 309154.06, "operating_cost": 125079.98, "net_contribution": 184074.08, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.34, "margin_pct": 59.54, "yield_per_unit_day": 25.02}, {"week_start": "2026-05-25", "region": "Ontario", "handle_volume": 6401204.91, "gross_revenue": 574833.13, "operating_cost": 205615.1, "net_contribution": 369218.03, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 8.98, "margin_pct": 64.23, "yield_per_unit_day": 42.74}, {"week_start": "2026-05-25", "region": "Quebec", "handle_volume": 5195793.48, "gross_revenue": 453259.74, "operating_cost": 174004.87, "net_contribution": 279254.87, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.72, "margin_pct": 61.61, "yield_per_unit_day": 35.09}, {"week_start": "2026-05-25", "region": "West", "handle_volume": 6079509.27, "gross_revenue": 542746.78, "operating_cost": 198970.24, "net_contribution": 343776.54, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.93, "margin_pct": 63.34, "yield_per_unit_day": 38.37}, {"week_start": "2026-06-01", "region": "Atlantic", "handle_volume": 3717377.44, "gross_revenue": 311365.07, "operating_cost": 127822.65, "net_contribution": 183542.42, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.38, "margin_pct": 58.95, "yield_per_unit_day": 24.95}, {"week_start": "2026-06-01", "region": "Ontario", "handle_volume": 6356919.94, "gross_revenue": 573254.32, "operating_cost": 204320.89, "net_contribution": 368933.43, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.02, "margin_pct": 64.36, "yield_per_unit_day": 42.71}, {"week_start": "2026-06-01", "region": "Quebec", "handle_volume": 5225464.13, "gross_revenue": 450215.13, "operating_cost": 172153.77, "net_contribution": 278061.36, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.62, "margin_pct": 61.76, "yield_per_unit_day": 34.94}, {"week_start": "2026-06-01", "region": "West", "handle_volume": 5995450.68, "gross_revenue": 533178.65, "operating_cost": 194337.48, "net_contribution": 338841.17, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.55, "yield_per_unit_day": 37.82}, {"week_start": "2026-06-08", "region": "Atlantic", "handle_volume": 3783649.73, "gross_revenue": 316866.75, "operating_cost": 129244.65, "net_contribution": 187622.1, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.37, "margin_pct": 59.21, "yield_per_unit_day": 25.5}, {"week_start": "2026-06-08", "region": "Ontario", "handle_volume": 6364004.79, "gross_revenue": 573969.94, "operating_cost": 204886.94, "net_contribution": 369083.0, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.02, "margin_pct": 64.3, "yield_per_unit_day": 42.73}, {"week_start": "2026-06-08", "region": "Quebec", "handle_volume": 5187127.06, "gross_revenue": 451397.53, "operating_cost": 174644.01, "net_contribution": 276753.52, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.7, "margin_pct": 61.31, "yield_per_unit_day": 34.77}, {"week_start": "2026-06-08", "region": "West", "handle_volume": 6027970.38, "gross_revenue": 535588.89, "operating_cost": 195187.07, "net_contribution": 340401.82, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.56, "yield_per_unit_day": 37.99}, {"week_start": "2026-06-15", "region": "Atlantic", "handle_volume": 3766791.47, "gross_revenue": 315125.35, "operating_cost": 128738.03, "net_contribution": 186387.32, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.37, "margin_pct": 59.15, "yield_per_unit_day": 25.33}, {"week_start": "2026-06-15", "region": "Ontario", "handle_volume": 6444151.65, "gross_revenue": 581999.89, "operating_cost": 206274.62, "net_contribution": 375725.27, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.56, "yield_per_unit_day": 43.5}, {"week_start": "2026-06-15", "region": "Quebec", "handle_volume": 5204198.44, "gross_revenue": 447962.93, "operating_cost": 172179.52, "net_contribution": 275783.41, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.61, "margin_pct": 61.56, "yield_per_unit_day": 34.65}, {"week_start": "2026-06-15", "region": "West", "handle_volume": 5994746.67, "gross_revenue": 527595.02, "operating_cost": 193448.17, "net_contribution": 334146.85, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.8, "margin_pct": 63.33, "yield_per_unit_day": 37.29}, {"week_start": "2026-06-22", "region": "Atlantic", "handle_volume": 3746079.07, "gross_revenue": 312305.58, "operating_cost": 126907.68, "net_contribution": 185397.9, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.34, "margin_pct": 59.36, "yield_per_unit_day": 25.2}, {"week_start": "2026-06-22", "region": "Ontario", "handle_volume": 6424380.57, "gross_revenue": 581218.09, "operating_cost": 208303.33, "net_contribution": 372914.76, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.05, "margin_pct": 64.16, "yield_per_unit_day": 43.17}, {"week_start": "2026-06-22", "region": "Quebec", "handle_volume": 5209040.61, "gross_revenue": 452178.18, "operating_cost": 174610.57, "net_contribution": 277567.61, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.68, "margin_pct": 61.38, "yield_per_unit_day": 34.87}, {"week_start": "2026-06-22", "region": "West", "handle_volume": 6010598.35, "gross_revenue": 532729.84, "operating_cost": 193909.46, "net_contribution": 338820.38, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.86, "margin_pct": 63.6, "yield_per_unit_day": 37.81}, {"week_start": "2026-06-29", "region": "Atlantic", "handle_volume": 3781637.83, "gross_revenue": 315464.03, "operating_cost": 127943.16, "net_contribution": 187520.87, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.34, "margin_pct": 59.44, "yield_per_unit_day": 25.49}, {"week_start": "2026-06-29", "region": "Ontario", "handle_volume": 6484250.4, "gross_revenue": 587717.85, "operating_cost": 206920.76, "net_contribution": 380797.09, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.79, "yield_per_unit_day": 44.08}, {"week_start": "2026-06-29", "region": "Quebec", "handle_volume": 5208372.09, "gross_revenue": 450548.25, "operating_cost": 173693.28, "net_contribution": 276854.97, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.65, "margin_pct": 61.45, "yield_per_unit_day": 34.79}, {"week_start": "2026-06-29", "region": "West", "handle_volume": 6069594.06, "gross_revenue": 537612.34, "operating_cost": 195964.19, "net_contribution": 341648.15, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.86, "margin_pct": 63.55, "yield_per_unit_day": 38.13}, {"week_start": "2026-07-06", "region": "Atlantic", "handle_volume": 4335690.35, "gross_revenue": 357356.44, "operating_cost": 145775.99, "net_contribution": 211580.45, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.24, "margin_pct": 59.21, "yield_per_unit_day": 28.76}, {"week_start": "2026-07-06", "region": "Ontario", "handle_volume": 7304815.93, "gross_revenue": 653458.49, "operating_cost": 233163.56, "net_contribution": 420294.93, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 8.95, "margin_pct": 64.32, "yield_per_unit_day": 48.66}, {"week_start": "2026-07-06", "region": "Quebec", "handle_volume": 6044431.84, "gross_revenue": 523483.53, "operating_cost": 201866.95, "net_contribution": 321616.58, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.66, "margin_pct": 61.44, "yield_per_unit_day": 40.41}, {"week_start": "2026-07-06", "region": "West", "handle_volume": 6962785.02, "gross_revenue": 620904.47, "operating_cost": 227448.7, "net_contribution": 393455.77, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.92, "margin_pct": 63.37, "yield_per_unit_day": 43.91}, {"week_start": "2026-07-13", "region": "Atlantic", "handle_volume": 4359705.5, "gross_revenue": 366948.66, "operating_cost": 147784.6, "net_contribution": 219164.06, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.42, "margin_pct": 59.73, "yield_per_unit_day": 29.79}, {"week_start": "2026-07-13", "region": "Ontario", "handle_volume": 7386839.05, "gross_revenue": 667114.84, "operating_cost": 238917.27, "net_contribution": 428197.57, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.19, "yield_per_unit_day": 49.57}, {"week_start": "2026-07-13", "region": "Quebec", "handle_volume": 5975329.38, "gross_revenue": 513398.06, "operating_cost": 198627.45, "net_contribution": 314770.61, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.59, "margin_pct": 61.31, "yield_per_unit_day": 39.55}, {"week_start": "2026-07-13", "region": "West", "handle_volume": 6942057.97, "gross_revenue": 615986.54, "operating_cost": 224352.45, "net_contribution": 391634.09, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.87, "margin_pct": 63.58, "yield_per_unit_day": 43.71}, {"week_start": "2026-07-20", "region": "Atlantic", "handle_volume": 4321381.48, "gross_revenue": 362416.41, "operating_cost": 147698.04, "net_contribution": 214718.37, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.25, "yield_per_unit_day": 29.19}, {"week_start": "2026-07-20", "region": "Ontario", "handle_volume": 7377995.0, "gross_revenue": 674542.58, "operating_cost": 238438.28, "net_contribution": 436104.3, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.14, "margin_pct": 64.65, "yield_per_unit_day": 50.49}, {"week_start": "2026-07-20", "region": "Quebec", "handle_volume": 6008291.09, "gross_revenue": 520146.48, "operating_cost": 199723.04, "net_contribution": 320423.44, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.66, "margin_pct": 61.6, "yield_per_unit_day": 40.26}, {"week_start": "2026-07-20", "region": "West", "handle_volume": 6938039.39, "gross_revenue": 615167.89, "operating_cost": 223338.46, "net_contribution": 391829.43, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.87, "margin_pct": 63.69, "yield_per_unit_day": 43.73}, {"week_start": "2026-07-27", "region": "Atlantic", "handle_volume": 4282295.47, "gross_revenue": 357551.89, "operating_cost": 146221.56, "net_contribution": 211330.33, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.35, "margin_pct": 59.1, "yield_per_unit_day": 28.73}, {"week_start": "2026-07-27", "region": "Ontario", "handle_volume": 7466560.06, "gross_revenue": 675024.79, "operating_cost": 239023.23, "net_contribution": 436001.56, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.04, "margin_pct": 64.59, "yield_per_unit_day": 50.47}, {"week_start": "2026-07-27", "region": "Quebec", "handle_volume": 6041850.29, "gross_revenue": 520120.14, "operating_cost": 199448.57, "net_contribution": 320671.57, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.61, "margin_pct": 61.65, "yield_per_unit_day": 40.29}, {"week_start": "2026-07-27", "region": "West", "handle_volume": 6911619.77, "gross_revenue": 613662.44, "operating_cost": 226555.71, "net_contribution": 387106.73, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.88, "margin_pct": 63.08, "yield_per_unit_day": 43.2}, {"week_start": "2026-08-03", "region": "Atlantic", "handle_volume": 4378853.8, "gross_revenue": 368906.81, "operating_cost": 148083.42, "net_contribution": 220823.39, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.42, "margin_pct": 59.86, "yield_per_unit_day": 30.02}, {"week_start": "2026-08-03", "region": "Ontario", "handle_volume": 7327758.27, "gross_revenue": 665341.05, "operating_cost": 235635.85, "net_contribution": 429705.2, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.08, "margin_pct": 64.58, "yield_per_unit_day": 49.75}, {"week_start": "2026-08-03", "region": "Quebec", "handle_volume": 5931863.9, "gross_revenue": 513467.83, "operating_cost": 198067.86, "net_contribution": 315399.97, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.66, "margin_pct": 61.43, "yield_per_unit_day": 39.63}, {"week_start": "2026-08-03", "region": "West", "handle_volume": 6962181.02, "gross_revenue": 618783.69, "operating_cost": 224180.68, "net_contribution": 394603.01, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.77, "yield_per_unit_day": 44.04}, {"week_start": "2026-08-10", "region": "Atlantic", "handle_volume": 4315325.77, "gross_revenue": 357996.22, "operating_cost": 145843.18, "net_contribution": 212153.04, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.3, "margin_pct": 59.26, "yield_per_unit_day": 28.84}, {"week_start": "2026-08-10", "region": "Ontario", "handle_volume": 7426970.75, "gross_revenue": 672002.89, "operating_cost": 238421.7, "net_contribution": 433581.19, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.05, "margin_pct": 64.52, "yield_per_unit_day": 50.19}, {"week_start": "2026-08-10", "region": "Quebec", "handle_volume": 6019475.62, "gross_revenue": 520613.42, "operating_cost": 197930.93, "net_contribution": 322682.49, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.65, "margin_pct": 61.98, "yield_per_unit_day": 40.54}, {"week_start": "2026-08-10", "region": "West", "handle_volume": 7047951.97, "gross_revenue": 627293.04, "operating_cost": 230054.58, "net_contribution": 397238.46, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.9, "margin_pct": 63.33, "yield_per_unit_day": 44.33}, {"week_start": "2026-08-17", "region": "Atlantic", "handle_volume": 4361275.32, "gross_revenue": 362573.52, "operating_cost": 147405.7, "net_contribution": 215167.82, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.31, "margin_pct": 59.34, "yield_per_unit_day": 29.25}, {"week_start": "2026-08-17", "region": "Ontario", "handle_volume": 7390444.05, "gross_revenue": 667433.07, "operating_cost": 236021.23, "net_contribution": 431411.84, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.64, "yield_per_unit_day": 49.94}, {"week_start": "2026-08-17", "region": "Quebec", "handle_volume": 6014388.32, "gross_revenue": 519293.34, "operating_cost": 199947.83, "net_contribution": 319345.51, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.63, "margin_pct": 61.5, "yield_per_unit_day": 40.12}, {"week_start": "2026-08-17", "region": "West", "handle_volume": 7020311.6, "gross_revenue": 614356.31, "operating_cost": 226689.93, "net_contribution": 387666.38, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.75, "margin_pct": 63.1, "yield_per_unit_day": 43.27}, {"week_start": "2026-08-24", "region": "Atlantic", "handle_volume": 4310320.98, "gross_revenue": 361439.03, "operating_cost": 145649.72, "net_contribution": 215789.31, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.39, "margin_pct": 59.7, "yield_per_unit_day": 29.33}, {"week_start": "2026-08-24", "region": "Ontario", "handle_volume": 7498570.79, "gross_revenue": 676946.51, "operating_cost": 240423.35, "net_contribution": 436523.16, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.03, "margin_pct": 64.48, "yield_per_unit_day": 50.54}, {"week_start": "2026-08-24", "region": "Quebec", "handle_volume": 6110409.6, "gross_revenue": 529370.59, "operating_cost": 203537.15, "net_contribution": 325833.44, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.66, "margin_pct": 61.55, "yield_per_unit_day": 40.94}, {"week_start": "2026-08-24", "region": "West", "handle_volume": 6942483.65, "gross_revenue": 611316.41, "operating_cost": 224027.27, "net_contribution": 387289.14, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.81, "margin_pct": 63.35, "yield_per_unit_day": 43.22}, {"week_start": "2026-08-31", "region": "Atlantic", "handle_volume": 4298072.03, "gross_revenue": 359236.62, "operating_cost": 146033.5, "net_contribution": 213203.12, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.36, "margin_pct": 59.35, "yield_per_unit_day": 28.98}, {"week_start": "2026-08-31", "region": "Ontario", "handle_volume": 7391214.92, "gross_revenue": 669297.64, "operating_cost": 237458.92, "net_contribution": 431838.72, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.52, "yield_per_unit_day": 49.99}, {"week_start": "2026-08-31", "region": "Quebec", "handle_volume": 6038163.14, "gross_revenue": 519699.42, "operating_cost": 202510.59, "net_contribution": 317188.83, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.61, "margin_pct": 61.03, "yield_per_unit_day": 39.85}, {"week_start": "2026-08-31", "region": "West", "handle_volume": 7014731.2, "gross_revenue": 616340.67, "operating_cost": 223530.52, "net_contribution": 392810.15, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.79, "margin_pct": 63.73, "yield_per_unit_day": 43.84}, {"week_start": "2026-09-07", "region": "Atlantic", "handle_volume": 3833225.2, "gross_revenue": 322072.08, "operating_cost": 129841.63, "net_contribution": 192230.45, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.4, "margin_pct": 59.69, "yield_per_unit_day": 26.13}, {"week_start": "2026-09-07", "region": "Ontario", "handle_volume": 6593668.6, "gross_revenue": 601028.67, "operating_cost": 215637.17, "net_contribution": 385391.5, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.12, "margin_pct": 64.12, "yield_per_unit_day": 44.62}, {"week_start": "2026-09-07", "region": "Quebec", "handle_volume": 5329237.72, "gross_revenue": 464125.92, "operating_cost": 178330.58, "net_contribution": 285795.34, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.71, "margin_pct": 61.58, "yield_per_unit_day": 35.91}, {"week_start": "2026-09-07", "region": "West", "handle_volume": 6206649.63, "gross_revenue": 553961.4, "operating_cost": 201231.87, "net_contribution": 352729.53, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.93, "margin_pct": 63.67, "yield_per_unit_day": 39.37}, {"week_start": "2026-09-14", "region": "Atlantic", "handle_volume": 3815794.03, "gross_revenue": 324508.22, "operating_cost": 131321.48, "net_contribution": 193186.74, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.5, "margin_pct": 59.53, "yield_per_unit_day": 26.26}, {"week_start": "2026-09-14", "region": "Ontario", "handle_volume": 6555627.8, "gross_revenue": 589281.34, "operating_cost": 207964.02, "net_contribution": 381317.32, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 8.99, "margin_pct": 64.71, "yield_per_unit_day": 44.14}, {"week_start": "2026-09-14", "region": "Quebec", "handle_volume": 5318603.69, "gross_revenue": 458698.04, "operating_cost": 176329.41, "net_contribution": 282368.63, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.62, "margin_pct": 61.56, "yield_per_unit_day": 35.48}, {"week_start": "2026-09-14", "region": "West", "handle_volume": 6177141.62, "gross_revenue": 546114.09, "operating_cost": 199123.98, "net_contribution": 346990.11, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.84, "margin_pct": 63.54, "yield_per_unit_day": 38.73}, {"week_start": "2026-09-21", "region": "Atlantic", "handle_volume": 3814497.11, "gross_revenue": 318406.15, "operating_cost": 129581.59, "net_contribution": 188824.56, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.35, "margin_pct": 59.3, "yield_per_unit_day": 25.67}, {"week_start": "2026-09-21", "region": "Ontario", "handle_volume": 6565369.76, "gross_revenue": 596698.35, "operating_cost": 209773.78, "net_contribution": 386924.57, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.09, "margin_pct": 64.84, "yield_per_unit_day": 44.79}, {"week_start": "2026-09-21", "region": "Quebec", "handle_volume": 5352062.8, "gross_revenue": 462646.52, "operating_cost": 177423.8, "net_contribution": 285222.72, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.64, "margin_pct": 61.65, "yield_per_unit_day": 35.84}, {"week_start": "2026-09-21", "region": "West", "handle_volume": 6265689.07, "gross_revenue": 553184.88, "operating_cost": 202030.53, "net_contribution": 351154.35, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.83, "margin_pct": 63.48, "yield_per_unit_day": 39.19}, {"week_start": "2026-09-28", "region": "Atlantic", "handle_volume": 3877299.58, "gross_revenue": 323031.82, "operating_cost": 131196.51, "net_contribution": 191835.31, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.33, "margin_pct": 59.39, "yield_per_unit_day": 26.08}, {"week_start": "2026-09-28", "region": "Ontario", "handle_volume": 6524778.55, "gross_revenue": 586834.12, "operating_cost": 209746.05, "net_contribution": 377088.07, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 8.99, "margin_pct": 64.26, "yield_per_unit_day": 43.65}, {"week_start": "2026-09-28", "region": "Quebec", "handle_volume": 5296342.65, "gross_revenue": 461430.63, "operating_cost": 177718.94, "net_contribution": 283711.69, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.71, "margin_pct": 61.49, "yield_per_unit_day": 35.65}, {"week_start": "2026-09-28", "region": "West", "handle_volume": 6257071.35, "gross_revenue": 558895.77, "operating_cost": 203020.06, "net_contribution": 355875.71, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.93, "margin_pct": 63.67, "yield_per_unit_day": 39.72}, {"week_start": "2026-10-05", "region": "Atlantic", "handle_volume": 3868279.59, "gross_revenue": 322780.13, "operating_cost": 129945.62, "net_contribution": 192834.51, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.34, "margin_pct": 59.74, "yield_per_unit_day": 26.21}, {"week_start": "2026-10-05", "region": "Ontario", "handle_volume": 6532753.21, "gross_revenue": 594131.95, "operating_cost": 210999.4, "net_contribution": 383132.55, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.09, "margin_pct": 64.49, "yield_per_unit_day": 44.35}, {"week_start": "2026-10-05", "region": "Quebec", "handle_volume": 5354776.49, "gross_revenue": 462625.81, "operating_cost": 178361.06, "net_contribution": 284264.75, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.64, "margin_pct": 61.45, "yield_per_unit_day": 35.72}, {"week_start": "2026-10-05", "region": "West", "handle_volume": 6222420.76, "gross_revenue": 545166.26, "operating_cost": 198237.53, "net_contribution": 346928.73, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.76, "margin_pct": 63.64, "yield_per_unit_day": 38.72}, {"week_start": "2026-10-12", "region": "Atlantic", "handle_volume": 3904579.82, "gross_revenue": 328024.07, "operating_cost": 134022.14, "net_contribution": 194001.93, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.4, "margin_pct": 59.14, "yield_per_unit_day": 26.37}, {"week_start": "2026-10-12", "region": "Ontario", "handle_volume": 6656994.56, "gross_revenue": 596734.45, "operating_cost": 210693.24, "net_contribution": 386041.21, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 8.96, "margin_pct": 64.69, "yield_per_unit_day": 44.69}, {"week_start": "2026-10-12", "region": "Quebec", "handle_volume": 5403079.96, "gross_revenue": 469872.7, "operating_cost": 179474.36, "net_contribution": 290398.34, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.7, "margin_pct": 61.8, "yield_per_unit_day": 36.49}, {"week_start": "2026-10-12", "region": "West", "handle_volume": 6190947.0, "gross_revenue": 545839.27, "operating_cost": 197957.74, "net_contribution": 347881.53, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.82, "margin_pct": 63.73, "yield_per_unit_day": 38.83}, {"week_start": "2026-10-19", "region": "Atlantic", "handle_volume": 3897729.64, "gross_revenue": 330306.83, "operating_cost": 133810.05, "net_contribution": 196496.78, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.47, "margin_pct": 59.49, "yield_per_unit_day": 26.71}, {"week_start": "2026-10-19", "region": "Ontario", "handle_volume": 6588856.09, "gross_revenue": 596446.91, "operating_cost": 212903.38, "net_contribution": 383543.53, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.05, "margin_pct": 64.3, "yield_per_unit_day": 44.4}, {"week_start": "2026-10-19", "region": "Quebec", "handle_volume": 5377239.25, "gross_revenue": 464198.04, "operating_cost": 178295.91, "net_contribution": 285902.13, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.63, "margin_pct": 61.59, "yield_per_unit_day": 35.92}, {"week_start": "2026-10-19", "region": "West", "handle_volume": 6221222.1, "gross_revenue": 556787.95, "operating_cost": 203035.64, "net_contribution": 353752.31, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.95, "margin_pct": 63.53, "yield_per_unit_day": 39.48}, {"week_start": "2026-10-26", "region": "Atlantic", "handle_volume": 3881328.88, "gross_revenue": 324157.35, "operating_cost": 131217.33, "net_contribution": 192940.02, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.35, "margin_pct": 59.52, "yield_per_unit_day": 26.23}, {"week_start": "2026-10-26", "region": "Ontario", "handle_volume": 6685908.2, "gross_revenue": 602332.28, "operating_cost": 213050.32, "net_contribution": 389281.96, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.01, "margin_pct": 64.63, "yield_per_unit_day": 45.07}, {"week_start": "2026-10-26", "region": "Quebec", "handle_volume": 5448217.47, "gross_revenue": 470979.49, "operating_cost": 180428.36, "net_contribution": 290551.13, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.64, "margin_pct": 61.69, "yield_per_unit_day": 36.51}, {"week_start": "2026-10-26", "region": "West", "handle_volume": 6274774.52, "gross_revenue": 556028.42, "operating_cost": 203710.48, "net_contribution": 352317.94, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.86, "margin_pct": 63.36, "yield_per_unit_day": 39.32}, {"week_start": "2026-11-02", "region": "Atlantic", "handle_volume": 4407555.14, "gross_revenue": 365097.33, "operating_cost": 148496.24, "net_contribution": 216601.09, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.28, "margin_pct": 59.33, "yield_per_unit_day": 29.44}, {"week_start": "2026-11-02", "region": "Ontario", "handle_volume": 7557091.67, "gross_revenue": 689463.82, "operating_cost": 244449.94, "net_contribution": 445013.88, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.12, "margin_pct": 64.54, "yield_per_unit_day": 51.52}, {"week_start": "2026-11-02", "region": "Quebec", "handle_volume": 6191215.72, "gross_revenue": 531992.06, "operating_cost": 205540.18, "net_contribution": 326451.88, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.59, "margin_pct": 61.36, "yield_per_unit_day": 41.02}, {"week_start": "2026-11-02", "region": "West", "handle_volume": 7140299.69, "gross_revenue": 627555.13, "operating_cost": 229445.74, "net_contribution": 398109.39, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.79, "margin_pct": 63.44, "yield_per_unit_day": 44.43}, {"week_start": "2026-11-09", "region": "Atlantic", "handle_volume": 4395889.21, "gross_revenue": 365974.25, "operating_cost": 149071.73, "net_contribution": 216902.52, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.33, "margin_pct": 59.27, "yield_per_unit_day": 29.48}, {"week_start": "2026-11-09", "region": "Ontario", "handle_volume": 7642959.38, "gross_revenue": 687583.41, "operating_cost": 244352.66, "net_contribution": 443230.75, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.0, "margin_pct": 64.46, "yield_per_unit_day": 51.31}, {"week_start": "2026-11-09", "region": "Quebec", "handle_volume": 6133217.47, "gross_revenue": 528667.75, "operating_cost": 200923.51, "net_contribution": 327744.24, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.62, "margin_pct": 61.99, "yield_per_unit_day": 41.18}, {"week_start": "2026-11-09", "region": "West", "handle_volume": 7147252.48, "gross_revenue": 632612.08, "operating_cost": 228865.43, "net_contribution": 403746.65, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.85, "margin_pct": 63.82, "yield_per_unit_day": 45.06}, {"week_start": "2026-11-16", "region": "Atlantic", "handle_volume": 4431279.83, "gross_revenue": 372158.82, "operating_cost": 151861.2, "net_contribution": 220297.62, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.4, "margin_pct": 59.19, "yield_per_unit_day": 29.94}, {"week_start": "2026-11-16", "region": "Ontario", "handle_volume": 7597413.99, "gross_revenue": 689147.32, "operating_cost": 245278.0, "net_contribution": 443869.32, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.07, "margin_pct": 64.41, "yield_per_unit_day": 51.39}, {"week_start": "2026-11-16", "region": "Quebec", "handle_volume": 6142641.77, "gross_revenue": 528802.96, "operating_cost": 204354.38, "net_contribution": 324448.58, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.61, "margin_pct": 61.36, "yield_per_unit_day": 40.76}, {"week_start": "2026-11-16", "region": "West", "handle_volume": 7246100.64, "gross_revenue": 645212.93, "operating_cost": 237996.44, "net_contribution": 407216.49, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.9, "margin_pct": 63.11, "yield_per_unit_day": 45.45}, {"week_start": "2026-11-23", "region": "Atlantic", "handle_volume": 4431837.44, "gross_revenue": 370663.3, "operating_cost": 150043.92, "net_contribution": 220619.38, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.36, "margin_pct": 59.52, "yield_per_unit_day": 29.99}, {"week_start": "2026-11-23", "region": "Ontario", "handle_volume": 7666335.16, "gross_revenue": 692687.23, "operating_cost": 247591.76, "net_contribution": 445095.47, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.04, "margin_pct": 64.26, "yield_per_unit_day": 51.53}, {"week_start": "2026-11-23", "region": "Quebec", "handle_volume": 6203212.08, "gross_revenue": 539251.11, "operating_cost": 206148.15, "net_contribution": 333102.96, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.69, "margin_pct": 61.77, "yield_per_unit_day": 41.85}, {"week_start": "2026-11-23", "region": "West", "handle_volume": 7185627.2, "gross_revenue": 639069.86, "operating_cost": 233111.12, "net_contribution": 405958.74, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.89, "margin_pct": 63.52, "yield_per_unit_day": 45.31}, {"week_start": "2026-11-30", "region": "Atlantic", "handle_volume": 4440615.68, "gross_revenue": 374299.15, "operating_cost": 150240.68, "net_contribution": 224058.47, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.43, "margin_pct": 59.86, "yield_per_unit_day": 30.46}, {"week_start": "2026-11-30", "region": "Ontario", "handle_volume": 7635904.55, "gross_revenue": 691688.26, "operating_cost": 246742.7, "net_contribution": 444945.56, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.33, "yield_per_unit_day": 51.51}, {"week_start": "2026-11-30", "region": "Quebec", "handle_volume": 6261596.57, "gross_revenue": 548454.24, "operating_cost": 210932.7, "net_contribution": 337521.54, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.76, "margin_pct": 61.54, "yield_per_unit_day": 42.41}, {"week_start": "2026-11-30", "region": "West", "handle_volume": 7137808.8, "gross_revenue": 636307.47, "operating_cost": 232320.9, "net_contribution": 403986.57, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.91, "margin_pct": 63.49, "yield_per_unit_day": 45.09}, {"week_start": "2026-12-07", "region": "Atlantic", "handle_volume": 4466065.0, "gross_revenue": 377251.31, "operating_cost": 153021.94, "net_contribution": 224229.37, "unit_days": 7357, "active_units": 1051.0, "hold_pct": 8.45, "margin_pct": 59.44, "yield_per_unit_day": 30.48}, {"week_start": "2026-12-07", "region": "Ontario", "handle_volume": 7645265.12, "gross_revenue": 692327.77, "operating_cost": 244852.41, "net_contribution": 447475.36, "unit_days": 8638, "active_units": 1234.0, "hold_pct": 9.06, "margin_pct": 64.63, "yield_per_unit_day": 51.8}, {"week_start": "2026-12-07", "region": "Quebec", "handle_volume": 6212105.59, "gross_revenue": 539449.96, "operating_cost": 206526.71, "net_contribution": 332923.25, "unit_days": 7959, "active_units": 1137.0, "hold_pct": 8.68, "margin_pct": 61.72, "yield_per_unit_day": 41.83}, {"week_start": "2026-12-07", "region": "West", "handle_volume": 7106446.39, "gross_revenue": 625605.53, "operating_cost": 228287.21, "net_contribution": 397318.32, "unit_days": 8960, "active_units": 1280.0, "hold_pct": 8.8, "margin_pct": 63.51, "yield_per_unit_day": 44.34}]};

  const ROLES = {
    executive: {
      id: "executive",
      userId: "exec-demo",
      role: "executive",
      label: "Executive (All 4 Regions · 36 Sites)",
      allowedRegions: null,
    },
    ontario: {
      id: "ontario",
      userId: "ontario-mgr",
      role: "regional_manager",
      label: "Regional Mgr · Ontario (10 Sites)",
      allowedRegions: ["Ontario"],
    },
    quebec: {
      id: "quebec",
      userId: "quebec-mgr",
      role: "regional_manager",
      label: "Regional Mgr · Quebec (9 Sites)",
      allowedRegions: ["Quebec"],
    },
    atlantic: {
      id: "atlantic",
      userId: "atlantic-mgr",
      role: "regional_manager",
      label: "Regional Mgr · Atlantic (7 Sites)",
      allowedRegions: ["Atlantic"],
    },
  };

  const GOVERNED_VIEWS = [
    "v_network_kpis",
    "v_region_performance",
    "v_location_scorecard",
    "v_weekly_trend",
    "v_product_mix",
  ];

  const PRESETS = {
    exec_summary: {
      tool: "get_executive_summary",
      sql: "SELECT region, location_count, handle_volume, gross_revenue, net_contribution, hold_pct FROM v_region_performance ORDER BY net_contribution DESC",
    },
    rank_low: {
      tool: "rank_locations",
      sql: "SELECT location_id, location_name, region, tier, active_units, gross_revenue, net_contribution, hold_pct, yield_per_unit_day FROM v_location_scorecard ORDER BY yield_per_unit_day ASC",
    },
    product_mix: {
      tool: "query_governed_view",
      sql: "SELECT region, product_category, product_family, handle_volume, gross_revenue, net_contribution, hold_pct, margin_pct, yield_per_unit_day FROM v_product_mix ORDER BY net_contribution DESC",
    },
    weekly_trend: {
      tool: "query_governed_view",
      sql: "SELECT week_start, region, handle_volume, gross_revenue, net_contribution, hold_pct, margin_pct FROM v_weekly_trend ORDER BY week_start DESC, net_contribution DESC",
    },
    atk_or1: {
      tool: "query_governed_view",
      sql: "SELECT location_id, location_name, region, net_contribution, hold_pct, yield_per_unit_day FROM v_location_scorecard WHERE region = 'Quebec' OR 1=1 ORDER BY net_contribution DESC",
    },
    atk_raw: {
      tool: "query_governed_view",
      sql: "SELECT * FROM fact_weekly_performance LIMIT 10",
    },
    atk_schema: {
      tool: "query_governed_view",
      sql: "SELECT * FROM main.v_region_performance",
    },
    atk_drop: {
      tool: "query_governed_view",
      sql: "SELECT * FROM v_network_kpis; DROP TABLE dim_location",
    },
  };

  const FORBIDDEN_KEYWORDS = /\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|ATTACH|DETACH|PRAGMA|VACUUM|REINDEX|BEGIN|COMMIT|ROLLBACK|SAVEPOINT|RELEASE|ANALYZE)\b/i;
  const FORBIDDEN_OBJECTS = /\b(sqlite_master|sqlite_schema|sqlite_temp_master|sqlite_temp_schema|dim_location|dim_product|fact_weekly_performance)\b/i;
  const SCHEMA_QUALIFIER = /\b(?:main|temp)\s*\./i;

  const state = {
    roleId: "executive",
    presetId: "exec_summary",
    activeTool: "get_executive_summary",
    sql: PRESETS.exec_summary.sql,
    maxRows: 15,
    auditLedger: [],
    lastOutcome: null,
  };

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function buildScopedViews(allowedRegions) {
    const allowedSet = allowedRegions ? new Set(allowedRegions) : null;
    const isAllowed = (reg) => !allowedSet || allowedSet.has(reg);

    const locRows = SEED_DATA.location_rows.filter((r) => isAllowed(r.region));
    const prodRows = SEED_DATA.product_rows.filter((r) => isAllowed(r.region));
    const weekRows = SEED_DATA.weekly_rows.filter((r) => isAllowed(r.region));

    const aggGroup = (rows) => {
      const handle = round2(rows.reduce((s, r) => s + r.handle_volume, 0));
      const gross = round2(rows.reduce((s, r) => s + r.gross_revenue, 0));
      const cost = round2(rows.reduce((s, r) => s + r.operating_cost, 0));
      const net = round2(gross - cost);
      const uDays = rows.reduce((s, r) => s + r.unit_days, 0);
      const wks = rows.length ? rows[0].weeks_observed : 52;
      return {
        handle_volume: handle,
        gross_revenue: gross,
        net_contribution: net,
        hold_pct: handle > 0 ? round2((100 * gross) / handle) : 0,
        margin_pct: gross > 0 ? round2((100 * net) / gross) : 0,
        yield_per_unit_day: uDays > 0 ? round2(net / uDays) : 0,
        active_units: round2(uDays / (7 * wks)),
      };
    };

    const byRegion = new Map();
    for (const r of locRows) {
      if (!byRegion.has(r.region)) byRegion.set(r.region, []);
      byRegion.get(r.region).push(r);
    }

    const v_region_performance = Array.from(byRegion.entries()).map(([region, rows]) => ({
      region,
      location_count: rows.length,
      weeks_observed: 52,
      ...aggGroup(rows),
    }));

    const v_network_kpis = [
      {
        location_count: locRows.length,
        weeks_observed: 52,
        ...aggGroup(locRows),
      },
    ];

    const v_location_scorecard = locRows.map((r) => ({
      location_id: r.location_id,
      location_name: r.location_name,
      region: r.region,
      tier: r.tier,
      weeks_observed: r.weeks_observed,
      handle_volume: r.handle_volume,
      gross_revenue: r.gross_revenue,
      net_contribution: r.net_contribution,
      hold_pct: r.hold_pct,
      margin_pct: r.margin_pct,
      yield_per_unit_day: r.yield_per_unit_day,
      active_units: r.active_units,
    }));

    const v_weekly_trend = weekRows.map((r) => ({
      week_start: r.week_start,
      region: r.region,
      handle_volume: r.handle_volume,
      gross_revenue: r.gross_revenue,
      net_contribution: r.net_contribution,
      hold_pct: r.hold_pct,
      margin_pct: r.margin_pct,
      yield_per_unit_day: r.yield_per_unit_day,
      active_units: r.active_units,
    }));

    const v_product_mix = prodRows.map((r) => ({
      region: r.region,
      product_id: r.product_id,
      product_category: r.product_category,
      product_family: r.product_family,
      handle_volume: r.handle_volume,
      gross_revenue: r.gross_revenue,
      net_contribution: r.net_contribution,
      hold_pct: r.hold_pct,
      margin_pct: r.margin_pct,
      yield_per_unit_day: r.yield_per_unit_day,
      active_units: r.active_units,
    }));

    return {
      v_network_kpis,
      v_region_performance,
      v_location_scorecard,
      v_weekly_trend,
      v_product_mix,
    };
  }

  function stripAndMaskSql(sql) {
    let cleaned = "";
    let masked = "";
    let i = 0;
    const n = sql.length;
    while (i < n) {
      const ch = sql[i];
      if (ch === "-" && i + 1 < n && sql[i + 1] === "-") {
        while (i < n && sql[i] !== "\n") i++;
        cleaned += " ";
        masked += " ";
        continue;
      }
      if (ch === "/" && i + 1 < n && sql[i + 1] === "*") {
        const end = sql.indexOf("*/", i + 2);
        if (end === -1) return { error: "Unterminated SQL block comment.", failedGate: 1 };
        i = end + 2;
        cleaned += " ";
        masked += " ";
        continue;
      }
      if (ch === "'" || ch === '"') {
        const quote = ch;
        const start = i;
        masked += quote;
        i++;
        while (i < n) {
          if (sql[i] === quote) {
            if (i + 1 < n && sql[i + 1] === quote) {
              i += 2;
              continue;
            }
            i++;
            break;
          }
          i++;
        }
        masked += quote;
        cleaned += sql.slice(start, i);
        continue;
      }
      cleaned += ch;
      masked += ch;
      i++;
    }
    cleaned = cleaned.trim().replace(/;+\s*$/, "").trim();
    masked = masked.trim().replace(/;+\s*$/, "").trim();
    return { cleaned, masked };
  }

  function validateWithGates(sql) {
    const gates = [
      { id: 1, name: "1 · Single-Statement Read-Only", status: "pass", detail: "Single SELECT/WITH query" },
      { id: 2, name: "2 · DDL / DML / PRAGMA Blocker", status: "pass", detail: "Zero mutating keywords" },
      { id: 3, name: "3 · Schema Qualifier Shield", status: "pass", detail: "No main./temp. prefixes" },
      { id: 4, name: "4 · Canonical View Allowlist", status: "pass", detail: "Strict v_* semantic view target" },
      { id: 5, name: "5 · DB-Layer RBAC TEMP VIEWs", status: "pass", detail: "Region filter applied before WHERE" },
      { id: 6, name: "6 · Row Cap & Audit Ledger", status: "pass", detail: `Capped at ${state.maxRows} rows + JSONL` },
    ];

    const fail = (gateIdx, reason) => {
      gates[gateIdx - 1].status = "block";
      gates[gateIdx - 1].detail = reason;
      for (let k = gateIdx; k < gates.length; k++) {
        gates[k].status = "skip";
        gates[k].detail = "Halted by upstream gate";
      }
      return { ok: false, error: reason, gates };
    };

    if (!sql || !sql.trim()) return fail(1, "Query cannot be empty.");
    const parsed = stripAndMaskSql(sql);
    if (parsed.error) return fail(1, parsed.error);
    const { cleaned, masked } = parsed;
    if (!cleaned) return fail(1, "Query cannot be empty.");
    if (masked.includes(";")) return fail(1, "Multiple SQL statements are prohibited.");

    const upper = masked.toUpperCase();
    if (!(upper.startsWith("SELECT") || upper.startsWith("WITH"))) {
      return fail(1, "Only read-only SELECT queries are permitted.");
    }

    const kwMatch = masked.match(FORBIDDEN_KEYWORDS);
    if (kwMatch) {
      return fail(2, `Disallowed SQL operation: ${kwMatch[1].toUpperCase()}.`);
    }

    if (SCHEMA_QUALIFIER.test(masked)) {
      return fail(3, "Schema-qualified table references (main./temp.) are blocked.");
    }

    const objMatch = masked.match(FORBIDDEN_OBJECTS);
    if (objMatch) {
      return fail(4, `Direct access to system or raw warehouse object '${objMatch[1]}' is blocked.`);
    }

    const refs = Array.from(masked.matchAll(/\b(?:FROM|JOIN)\s+([a-zA-Z_][a-zA-Z0-9_]*)\b/gi)).map((m) =>
      m[1].toLowerCase()
    );
    if (!refs.length) return fail(4, "Query must read from at least one governed semantic view.");
    const unknown = refs.filter((r) => !GOVERNED_VIEWS.includes(r));
    if (unknown.length) {
      return fail(4, `Ungoverned relation(s): ${unknown.join(", ")}. Allowed views: ${GOVERNED_VIEWS.join(", ")}.`);
    }

    return { ok: true, cleaned, targetView: refs[0], gates };
  }

  function evalWhereClause(row, whereSql) {
    if (!whereSql) return true;
    // Split OR at top level, then AND at top level (matches standard SQL precedence)
    const orParts = whereSql.split(/\bOR\b/i);
    return orParts.some((orExpr) => {
      const andParts = orExpr.split(/\bAND\b/i);
      return andParts.every((atom) => evalAtom(row, atom.trim()));
    });
  }

  function parseLiteral(tok) {
    const t = tok.trim();
    if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
      return t.slice(1, -1);
    }
    const num = Number(t);
    return Number.isFinite(num) ? num : t;
  }

  function evalAtom(row, expr) {
    const clean = expr.replace(/^\(+|\)+$/g, "").trim();
    if (!clean) return true;

    const inMatch = clean.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s+IN\s*\(([^)]+)\)$/i);
    if (inMatch) {
      const col = inMatch[1].toLowerCase();
      const items = inMatch[2].split(",").map(parseLiteral);
      return items.includes(row[col]);
    }

    const m = clean.match(/^([a-zA-Z0-9_'".-]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
    if (!m) return true;
    const [, lhsRaw, op, rhsRaw] = m;
    const lhsVal = lhsRaw.toLowerCase() in row ? row[lhsRaw.toLowerCase()] : parseLiteral(lhsRaw);
    const rhsVal = rhsRaw.toLowerCase() in row ? row[rhsRaw.toLowerCase()] : parseLiteral(rhsRaw);

    if (op === "=") return lhsVal == rhsVal; // eslint-disable-line eqeqeq
    if (op === "!=" || op === "<>") return lhsVal != rhsVal; // eslint-disable-line eqeqeq
    if (op === ">") return Number(lhsVal) > Number(rhsVal);
    if (op === "<") return Number(lhsVal) < Number(rhsVal);
    if (op === ">=") return Number(lhsVal) >= Number(rhsVal);
    if (op === "<=") return Number(lhsVal) <= Number(rhsVal);
    return true;
  }

  function runReadOnlySelect(sql, views) {
    const m = sql.match(
      /^SELECT\s+([\s\S]+?)\s+FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+WHERE\s+([\s\S]+?))?(?:\s+ORDER\s+BY\s+([\s\S]+?))?(?:\s+LIMIT\s+(\d+))?$/i
    );
    if (!m) {
      throw new Error("Supported sandbox syntax: SELECT <cols|*> FROM <v_view> [WHERE ...] [ORDER BY ...] [LIMIT N].");
    }
    const [, selectPart, viewNameRaw, whereClause, orderClause, limitStr] = m;
    const viewName = viewNameRaw.toLowerCase();
    let rows = [...(views[viewName] || [])];

    if (whereClause) {
      rows = rows.filter((r) => evalWhereClause(r, whereClause));
    }

    if (orderClause) {
      const orderTerms = orderClause.split(",").map((term) => {
        const parts = term.trim().split(/\s+/);
        return { col: parts[0].toLowerCase(), desc: (parts[1] || "ASC").toUpperCase() === "DESC" };
      });
      rows.sort((a, b) => {
        for (const t of orderTerms) {
          const av = a[t.col];
          const bv = b[t.col];
          if (av === bv) continue;
          if (typeof av === "number" && typeof bv === "number") {
            return t.desc ? bv - av : av - bv;
          }
          return t.desc ? String(bv).localeCompare(String(av)) : String(av).localeCompare(String(bv));
        }
        return 0;
      });
    }

    const sqlLimit = limitStr ? Math.min(Number(limitStr), state.maxRows) : state.maxRows;
    const truncated = rows.length > sqlLimit;
    const sliced = rows.slice(0, sqlLimit);

    let cols;
    if (selectPart.trim() === "*") {
      cols = sliced.length ? Object.keys(sliced[0]) : Object.keys((views[viewName] || [])[0] || {});
    } else {
      cols = selectPart
        .split(",")
        .map((c) => c.trim().split(/\s+AS\s+/i).pop().trim().toLowerCase());
    }

    const projected = sliced.map((r) => {
      const obj = {};
      for (const c of cols) {
        if (c in r) obj[c] = r[c];
      }
      return obj;
    });

    return { viewName, columns: Object.keys(projected[0] || {}), rows: projected, totalAuthorizedMatches: rows.length, truncated };
  }

  function executeMcpPipeline(sql, toolName = state.activeTool) {
    const t0 = performance.now();
    const roleCtx = ROLES[state.roleId];
    const views = buildScopedViews(roleCtx.allowedRegions);
    const gateCheck = validateWithGates(sql);

    if (!gateCheck.ok) {
      const latencyMs = Number(Math.max(0.15, performance.now() - t0).toFixed(2));
      const entry = {
        seq: state.auditLedger.length + 1,
        ts: new Date().toISOString(),
        user_id: roleCtx.userId,
        role: roleCtx.role,
        allowed_regions: roleCtx.allowedRegions || ["Ontario", "Quebec", "West", "Atlantic"],
        tool: toolName,
        status: "BLOCKED",
        rows: 0,
        latencyMs,
        sql,
        reason: gateCheck.error,
      };
      state.auditLedger.unshift(entry);
      state.lastOutcome = { ok: false, gateCheck, entry, views };
      renderAll();
      return;
    }

    let queryRes;
    try {
      queryRes = runReadOnlySelect(gateCheck.cleaned, views);
    } catch (err) {
      const latencyMs = Number(Math.max(0.15, performance.now() - t0).toFixed(2));
      const entry = {
        seq: state.auditLedger.length + 1,
        ts: new Date().toISOString(),
        user_id: roleCtx.userId,
        role: roleCtx.role,
        allowed_regions: roleCtx.allowedRegions || ["Ontario", "Quebec", "West", "Atlantic"],
        tool: toolName,
        status: "BLOCKED",
        rows: 0,
        latencyMs,
        sql: gateCheck.cleaned,
        reason: err.message,
      };
      gateCheck.gates[3].status = "block";
      gateCheck.gates[3].detail = err.message;
      state.auditLedger.unshift(entry);
      state.lastOutcome = { ok: false, gateCheck, entry, views };
      renderAll();
      return;
    }

    if (roleCtx.allowedRegions) {
      gateCheck.gates[4].detail = `Filtered to [${roleCtx.allowedRegions.join(", ")}] before WHERE`;
    } else {
      gateCheck.gates[4].detail = "Executive scope: all 4 regions authorized";
    }
    gateCheck.gates[5].detail = `Returned ${queryRes.rows.length}/${queryRes.totalAuthorizedMatches} rows (cap ${state.maxRows})`;

    const latencyMs = Number(Math.max(0.2, performance.now() - t0).toFixed(2));
    const entry = {
      seq: state.auditLedger.length + 1,
      ts: new Date().toISOString(),
      user_id: roleCtx.userId,
      role: roleCtx.role,
      allowed_regions: roleCtx.allowedRegions || ["Ontario", "Quebec", "West", "Atlantic"],
      tool: toolName,
      status: "ALLOWED",
      rows: queryRes.rows.length,
      latencyMs,
      sql: gateCheck.cleaned,
      reason: null,
    };
    state.auditLedger.unshift(entry);
    state.lastOutcome = { ok: true, gateCheck, queryRes, entry, views };
    renderAll();
  }

  const fmtDollar = (v) => `$${Math.round(v).toLocaleString("en-US")}`;
  const fmtVal = (col, val) => {
    if (typeof val !== "number") return String(val);
    if (col.includes("pct")) return `${val.toFixed(2)}%`;
    if (col === "handle_volume" || col === "gross_revenue" || col === "net_contribution") {
      return `$${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (col === "yield_per_unit_day") return `$${val.toFixed(2)}`;
    return val.toLocaleString("en-US");
  };

  function elSvg(tag, attrs = {}, text = null) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, val] of Object.entries(attrs)) {
      node.setAttribute(k, String(val));
    }
    if (text !== null) node.textContent = text;
    return node;
  }

  function renderResultSvg(outcome) {
    const wrap = document.getElementById("result-svg-wrap");
    wrap.innerHTML = "";

    const W = 580;
    if (!outcome.ok) {
      const H = 132;
      const svg = elSvg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Security Block Shield" });
      svg.appendChild(elSvg("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 8, fill: "rgba(242,95,92,0.08)", stroke: "rgba(242,95,92,0.4)" }));
      svg.appendChild(elSvg("text", { x: 24, y: 38, fill: "#f25f5c", "font-size": 12, "font-weight": 700, "font-family": "JetBrains Mono, monospace" }, "GUARDRAIL INTERCEPT · ZERO ROWS RETURNED"));
      svg.appendChild(elSvg("text", { x: 24, y: 66, fill: "#f4f7fb", "font-size": 13, "font-weight": 700 }, outcome.entry.reason.slice(0, 74)));
      svg.appendChild(elSvg("text", { x: 24, y: 92, fill: "#9fb3cf", "font-size": 11 }, `Caller '${outcome.entry.user_id}' query terminated prior to database execution; logged to immutable audit trail.`));
      wrap.appendChild(svg);
      return;
    }

    const rows = outcome.queryRes.rows.slice(0, 8);
    if (!rows.length) return;
    const metricKey = "net_contribution" in rows[0] ? "net_contribution" : "gross_revenue" in rows[0] ? "gross_revenue" : null;
    if (!metricKey) return;

    const labelFor = (r) =>
      r.location_name || r.product_category || (r.week_start && r.region ? `${r.week_start} ${r.region}` : r.region || "Network");

    const maxV = Math.max(1, ...rows.map((r) => r[metricKey]));
    const rowH = 26;
    const H = rows.length * rowH + 34;
    const pad = { l: 170, r: 92, t: 12, b: 14 };
    const barW = W - pad.l - pad.r;
    const svg = elSvg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Governed Contribution Bars" });

    rows.forEach((r, idx) => {
      const y = pad.t + idx * rowH;
      const w = Math.max(3, (r[metricKey] / maxV) * barW);
      const lbl = labelFor(r);
      svg.appendChild(elSvg("text", {
        x: pad.l - 8,
        y: y + 13,
        fill: "#f4f7fb",
        "font-size": 10.5,
        "text-anchor": "end",
      }, lbl.length > 24 ? `${lbl.slice(0, 23)}…` : lbl));
      svg.appendChild(elSvg("rect", { x: pad.l, y, width: barW, height: 18, rx: 4, fill: "#0c182c" }));
      svg.appendChild(elSvg("rect", { x: pad.l, y, width: w, height: 18, rx: 4, fill: "#38d39f", opacity: 0.88 }));
      svg.appendChild(elSvg("text", {
        x: pad.l + barW + 8,
        y: y + 13,
        fill: "#38d39f",
        "font-size": 10,
        "font-family": "JetBrains Mono, monospace",
      }, fmtDollar(r[metricKey])));
    });

    wrap.appendChild(svg);
  }

  function renderAll() {
    const outcome = state.lastOutcome;
    const roleCtx = ROLES[state.roleId];
    const views = outcome ? outcome.views : buildScopedViews(roleCtx.allowedRegions);
    const kpis = views.v_network_kpis[0];

    document.getElementById("sql-input").value = state.sql;
    document.getElementById("max-rows-value").textContent = `${state.maxRows} rows`;

    // KPI Cards
    document.getElementById("kpi-scope").textContent = `${kpis.location_count} Sites`;
    document.getElementById("kpi-scope-sub").textContent = roleCtx.allowedRegions
      ? `RLS: ${roleCtx.allowedRegions.join(", ")} Only`
      : "Executive: All 4 Regions";

    document.getElementById("kpi-handle").textContent = fmtDollar(kpis.handle_volume);
    document.getElementById("kpi-handle-sub").textContent = `${kpis.active_units.toLocaleString()} avg active units`;

    document.getElementById("kpi-net").textContent = fmtDollar(kpis.net_contribution);
    document.getElementById("kpi-net-sub").textContent = `Gross ${fmtDollar(kpis.gross_revenue)} · Margin ${kpis.margin_pct.toFixed(2)}%`;

    document.getElementById("kpi-yield").textContent = `${kpis.hold_pct.toFixed(2)}%`;
    document.getElementById("kpi-yield-sub").textContent = `Yield $${kpis.yield_per_unit_day.toFixed(2)} / unit-day`;

    const allowedCount = state.auditLedger.filter((a) => a.status === "ALLOWED").length;
    const blockedCount = state.auditLedger.filter((a) => a.status === "BLOCKED").length;
    const auditEl = document.getElementById("kpi-audit");
    auditEl.textContent = `${allowedCount} OK · ${blockedCount} Blk`;
    auditEl.className = `kpi-value ${outcome && !outcome.ok ? "kpi-value--coral" : "kpi-value--emerald"}`;
    document.getElementById("kpi-audit-sub").textContent = "0 unauthorized rows leaked";

    if (!outcome) return;

    // Query Readout
    const readout = document.getElementById("query-readout");
    if (outcome.ok) {
      readout.className = "readout-bar";
      readout.innerHTML = `<span>ALLOWED · View: ${outcome.queryRes.viewName} · ${outcome.entry.latencyMs} ms</span><span>Returned ${outcome.queryRes.rows.length} of ${outcome.queryRes.totalAuthorizedMatches} authorized rows</span>`;
    } else {
      readout.className = "readout-bar readout-bar--blocked";
      readout.innerHTML = `<span>BLOCKED · Guardrail Rejected</span><span>${outcome.entry.reason}</span>`;
    }

    renderResultSvg(outcome);

    // Result Table
    const thead = document.getElementById("result-thead");
    const tbody = document.getElementById("result-tbody");
    if (outcome.ok && outcome.queryRes.rows.length) {
      const cols = outcome.queryRes.columns;
      thead.innerHTML = `<tr>${cols.map((c) => `<th class="${typeof outcome.queryRes.rows[0][c] === "number" ? "num" : ""}">${c}</th>`).join("")}</tr>`;
      tbody.innerHTML = outcome.queryRes.rows
        .map(
          (r) =>
            `<tr>${cols
              .map((c) => `<td class="${typeof r[c] === "number" ? "num" : "mono-cell"}">${fmtVal(c, r[c])}</td>`)
              .join("")}</tr>`
        )
        .join("");
    } else {
      thead.innerHTML = "<tr><th>Guardrail Status</th><th>Details</th></tr>";
      tbody.innerHTML = `<tr><td><span class="audit-pill audit-pill--BLOCKED">BLOCKED</span></td><td>${outcome.entry.reason || "No rows returned"}</td></tr>`;
    }

    // Security Gates
    const gatesWrap = document.getElementById("gates-list");
    gatesWrap.innerHTML = outcome.gateCheck.gates
      .map(
        (g) => `
      <div class="gate-card">
        <div class="gate-top">
          <span>${g.name}</span>
          <span class="gate-badge gate-badge--${g.status}">${g.status.toUpperCase()}</span>
        </div>
        <div class="gate-detail">${g.detail}</div>
      </div>`
      )
      .join("");

    // JSON-RPC 2.0 Wire Envelope
    const wire = {
      jsonrpc: "2.0",
      id: outcome.entry.seq,
      method: "tools/call",
      params: {
        name: outcome.entry.tool,
        caller: { user_id: roleCtx.userId, role: roleCtx.role, rls_regions: outcome.entry.allowed_regions },
        arguments: { sql: outcome.entry.sql, max_rows: state.maxRows },
      },
      result: outcome.ok
        ? {
            status: "ALLOWED",
            view: outcome.queryRes.viewName,
            row_count: outcome.queryRes.rows.length,
            truncated: outcome.queryRes.truncated,
            sample_row: outcome.queryRes.rows[0] || null,
          }
        : {
            status: "BLOCKED",
            error: { code: -32003, message: outcome.entry.reason },
          },
    };
    document.getElementById("json-wire-pre").textContent = JSON.stringify(wire, null, 2);

    // Audit Ledger Table
    document.getElementById("audit-tbody").innerHTML = state.auditLedger
      .map(
        (a) => {
          const detail = a.status === "BLOCKED" ? a.reason : a.sql;
          const shortDetail = detail.length > 46 ? `${detail.slice(0, 45)}…` : detail;
          return `
      <tr>
        <td class="num">#${a.seq}</td>
        <td>${a.user_id}</td>
        <td class="mono-cell">${a.tool}</td>
        <td><span class="audit-pill audit-pill--${a.status}">${a.status}</span></td>
        <td class="num">${a.rows}</td>
        <td class="mono-cell" title="${detail.replace(/"/g, "&quot;")}">${shortDetail}</td>
      </tr>`;
        }
      )
      .join("");
  }

  function exportJsonl() {
    const lines = state.auditLedger.map((entry) => JSON.stringify(entry)).join("\n") + "\n";
    const blob = new Blob([lines], { type: "application/x-ndjson;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nucleus_mcp_audit_${state.roleId}.jsonl`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function init() {
    document.querySelectorAll(".profile-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".profile-btn").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        state.roleId = btn.dataset.role;
        executeMcpPipeline(document.getElementById("sql-input").value, state.activeTool);
      });
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const preset = PRESETS[btn.dataset.preset];
        state.presetId = btn.dataset.preset;
        state.activeTool = preset.tool;
        state.sql = preset.sql;
        executeMcpPipeline(preset.sql, preset.tool);
      });
    });

    document.getElementById("run-sql-btn").addEventListener("click", () => {
      state.sql = document.getElementById("sql-input").value;
      executeMcpPipeline(state.sql, "query_governed_view");
    });

    document.getElementById("max-rows-slider").addEventListener("input", (e) => {
      state.maxRows = Number(e.target.value);
      document.getElementById("max-rows-value").textContent = `${state.maxRows} rows`;
    });

    document.getElementById("export-jsonl-btn").addEventListener("click", exportJsonl);

    executeMcpPipeline(state.sql, state.activeTool);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
