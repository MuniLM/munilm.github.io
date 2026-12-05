import{w as B,d as M,A as k,t as H,f as W,a as F}from"./duckdb-wasm-Bh_keo5Q.js";import{F as x,g as q}from"./index-C5s8Gr36.js";import"./react-vendor-Dh4q2kwH.js";import"./ui-primitives-DaZshX7v.js";import"./maplibre-DRStjnN8.js";const K=["gold_plant_metrics","gold_utility_summary","bridge_eia_utility_obligor","bridge_asset_taxstack","dim_utility_territories","dim_iso_ba","dim_plants_eia","bridge_plant_ownership_eia","dim_tx_lines","dim_substations","dim_tx_upgrades_ogf","dim_planned_subs_ogf","dim_corridors","dim_datacenters","dim_ixps","dim_renewable_footprints","dim_ev_stations","dim_fiber_ccbysa","dim_gas_pipelines","dim_lng_coal_shale","dim_transport_row","dim_energy_communities","dim_padus","dim_water_flood_risk","fact_ix_queues","dim_market_nodes","dim_tx_constraints","gold_county_queue_taxbase","gold_utility_retail_rates"],v=/\b(COPY|EXPORT|IMPORT|ATTACH|DETACH|INSTALL|LOAD|PRAGMA|CALL|CREATE|DROP|ALTER|INSERT|UPDATE|DELETE|TRUNCATE|MERGE|REPLACE)\b/i,j=/^\s*(SELECT|WITH|DESCRIBE|SUMMARIZE|SHOW|EXPLAIN)\b/i;let R=null;const D=new Set;function y(t){if(t==null)return null;if(typeof t=="bigint"){const o=Number(t);return Number.isSafeInteger(o)?o:t.toString()}return typeof t=="boolean"||typeof t=="number"||typeof t=="string"?t:t instanceof Date?t.toISOString().slice(0,10):String(t)}function _(t){return`'${String(t).replace(/'/g,"''")}'`}async function P(){return R||(R=(async()=>{const t=new Worker(M,{type:"module"}),o=new k(H.WARNING),n=new W(o,t);await n.instantiate(F);const e=await n.connect();return{db:n,conn:e}})(),R)}async function m(t){const{db:o,conn:n}=await P(),e=q();for(const s of t){if(D.has(s))continue;const a=`${s}.parquet`,S=`${e}/parquet/${a}`;await o.registerFileURL(a,S,B.HTTP,!1),await n.query(`CREATE OR REPLACE VIEW ${s} AS SELECT * FROM '${a}';`),D.add(s)}return n}async function i(t,o){const n=await t.query(o),e=n.schema.fields.map(a=>a.name),s=[];for(let a=0;a<n.numRows;a++){const S={};for(const E of e)S[E]=y(n.getChild(E)?.get(a));s.push(S)}return s}async function J(t){const o=await m(["gold_plant_metrics","gold_utility_summary","dim_datacenters","dim_tx_upgrades_ogf","fact_ix_queues","dim_market_nodes"]),n=t.trim(),e=_(`%${n}%`),s=_(n);return await i(o,`
    (SELECT 'Plant' AS kind, plant_id_eia AS id, plant_name AS title,
            COALESCE(state, '') || ' · ' || primary_fuel || ' · ' || CAST(ROUND(nameplate_mw, 0) AS INT) || ' MW (' || status || ')' AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat, 11.5 AS zoom
     FROM gold_plant_metrics
     WHERE plant_name ILIKE ${e} OR entity_name ILIKE ${e} OR plant_id_eia = ${s}
     ORDER BY nameplate_mw DESC LIMIT 8)
    UNION ALL
    (SELECT 'Utility' AS kind, utility_id_eia AS id, utility_name AS title,
            COALESCE(state, '') || ' · ' || ownership_type || COALESCE(' · ' || CAST(customers AS VARCHAR) || ' cust', '') AS subtitle,
            CAST(centroid_lon AS DOUBLE) AS lon, CAST(centroid_lat AS DOUBLE) AS lat, 8.5 AS zoom
     FROM gold_utility_summary
     WHERE utility_name ILIKE ${e} OR utility_id_eia = ${s}
     ORDER BY COALESCE(customers, 0) DESC LIMIT 6)
    UNION ALL
    (SELECT 'Data Center' AS kind, dc_id AS id, facility_name AS title,
            COALESCE(city || ', ', '') || COALESCE(state, '') || COALESCE(' · ' || operator, '') AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat, 13.0 AS zoom
     FROM dim_datacenters
     WHERE facility_name ILIKE ${e} OR operator ILIKE ${e} OR city ILIKE ${e}
     ORDER BY COALESCE(building_sqft, 0) DESC LIMIT 6)
    UNION ALL
    (SELECT 'Planned TX' AS kind, project_id AS id, project_name AS title,
            COALESCE(states_abbr, '') || ' · ' || pipeline_stage || COALESCE(' · ' || CAST(CAST(max_kv AS INT) AS VARCHAR) || ' kV', '') AS subtitle,
            CAST(NULL AS DOUBLE) AS lon, CAST(NULL AS DOUBLE) AS lat, 6.5 AS zoom
     FROM dim_tx_upgrades_ogf
     WHERE project_name ILIKE ${e} OR owner ILIKE ${e}
     LIMIT 4)
    UNION ALL
    (SELECT 'IX Queue' AS kind, queue_uid AS id,
            COALESCE(project_name, iso || ' ' || queue_id) AS title,
            iso || ' · ' || COALESCE(state, '') || ' · ' || fuel_category || ' · '
              || CAST(CAST(ROUND(COALESCE(capacity_mw, 0), 0) AS INT) AS VARCHAR) || ' MW (' || queue_status || ')' AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat, 11.0 AS zoom
     FROM fact_ix_queues
     WHERE project_name ILIKE ${e} OR queue_id ILIKE ${e} OR developer ILIKE ${e} OR poi_raw ILIKE ${e}
     ORDER BY CASE queue_status WHEN 'Active' THEN 0 ELSE 1 END, COALESCE(capacity_mw, 0) DESC
     LIMIT 6)
    UNION ALL
    (SELECT 'Price Node' AS kind, node_uid AS id,
            node_name AS title,
            iso || ' · ' || node_tier || ' · $' || CAST(ROUND(lmp_avg_mwh, 2) AS VARCHAR) || '/MWh (cong $'
              || CAST(ROUND(congestion_avg_mwh, 2) AS VARCHAR) || ')' AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat,
            CASE WHEN node_tier IN ('HUB', 'ZONE') THEN 7.0 ELSE 10.5 END AS zoom
     FROM dim_market_nodes
     WHERE lon IS NOT NULL AND (node_name ILIKE ${e} OR location_id ILIKE ${e} OR matched_plant_name ILIKE ${e})
     ORDER BY CASE node_tier WHEN 'HUB' THEN 0 WHEN 'ZONE' THEN 1 ELSE 2 END, ABS(COALESCE(congestion_avg_mwh, 0)) DESC
     LIMIT 5)
    `)}async function tt(t){const o=await m(["fact_ix_queues","gold_county_queue_taxbase"]),n=await i(o,`SELECT queue_uid, iso, region, source, queue_id, project_name, developer, transmission_owner, fuel_category,
            generation_type_raw, capacity_mw, queue_status, is_late_stage, study_phase,
            CAST(queue_date AS VARCHAR) AS queue_date, CAST(proposed_cod AS VARCHAR) AS proposed_cod,
            CAST(withdrawn_date AS VARCHAR) AS withdrawn_date, CAST(actual_cod AS VARCHAR) AS actual_cod,
            state, county_fips, county_name, geo_key, poi_raw, matched_substation_id, matched_substation,
            matched_kv, geocode_precision, est_capex_musd, lon, lat
     FROM fact_ix_queues WHERE queue_uid = ${_(t)} LIMIT 1`);if(!n.length)throw new Error("Queue request not found");const e=n[0];if(e.county_rollup=null,e.geo_key){const s=await i(o,`SELECT county_name, state, active_projects, active_mw, late_stage_projects, late_stage_mw,
              active_est_capex_musd, late_stage_est_capex_musd, operational_projects, withdrawn_projects,
              withdrawal_rate_pct, top_active_fuel, isos
       FROM gold_county_queue_taxbase WHERE geo_key = ${_(e.geo_key)} LIMIT 1`);e.county_rollup=s[0]||null}return e}async function Y(t,o){const n=await m(["bridge_asset_taxstack"]),e=await i(n,`
    SELECT geo_type, geo_key
    FROM bridge_asset_taxstack
    WHERE asset_type = ${_(t.toUpperCase())}
      AND (asset_id = ${_(o)} OR SPLIT_PART(asset_id, ':', 1) = ${_(o)})
    ORDER BY geo_type, geo_key
    `),s={"040":"State","050":"County","060":"Township",160:"City / Municipality",170:"Consolidated Metro",280:"Tribal Area",950:"Elementary School ISD",960:"Secondary School ISD",970:"Unified School ISD",C01:"Special District / MUD"};return e.map(a=>({geo_type:String(a.geo_type),label:s[String(a.geo_type)]||String(a.geo_type),geo_key:String(a.geo_key)}))}async function et(t){const o=await m(["gold_utility_summary","gold_plant_metrics","bridge_eia_utility_obligor"]),n=await i(o,`
    SELECT
      utility_id_eia, utility_name, state, ownership_type, is_public_power,
      control_area, customers, CAST(retail_sales_mwh AS DOUBLE) AS retail_sales_mwh,
      CAST(avg_retail_rate_cents_kwh AS DOUBLE) AS avg_retail_rate_cents_kwh,
      CAST(summer_peak_mw AS DOUBLE) AS summer_peak_mw,
      CAST(area_sq_km AS DOUBLE) AS area_sq_km,
      operated_plant_count,
      CAST(operated_operating_mw AS DOUBLE) AS operated_operating_mw,
      CAST(operated_planned_mw AS DOUBLE) AS operated_planned_mw,
      CAST(schedule4_owned_mw AS DOUBLE) AS schedule4_owned_mw,
      CAST(schedule4_owned_fossil_mw AS DOUBLE) AS schedule4_owned_fossil_mw,
      CAST(fossil_retiring_by_2035_mw AS DOUBLE) AS fossil_retiring_by_2035_mw,
      earliest_fossil_retirement_year,
      colocated_datacenter_count,
      CAST(colocated_datacenter_sqft AS DOUBLE) AS colocated_datacenter_sqft,
      CAST(centroid_lon AS DOUBLE) AS centroid_lon,
      CAST(centroid_lat AS DOUBLE) AS centroid_lat
    FROM gold_utility_summary
    WHERE utility_id_eia = ${_(t)}
    ORDER BY area_sq_km DESC NULLS LAST
    LIMIT 1
    `);if(!n.length)throw new Error("Utility not found");const e=n[0],s=await i(o,`
    SELECT plant_id_eia, plant_name, primary_fuel, status,
           CAST(ROUND(nameplate_mw, 1) AS DOUBLE) AS nameplate_mw,
           online_year_min, CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
    FROM gold_plant_metrics
    WHERE utility_id_eia = ${_(t)}
    ORDER BY nameplate_mw DESC NULLS LAST
    LIMIT 10
    `);e.top_plants=s;const a=await i(o,`
    SELECT obligor_id, geo_key, sector_code, match_tier,
           CAST(match_score AS DOUBLE) AS match_score,
           bond_beyond_fossil_retire_years
    FROM bridge_eia_utility_obligor
    WHERE utility_id_eia = ${_(t)} AND obligor_id IS NOT NULL
    LIMIT 1
    `);a.length>0&&(e.atlas_muni_bridge=a[0]);try{const S=await m(["gold_utility_retail_rates"]),E=await i(S,`SELECT report_year, primary_state, rate_basis, rate_residential_cents_kwh, rate_commercial_cents_kwh,
              rate_industrial_cents_kwh, rate_blended_cents_kwh, state_rate_industrial, state_rate_commercial,
              state_rate_residential, industrial_state_percentile, industrial_sales_gwh
       FROM gold_utility_retail_rates WHERE utility_id_eia = ${_(t)} LIMIT 1`);e.retail_rates=E[0]||null}catch{e.retail_rates=null}return e}async function at(t,o){const n=await m(["gold_plant_metrics","bridge_plant_ownership_eia","bridge_asset_taxstack"]),e=o?`AND status = ${_(o)}`:"",s=await i(n,`
    SELECT plant_id_eia, plant_name, utility_id_eia, entity_name, state, county, city,
           ba_code, sector, status, primary_fuel, fuel_breakdown_json, generator_count,
           CAST(nameplate_mw AS DOUBLE) AS nameplate_mw,
           CAST(summer_mw AS DOUBLE) AS summer_mw,
           CAST(storage_mwh AS DOUBLE) AS storage_mwh,
           online_year_min, online_year_max, retirement_year_max,
           is_retirement_estimated, source_release,
           CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
    FROM gold_plant_metrics
    WHERE plant_id_eia = ${_(t)} ${e}
    ORDER BY CASE WHEN status = 'Operating' THEN 0 ELSE 1 END, nameplate_mw DESC
    LIMIT 1
    `);if(!s.length)throw new Error("Plant not found");const a=s[0];let S={};try{S=a.fuel_breakdown_json?JSON.parse(a.fuel_breakdown_json):{}}catch{S={}}const E=await i(n,`
    SELECT owner_utility_id_eia, owner_utility_name, owner_state,
           CAST(ROUND(SUM(owned_mw), 1) AS DOUBLE) AS owned_mw,
           CAST(ROUND(AVG(fraction_owned) * 100.0, 1) AS DOUBLE) AS pct_avg
    FROM bridge_plant_ownership_eia
    WHERE plant_id_eia = ${_(t)}
    GROUP BY 1, 2, 3
    ORDER BY owned_mw DESC NULLS LAST
    LIMIT 12
    `);let w=[];try{const g=await m(["dim_market_nodes"]);w=await i(g,`
      SELECT node_uid, iso, location_id, node_name,
             CAST(lmp_avg_mwh AS DOUBLE) AS lmp_avg_mwh,
             CAST(congestion_avg_mwh AS DOUBLE) AS congestion_avg_mwh,
             CAST(lmp_p95_mwh AS DOUBLE) AS lmp_p95_mwh,
             CAST(neg_price_pct AS DOUBLE) AS neg_price_pct,
             CAST(iso_hub_spread_mwh AS DOUBLE) AS iso_hub_spread_mwh
      FROM dim_market_nodes
      WHERE plant_id_eia = ${_(t)}
      ORDER BY sample_hours DESC, ABS(COALESCE(congestion_avg_mwh, 0)) DESC
      LIMIT 5
      `)}catch{w=[]}const C=await Y("POWER_PLANT",`${t}:${a.status}`);return{...a,fuel_breakdown:S,owners:E,market_nodes:w,taxstack:C}}async function nt(t){const o=await m(["gold_plant_metrics","dim_tx_upgrades_ogf"]),n=t&&t!=="ALL"?t.toUpperCase():null,e=n?`AND state = ${_(n)}`:"",s=await i(o,`
    SELECT primary_fuel AS fuel, count(*) AS plants,
           CAST(ROUND(SUM(nameplate_mw)/1000.0, 2) AS DOUBLE) AS gw
    FROM gold_plant_metrics
    WHERE status = 'Operating' ${e}
    GROUP BY 1 ORDER BY gw DESC
    `),a=await i(o,`
    SELECT pipeline_stage AS stage, count(*) AS projects,
           CAST(ROUND(SUM(COALESCE(length_mi, 0)), 0) AS DOUBLE) AS miles
    FROM dim_tx_upgrades_ogf
    GROUP BY 1 ORDER BY projects DESC
    `),S=await i(o,`
    SELECT state, count(*) AS plants,
           CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE) AS gw
    FROM gold_plant_metrics
    WHERE status = 'Operating' AND state IS NOT NULL AND LENGTH(TRIM(state)) = 2
    GROUP BY 1 ORDER BY 1
    `);return{state:n||"ALL",states:S,fuels:s.map(E=>({fuel:String(E.fuel),plants:Number(E.plants),gw:Number(E.gw),color:x[String(E.fuel)]||"#94a3b8"})),planned_stages:a}}async function ot(t){const o=await m(["gold_plant_metrics","gold_utility_summary","dim_water_flood_risk"]),n=t.state&&t.state!=="ALL"?t.state.toUpperCase():null,e=["nameplate_mw > 0"];t.status&&t.status!=="ALL"&&e.push(`status = ${_(t.status)}`),n&&e.push(`state = ${_(n)}`),t.fuel&&t.fuel!=="ALL"&&e.push(`primary_fuel = ${_(t.fuel)}`);const s=e.join(" AND "),a=await i(o,`SELECT count(*) AS c, COALESCE(CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE), 0) AS gw FROM gold_plant_metrics WHERE ${s}`),S=[[0,2,"<2 MW"],[2,5,"2–5"],[5,10,"5–10"],[10,25,"10–25"],[25,50,"25–50"],[50,100,"50–100"],[100,250,"100–250"],[250,500,"250–500"],[500,1e3,"500–1k"],[1e3,99999,"1GW+"]],E=S.map(([c,d],L)=>`WHEN nameplate_mw >= ${c} AND nameplate_mw < ${d} THEN ${L}`).join(" "),w=await i(o,`SELECT CASE ${E} ELSE 0 END AS b, count(*) AS cnt FROM gold_plant_metrics WHERE ${s} GROUP BY b`),C=new Map(w.map(c=>[Number(c.b),Number(c.cnt)])),g=[[0,7,"<7¢"],[7,9,"7–9¢"],[9,11,"9–11¢"],[11,13,"11–13¢"],[13,15,"13–15¢"],[15,18,"15–18¢"],[18,22,"18–22¢"],[22,999,"22¢+"]],l=g.map(([c,d],L)=>`WHEN avg_retail_rate_cents_kwh >= ${c} AND avg_retail_rate_cents_kwh < ${d} THEN ${L}`).join(" "),r=`is_public_power AND avg_retail_rate_cents_kwh IS NOT NULL AND avg_retail_rate_cents_kwh > 0 ${n?`AND state = ${_(n)}`:""}`,A=await i(o,`SELECT CASE ${l} ELSE 0 END AS b, count(*) AS cnt FROM gold_utility_summary WHERE ${r} GROUP BY b`),u=new Map(A.map(c=>[Number(c.b),Number(c.cnt)])),p=[[1890,1970,"<1970"],[1970,1980,"1970s"],[1980,1990,"1980s"],[1990,2e3,"1990s"],[2e3,2010,"2000s"],[2010,2016,"2010–15"],[2016,2021,"2016–20"],[2021,2025,"2021–24"],[2025,2040,"2025+"]],N=p.map(([c,d],L)=>`WHEN online_year_min >= ${c} AND online_year_min < ${d} THEN ${L}`).join(" "),U=await i(o,`SELECT CASE ${N} ELSE -1 END AS b, CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE) AS gw FROM gold_plant_metrics WHERE ${s} AND online_year_min IS NOT NULL GROUP BY b`),h=new Map(U.map(c=>[Number(c.b),Number(c.gw)])),T=[[0,15,"0–15"],[15,30,"15–30"],[30,45,"30–45"],[45,60,"45–60"],[60,75,"60–75"],[75,90,"75–90"],[90,101,"90–100"]],f=T.map(([c,d],L)=>`WHEN primary_score >= ${c} AND primary_score < ${d} THEN ${L}`).join(" "),I=`hazard_kind = 'FEMA_NRI_MULTI_HAZARD' AND primary_score IS NOT NULL ${n?`AND state = ${_(n)}`:""}`,b=await i(o,`SELECT CASE ${f} ELSE 0 END AS b, count(*) AS cnt FROM dim_water_flood_risk WHERE ${I} GROUP BY b`),$=new Map(b.map(c=>[Number(c.b),Number(c.cnt)]));return{state:n||"ALL",matched_plants:Number(a[0]?.c||0),matched_gw:Number(a[0]?.gw||0),capacity_bins:S.map(([c,d,L],O)=>({bin:O,label:L,min_mw:c,max_mw:d,count:C.get(O)||0})),retail_rate_bins:g.map(([c,d,L],O)=>({bin:O,label:L,min_rate:c,max_rate:d,count:u.get(O)||0})),cohort_bins:p.map(([c,d,L],O)=>({bin:O,label:L,min_year:c,max_year:d,gw:h.get(O)||0})),hazard_bins:T.map(([c,d,L],O)=>({bin:O,label:L,min_score:c,max_score:d,count:$.get(O)||0}))}}async function _t(t){const o=t.limit??75,n=t.offset??0,e=t.state&&t.state!=="ALL"?t.state.toUpperCase():null,s=t.q?.trim()||"",a=s?_(`%${s}%`):null;if(t.dataset==="utilities"){const l=await m(["gold_utility_summary","bridge_eia_utility_obligor"]),r=["1=1"];t.publicOnly&&r.push("u.is_public_power = TRUE"),e&&r.push(`u.state = ${_(e)}`),a&&r.push(`(u.utility_name ILIKE ${a} OR u.utility_id_eia = ${_(s)})`);const A=r.join(" AND "),u=await i(l,`SELECT count(*) AS total, COALESCE(SUM(u.customers),0) AS cust, COALESCE(CAST(ROUND(SUM(u.operated_operating_mw)/1000.0,1) AS DOUBLE),0) AS gw FROM gold_utility_summary u WHERE ${A}`),p=await i(l,`
      SELECT
        u.utility_id_eia, u.utility_name, u.state, u.ownership_type, u.is_public_power,
        u.customers, CAST(ROUND(u.avg_retail_rate_cents_kwh, 2) AS DOUBLE) AS avg_rate_cents,
        CAST(ROUND(u.operated_operating_mw, 1) AS DOUBLE) AS operated_mw,
        CAST(ROUND(u.schedule4_owned_mw, 1) AS DOUBLE) AS owned_mw,
        u.colocated_datacenter_count AS dc_count,
        b.obligor_id, b.geo_key, b.match_tier,
        CAST(u.centroid_lon AS DOUBLE) AS lon, CAST(u.centroid_lat AS DOUBLE) AS lat
      FROM gold_utility_summary u
      LEFT JOIN bridge_eia_utility_obligor b
        ON u.utility_id_eia = b.utility_id_eia AND b.obligor_id IS NOT NULL
      WHERE ${A}
      ORDER BY COALESCE(u.customers, 0) DESC, u.area_sq_km DESC NULLS LAST
      LIMIT ${o} OFFSET ${n}
      `);return{dataset:"utilities",total:Number(u[0]?.total||0),kpis:{total_customers:Number(u[0]?.cust||0),operated_gw:Number(u[0]?.gw||0)},rows:p}}if(t.dataset==="plants"){const l=await m(["gold_plant_metrics"]),r=["1=1"];t.status&&t.status!=="ALL"&&r.push(`status = ${_(t.status)}`),e&&r.push(`state = ${_(e)}`),t.fuel&&t.fuel!=="ALL"&&r.push(`primary_fuel = ${_(t.fuel)}`),t.minMw&&t.minMw>0&&r.push(`nameplate_mw >= ${Number(t.minMw)}`),a&&r.push(`(plant_name ILIKE ${a} OR entity_name ILIKE ${a} OR plant_id_eia = ${_(s)})`);const A=r.join(" AND "),u=await i(l,`SELECT count(*) AS total, COALESCE(CAST(ROUND(SUM(nameplate_mw)/1000.0,2) AS DOUBLE),0) AS gw FROM gold_plant_metrics WHERE ${A}`),p=await i(l,`
      SELECT plant_id_eia, plant_name, state, county, ba_code, entity_name,
             primary_fuel, status, CAST(ROUND(nameplate_mw, 1) AS DOUBLE) AS nameplate_mw,
             CAST(ROUND(COALESCE(storage_mwh, 0), 1) AS DOUBLE) AS storage_mwh,
             online_year_min, retirement_year_max,
             CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM gold_plant_metrics
      WHERE ${A}
      ORDER BY nameplate_mw DESC NULLS LAST
      LIMIT ${o} OFFSET ${n}
      `);return{dataset:"plants",total:Number(u[0]?.total||0),kpis:{total_gw:Number(u[0]?.gw||0)},rows:p}}if(t.dataset==="datacenters"){const l=await m(["dim_datacenters"]),r=["1=1"];e&&r.push(`state = ${_(e)}`),a&&r.push(`(facility_name ILIKE ${a} OR operator ILIKE ${a} OR city ILIKE ${a})`);const A=r.join(" AND "),u=await i(l,`SELECT count(*) AS total, COALESCE(CAST(SUM(building_sqft) AS DOUBLE),0) AS sqft FROM dim_datacenters WHERE ${A}`),p=await i(l,`
      SELECT dc_id, facility_name, operator, city, state, county, geo_key,
             CAST(ROUND(building_sqft, 0) AS DOUBLE) AS building_sqft,
             net_count, ix_count, source,
             CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM dim_datacenters
      WHERE ${A}
      ORDER BY COALESCE(building_sqft, 0) DESC, COALESCE(net_count, 0) DESC
      LIMIT ${o} OFFSET ${n}
      `);return{dataset:"datacenters",total:Number(u[0]?.total||0),kpis:{total_sqft:Number(u[0]?.sqft||0)},rows:p}}if(t.dataset==="market_nodes"){const l=await m(["dim_market_nodes"]),r=["1=1"];e&&r.push(`state = ${_(e)}`),a&&r.push(`(node_name ILIKE ${a} OR location_id ILIKE ${a} OR iso ILIKE ${a} OR matched_plant_name ILIKE ${a})`);const A=r.join(" AND "),u=await i(l,`SELECT count(*) AS total, COALESCE(CAST(ROUND(MEDIAN(lmp_avg_mwh), 2) AS DOUBLE), 0) AS med FROM dim_market_nodes WHERE ${A}`),p=await i(l,`
      SELECT node_uid, iso, location_id, node_name, node_tier, state, county_name, geo_key,
             CAST(lmp_avg_mwh AS DOUBLE) AS lmp_avg_mwh,
             CAST(congestion_avg_mwh AS DOUBLE) AS congestion_avg_mwh,
             CAST(lmp_p95_mwh AS DOUBLE) AS lmp_p95_mwh,
             CAST(neg_price_pct AS DOUBLE) AS neg_price_pct,
             CAST(iso_hub_spread_mwh AS DOUBLE) AS iso_hub_spread_mwh,
             geocode_precision, CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM dim_market_nodes
      WHERE ${A}
      ORDER BY CASE node_tier WHEN 'HUB' THEN 0 WHEN 'ZONE' THEN 1 WHEN 'INTERFACE' THEN 2 ELSE 3 END,
               ABS(COALESCE(congestion_avg_mwh, 0)) DESC
      LIMIT ${o} OFFSET ${n}
      `);return{dataset:"market_nodes",total:Number(u[0]?.total||0),kpis:{median_lmp_mwh:Number(u[0]?.med||0)},rows:p}}if(t.dataset==="constraints"){const l=await m(["dim_tx_constraints"]),r=["1=1"];e&&r.push(`state = ${_(e)}`),a&&r.push(`(constraint_name ILIKE ${a} OR monitored_facility ILIKE ${a} OR from_station ILIKE ${a} OR to_station ILIKE ${a} OR iso ILIKE ${a})`);const A=r.join(" AND "),u=await i(l,`SELECT count(*) AS total, COALESCE(CAST(ROUND(MAX(shadow_price_max_mwh), 2) AS DOUBLE), 0) AS mx FROM dim_tx_constraints WHERE ${A}`),p=await i(l,`
      SELECT constraint_uid, iso, constraint_name, monitored_facility, top_contingency,
             from_station, to_station, CAST(voltage_kv AS DOUBLE) AS voltage_kv, state, binding_hours,
             CAST(shadow_price_avg_mwh AS DOUBLE) AS shadow_price_avg_mwh,
             CAST(shadow_price_max_mwh AS DOUBLE) AS shadow_price_max_mwh,
             CAST(congestion_rent_index AS DOUBLE) AS congestion_rent_index,
             geocode_precision, CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM dim_tx_constraints
      WHERE ${A}
      ORDER BY congestion_rent_index DESC NULLS LAST
      LIMIT ${o} OFFSET ${n}
      `);return{dataset:"constraints",total:Number(u[0]?.total||0),kpis:{max_shadow_price_mwh:Number(u[0]?.mx||0)},rows:p}}const S=await m(["dim_tx_upgrades_ogf"]),E=["1=1"];e&&E.push(`states_abbr ILIKE ${_(`%${e}%`)}`),a&&E.push(`(project_name ILIKE ${a} OR owner ILIKE ${a} OR iso_rto ILIKE ${a})`);const w=E.join(" AND "),C=await i(S,`SELECT count(*) AS total, COALESCE(CAST(ROUND(SUM(length_mi),0) AS DOUBLE),0) AS mi FROM dim_tx_upgrades_ogf WHERE ${w}`),g=await i(S,`
    SELECT project_id, project_name, segment_name, owner, pipeline_stage, is_active,
           project_type, max_kv, ac_dc, capacity_mw, in_service_year,
           states_abbr, iso_rto, CAST(ROUND(length_mi, 1) AS DOUBLE) AS length_mi
    FROM dim_tx_upgrades_ogf
    WHERE ${w}
    ORDER BY COALESCE(capacity_mw, 0) DESC, COALESCE(max_kv, 0) DESC
    LIMIT ${o} OFFSET ${n}
    `);return{dataset:"upgrades",total:Number(C[0]?.total||0),kpis:{total_miles:Number(C[0]?.mi||0)},rows:g}}function V(t){return t.replace(/--[^\r\n]*/g," ").replace(/\/\*[\s\S]*?\*\//g," ").trim()}async function it(t){const o=t.trim().replace(/;+\s*$/,"").trim(),n=V(o);if(!j.test(n))throw new Error("Only read-only SELECT, WITH, DESCRIBE, SUMMARIZE, SHOW, or EXPLAIN queries are permitted.");const e=n.match(v);if(e)throw new Error(`Forbidden SQL keyword '${e[1].toUpperCase()}' in read-only DuckDB-Wasm workbench.`);const s=await m(K),a=performance.now(),S=await s.query(o),E=Math.round((performance.now()-a)*10)/10,w=S.schema.fields.map(r=>r.name),C=S.numRows,g=Math.min(500,C),l=[];for(let r=0;r<g;r++)l.push(w.map(A=>y(S.getChild(A)?.get(r))));return{columns:w,rows:l,row_count:g,truncated:C>500,elapsed_ms:E}}async function st(t){const o=await m(["dim_market_nodes"]),n=await i(o,`SELECT * FROM dim_market_nodes WHERE node_uid = ${_(t)} LIMIT 1`);if(!n.length)throw new Error("Market pricing node not found");return n[0]}async function rt(t){const o=await m(["dim_tx_constraints"]),n=await i(o,`SELECT * FROM dim_tx_constraints WHERE constraint_uid = ${_(t)} LIMIT 1`);if(!n.length)throw new Error("Transmission constraint not found");return n[0]}export{Y as staticAssetTaxStack,rt as staticConstraintDetail,ot as staticCrossFilter,it as staticExecuteSql,_t as staticExplorer,st as staticMarketNodeDetail,at as staticPlantDetail,tt as staticQueueDetail,J as staticSearch,nt as staticSummary,et as staticUtilityDetail};
