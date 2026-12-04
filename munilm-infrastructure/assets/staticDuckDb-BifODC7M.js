import{w as M,d as B,A as k,t as H,f as W,a as F}from"./duckdb-wasm-Bh_keo5Q.js";import{F as q,g as x}from"./index-BP5q9thL.js";import"./react-vendor-Dh4q2kwH.js";import"./ui-primitives-hF2fjnrs.js";import"./maplibre-DRStjnN8.js";const j=["gold_plant_metrics","gold_utility_summary","bridge_eia_utility_obligor","bridge_asset_taxstack","dim_utility_territories","dim_iso_ba","dim_plants_eia","bridge_plant_ownership_eia","dim_tx_lines","dim_substations","dim_tx_upgrades_ogf","dim_planned_subs_ogf","dim_corridors","dim_datacenters","dim_ixps","dim_renewable_footprints","dim_ev_stations","dim_fiber_ccbysa","dim_gas_pipelines","dim_lng_coal_shale","dim_transport_row","dim_energy_communities","dim_padus","dim_water_flood_risk","fact_ix_queues","gold_county_queue_taxbase","gold_utility_retail_rates"],P=/\b(COPY|EXPORT|IMPORT|ATTACH|DETACH|INSTALL|LOAD|PRAGMA|CALL|CREATE|DROP|ALTER|INSERT|UPDATE|DELETE|TRUNCATE|MERGE|REPLACE)\b/i,Y=/^\s*(SELECT|WITH|DESCRIBE|SUMMARIZE|SHOW|EXPLAIN)\b/i;let R=null;const y=new Set;function D(t){if(t==null)return null;if(typeof t=="bigint"){const n=Number(t);return Number.isSafeInteger(n)?n:t.toString()}return typeof t=="boolean"||typeof t=="number"||typeof t=="string"?t:t instanceof Date?t.toISOString().slice(0,10):String(t)}function o(t){return`'${String(t).replace(/'/g,"''")}'`}async function K(){return R||(R=(async()=>{const t=new Worker(B,{type:"module"}),n=new k(H.WARNING),a=new W(n,t);await a.instantiate(F);const e=await a.connect();return{db:a,conn:e}})(),R)}async function m(t){const{db:n,conn:a}=await K(),e=x();for(const _ of t){if(y.has(_))continue;const i=`${_}.parquet`,l=`${e}/parquet/${i}`;await n.registerFileURL(i,l,M.HTTP,!1),await a.query(`CREATE OR REPLACE VIEW ${_} AS SELECT * FROM '${i}';`),y.add(_)}return a}async function r(t,n){const a=await t.query(n),e=a.schema.fields.map(i=>i.name),_=[];for(let i=0;i<a.numRows;i++){const l={};for(const S of e)l[S]=D(a.getChild(S)?.get(i));_.push(l)}return _}async function Z(t){const n=await m(["gold_plant_metrics","gold_utility_summary","dim_datacenters","dim_tx_upgrades_ogf","fact_ix_queues"]),a=t.trim(),e=o(`%${a}%`),_=o(a);return await r(n,`
    (SELECT 'Plant' AS kind, plant_id_eia AS id, plant_name AS title,
            COALESCE(state, '') || ' · ' || primary_fuel || ' · ' || CAST(ROUND(nameplate_mw, 0) AS INT) || ' MW (' || status || ')' AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat, 11.5 AS zoom
     FROM gold_plant_metrics
     WHERE plant_name ILIKE ${e} OR entity_name ILIKE ${e} OR plant_id_eia = ${_}
     ORDER BY nameplate_mw DESC LIMIT 8)
    UNION ALL
    (SELECT 'Utility' AS kind, utility_id_eia AS id, utility_name AS title,
            COALESCE(state, '') || ' · ' || ownership_type || COALESCE(' · ' || CAST(customers AS VARCHAR) || ' cust', '') AS subtitle,
            CAST(centroid_lon AS DOUBLE) AS lon, CAST(centroid_lat AS DOUBLE) AS lat, 8.5 AS zoom
     FROM gold_utility_summary
     WHERE utility_name ILIKE ${e} OR utility_id_eia = ${_}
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
    `)}async function tt(t){const n=await m(["fact_ix_queues","gold_county_queue_taxbase"]),a=await r(n,`SELECT queue_uid, iso, region, source, queue_id, project_name, developer, transmission_owner, fuel_category,
            generation_type_raw, capacity_mw, queue_status, is_late_stage, study_phase,
            CAST(queue_date AS VARCHAR) AS queue_date, CAST(proposed_cod AS VARCHAR) AS proposed_cod,
            CAST(withdrawn_date AS VARCHAR) AS withdrawn_date, CAST(actual_cod AS VARCHAR) AS actual_cod,
            state, county_fips, county_name, geo_key, poi_raw, matched_substation_id, matched_substation,
            matched_kv, geocode_precision, est_capex_musd, lon, lat
     FROM fact_ix_queues WHERE queue_uid = ${o(t)} LIMIT 1`);if(!a.length)throw new Error("Queue request not found");const e=a[0];if(e.county_rollup=null,e.geo_key){const _=await r(n,`SELECT county_name, state, active_projects, active_mw, late_stage_projects, late_stage_mw,
              active_est_capex_musd, late_stage_est_capex_musd, operational_projects, withdrawn_projects,
              withdrawal_rate_pct, top_active_fuel, isos
       FROM gold_county_queue_taxbase WHERE geo_key = ${o(e.geo_key)} LIMIT 1`);e.county_rollup=_[0]||null}return e}async function G(t,n){const a=await m(["bridge_asset_taxstack"]),e=await r(a,`
    SELECT geo_type, geo_key
    FROM bridge_asset_taxstack
    WHERE asset_type = ${o(t.toUpperCase())}
      AND (asset_id = ${o(n)} OR SPLIT_PART(asset_id, ':', 1) = ${o(n)})
    ORDER BY geo_type, geo_key
    `),_={"040":"State","050":"County","060":"Township",160:"City / Municipality",170:"Consolidated Metro",280:"Tribal Area",950:"Elementary School ISD",960:"Secondary School ISD",970:"Unified School ISD",C01:"Special District / MUD"};return e.map(i=>({geo_type:String(i.geo_type),label:_[String(i.geo_type)]||String(i.geo_type),geo_key:String(i.geo_key)}))}async function et(t){const n=await m(["gold_utility_summary","gold_plant_metrics","bridge_eia_utility_obligor"]),a=await r(n,`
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
    WHERE utility_id_eia = ${o(t)}
    ORDER BY area_sq_km DESC NULLS LAST
    LIMIT 1
    `);if(!a.length)throw new Error("Utility not found");const e=a[0],_=await r(n,`
    SELECT plant_id_eia, plant_name, primary_fuel, status,
           CAST(ROUND(nameplate_mw, 1) AS DOUBLE) AS nameplate_mw,
           online_year_min, CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
    FROM gold_plant_metrics
    WHERE utility_id_eia = ${o(t)}
    ORDER BY nameplate_mw DESC NULLS LAST
    LIMIT 10
    `);e.top_plants=_;const i=await r(n,`
    SELECT obligor_id, geo_key, sector_code, match_tier,
           CAST(match_score AS DOUBLE) AS match_score,
           bond_beyond_fossil_retire_years
    FROM bridge_eia_utility_obligor
    WHERE utility_id_eia = ${o(t)} AND obligor_id IS NOT NULL
    LIMIT 1
    `);i.length>0&&(e.atlas_muni_bridge=i[0]);try{const l=await m(["gold_utility_retail_rates"]),S=await r(l,`SELECT report_year, primary_state, rate_basis, rate_residential_cents_kwh, rate_commercial_cents_kwh,
              rate_industrial_cents_kwh, rate_blended_cents_kwh, state_rate_industrial, state_rate_commercial,
              state_rate_residential, industrial_state_percentile, industrial_sales_gwh
       FROM gold_utility_retail_rates WHERE utility_id_eia = ${o(t)} LIMIT 1`);e.retail_rates=S[0]||null}catch{e.retail_rates=null}return e}async function at(t,n){const a=await m(["gold_plant_metrics","bridge_plant_ownership_eia","bridge_asset_taxstack"]),e=n?`AND status = ${o(n)}`:"",_=await r(a,`
    SELECT plant_id_eia, plant_name, utility_id_eia, entity_name, state, county, city,
           ba_code, sector, status, primary_fuel, fuel_breakdown_json, generator_count,
           CAST(nameplate_mw AS DOUBLE) AS nameplate_mw,
           CAST(summer_mw AS DOUBLE) AS summer_mw,
           CAST(storage_mwh AS DOUBLE) AS storage_mwh,
           online_year_min, online_year_max, retirement_year_max,
           is_retirement_estimated, source_release,
           CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
    FROM gold_plant_metrics
    WHERE plant_id_eia = ${o(t)} ${e}
    ORDER BY CASE WHEN status = 'Operating' THEN 0 ELSE 1 END, nameplate_mw DESC
    LIMIT 1
    `);if(!_.length)throw new Error("Plant not found");const i=_[0];let l={};try{l=i.fuel_breakdown_json?JSON.parse(i.fuel_breakdown_json):{}}catch{l={}}const S=await r(a,`
    SELECT owner_utility_id_eia, owner_utility_name, owner_state,
           CAST(ROUND(SUM(owned_mw), 1) AS DOUBLE) AS owned_mw,
           CAST(ROUND(AVG(fraction_owned) * 100.0, 1) AS DOUBLE) AS pct_avg
    FROM bridge_plant_ownership_eia
    WHERE plant_id_eia = ${o(t)}
    GROUP BY 1, 2, 3
    ORDER BY owned_mw DESC NULLS LAST
    LIMIT 12
    `),w=await G("POWER_PLANT",`${t}:${i.status}`);return{...i,fuel_breakdown:l,owners:S,taxstack:w}}async function it(t){const n=await m(["gold_plant_metrics","dim_tx_upgrades_ogf"]),a=t&&t!=="ALL"?t.toUpperCase():null,e=a?`AND state = ${o(a)}`:"",_=await r(n,`
    SELECT primary_fuel AS fuel, count(*) AS plants,
           CAST(ROUND(SUM(nameplate_mw)/1000.0, 2) AS DOUBLE) AS gw
    FROM gold_plant_metrics
    WHERE status = 'Operating' ${e}
    GROUP BY 1 ORDER BY gw DESC
    `),i=await r(n,`
    SELECT pipeline_stage AS stage, count(*) AS projects,
           CAST(ROUND(SUM(COALESCE(length_mi, 0)), 0) AS DOUBLE) AS miles
    FROM dim_tx_upgrades_ogf
    GROUP BY 1 ORDER BY projects DESC
    `),l=await r(n,`
    SELECT state, count(*) AS plants,
           CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE) AS gw
    FROM gold_plant_metrics
    WHERE status = 'Operating' AND state IS NOT NULL AND LENGTH(TRIM(state)) = 2
    GROUP BY 1 ORDER BY 1
    `);return{state:a||"ALL",states:l,fuels:_.map(S=>({fuel:String(S.fuel),plants:Number(S.plants),gw:Number(S.gw),color:q[String(S.fuel)]||"#94a3b8"})),planned_stages:i}}async function nt(t){const n=await m(["gold_plant_metrics","gold_utility_summary","dim_water_flood_risk"]),a=t.state&&t.state!=="ALL"?t.state.toUpperCase():null,e=["nameplate_mw > 0"];t.status&&t.status!=="ALL"&&e.push(`status = ${o(t.status)}`),a&&e.push(`state = ${o(a)}`),t.fuel&&t.fuel!=="ALL"&&e.push(`primary_fuel = ${o(t.fuel)}`);const _=e.join(" AND "),i=await r(n,`SELECT count(*) AS c, COALESCE(CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE), 0) AS gw FROM gold_plant_metrics WHERE ${_}`),l=[[0,2,"<2 MW"],[2,5,"2–5"],[5,10,"5–10"],[10,25,"10–25"],[25,50,"25–50"],[50,100,"50–100"],[100,250,"100–250"],[250,500,"250–500"],[500,1e3,"500–1k"],[1e3,99999,"1GW+"]],S=l.map(([s,u],E)=>`WHEN nameplate_mw >= ${s} AND nameplate_mw < ${u} THEN ${E}`).join(" "),w=await r(n,`SELECT CASE ${S} ELSE 0 END AS b, count(*) AS cnt FROM gold_plant_metrics WHERE ${_} GROUP BY b`),O=new Map(w.map(s=>[Number(s.b),Number(s.cnt)])),g=[[0,7,"<7¢"],[7,9,"7–9¢"],[9,11,"9–11¢"],[11,13,"11–13¢"],[13,15,"13–15¢"],[15,18,"15–18¢"],[18,22,"18–22¢"],[22,999,"22¢+"]],A=g.map(([s,u],E)=>`WHEN avg_retail_rate_cents_kwh >= ${s} AND avg_retail_rate_cents_kwh < ${u} THEN ${E}`).join(" "),c=`is_public_power AND avg_retail_rate_cents_kwh IS NOT NULL AND avg_retail_rate_cents_kwh > 0 ${a?`AND state = ${o(a)}`:""}`,d=await r(n,`SELECT CASE ${A} ELSE 0 END AS b, count(*) AS cnt FROM gold_utility_summary WHERE ${c} GROUP BY b`),p=new Map(d.map(s=>[Number(s.b),Number(s.cnt)])),C=[[1890,1970,"<1970"],[1970,1980,"1970s"],[1980,1990,"1980s"],[1990,2e3,"1990s"],[2e3,2010,"2000s"],[2010,2016,"2010–15"],[2016,2021,"2016–20"],[2021,2025,"2021–24"],[2025,2040,"2025+"]],f=C.map(([s,u],E)=>`WHEN online_year_min >= ${s} AND online_year_min < ${u} THEN ${E}`).join(" "),b=await r(n,`SELECT CASE ${f} ELSE -1 END AS b, CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE) AS gw FROM gold_plant_metrics WHERE ${_} AND online_year_min IS NOT NULL GROUP BY b`),U=new Map(b.map(s=>[Number(s.b),Number(s.gw)])),T=[[0,15,"0–15"],[15,30,"15–30"],[30,45,"30–45"],[45,60,"45–60"],[60,75,"60–75"],[75,90,"75–90"],[90,101,"90–100"]],N=T.map(([s,u],E)=>`WHEN primary_score >= ${s} AND primary_score < ${u} THEN ${E}`).join(" "),I=`hazard_kind = 'FEMA_NRI_MULTI_HAZARD' AND primary_score IS NOT NULL ${a?`AND state = ${o(a)}`:""}`,h=await r(n,`SELECT CASE ${N} ELSE 0 END AS b, count(*) AS cnt FROM dim_water_flood_risk WHERE ${I} GROUP BY b`),$=new Map(h.map(s=>[Number(s.b),Number(s.cnt)]));return{state:a||"ALL",matched_plants:Number(i[0]?.c||0),matched_gw:Number(i[0]?.gw||0),capacity_bins:l.map(([s,u,E],L)=>({bin:L,label:E,min_mw:s,max_mw:u,count:O.get(L)||0})),retail_rate_bins:g.map(([s,u,E],L)=>({bin:L,label:E,min_rate:s,max_rate:u,count:p.get(L)||0})),cohort_bins:C.map(([s,u,E],L)=>({bin:L,label:E,min_year:s,max_year:u,gw:U.get(L)||0})),hazard_bins:T.map(([s,u,E],L)=>({bin:L,label:E,min_score:s,max_score:u,count:$.get(L)||0}))}}async function _t(t){const n=t.limit??75,a=t.offset??0,e=t.state&&t.state!=="ALL"?t.state.toUpperCase():null,_=t.q?.trim()||"",i=_?o(`%${_}%`):null;if(t.dataset==="utilities"){const A=await m(["gold_utility_summary","bridge_eia_utility_obligor"]),c=["1=1"];t.publicOnly&&c.push("u.is_public_power = TRUE"),e&&c.push(`u.state = ${o(e)}`),i&&c.push(`(u.utility_name ILIKE ${i} OR u.utility_id_eia = ${o(_)})`);const d=c.join(" AND "),p=await r(A,`SELECT count(*) AS total, COALESCE(SUM(u.customers),0) AS cust, COALESCE(CAST(ROUND(SUM(u.operated_operating_mw)/1000.0,1) AS DOUBLE),0) AS gw FROM gold_utility_summary u WHERE ${d}`),C=await r(A,`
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
      WHERE ${d}
      ORDER BY COALESCE(u.customers, 0) DESC, u.area_sq_km DESC NULLS LAST
      LIMIT ${n} OFFSET ${a}
      `);return{dataset:"utilities",total:Number(p[0]?.total||0),kpis:{total_customers:Number(p[0]?.cust||0),operated_gw:Number(p[0]?.gw||0)},rows:C}}if(t.dataset==="plants"){const A=await m(["gold_plant_metrics"]),c=["1=1"];t.status&&t.status!=="ALL"&&c.push(`status = ${o(t.status)}`),e&&c.push(`state = ${o(e)}`),t.fuel&&t.fuel!=="ALL"&&c.push(`primary_fuel = ${o(t.fuel)}`),t.minMw&&t.minMw>0&&c.push(`nameplate_mw >= ${Number(t.minMw)}`),i&&c.push(`(plant_name ILIKE ${i} OR entity_name ILIKE ${i} OR plant_id_eia = ${o(_)})`);const d=c.join(" AND "),p=await r(A,`SELECT count(*) AS total, COALESCE(CAST(ROUND(SUM(nameplate_mw)/1000.0,2) AS DOUBLE),0) AS gw FROM gold_plant_metrics WHERE ${d}`),C=await r(A,`
      SELECT plant_id_eia, plant_name, state, county, ba_code, entity_name,
             primary_fuel, status, CAST(ROUND(nameplate_mw, 1) AS DOUBLE) AS nameplate_mw,
             CAST(ROUND(COALESCE(storage_mwh, 0), 1) AS DOUBLE) AS storage_mwh,
             online_year_min, retirement_year_max,
             CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM gold_plant_metrics
      WHERE ${d}
      ORDER BY nameplate_mw DESC NULLS LAST
      LIMIT ${n} OFFSET ${a}
      `);return{dataset:"plants",total:Number(p[0]?.total||0),kpis:{total_gw:Number(p[0]?.gw||0)},rows:C}}if(t.dataset==="datacenters"){const A=await m(["dim_datacenters"]),c=["1=1"];e&&c.push(`state = ${o(e)}`),i&&c.push(`(facility_name ILIKE ${i} OR operator ILIKE ${i} OR city ILIKE ${i})`);const d=c.join(" AND "),p=await r(A,`SELECT count(*) AS total, COALESCE(CAST(SUM(building_sqft) AS DOUBLE),0) AS sqft FROM dim_datacenters WHERE ${d}`),C=await r(A,`
      SELECT dc_id, facility_name, operator, city, state, county, geo_key,
             CAST(ROUND(building_sqft, 0) AS DOUBLE) AS building_sqft,
             net_count, ix_count, source,
             CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM dim_datacenters
      WHERE ${d}
      ORDER BY COALESCE(building_sqft, 0) DESC, COALESCE(net_count, 0) DESC
      LIMIT ${n} OFFSET ${a}
      `);return{dataset:"datacenters",total:Number(p[0]?.total||0),kpis:{total_sqft:Number(p[0]?.sqft||0)},rows:C}}const l=await m(["dim_tx_upgrades_ogf"]),S=["1=1"];e&&S.push(`states_abbr ILIKE ${o(`%${e}%`)}`),i&&S.push(`(project_name ILIKE ${i} OR owner ILIKE ${i} OR iso_rto ILIKE ${i})`);const w=S.join(" AND "),O=await r(l,`SELECT count(*) AS total, COALESCE(CAST(ROUND(SUM(length_mi),0) AS DOUBLE),0) AS mi FROM dim_tx_upgrades_ogf WHERE ${w}`),g=await r(l,`
    SELECT project_id, project_name, segment_name, owner, pipeline_stage, is_active,
           project_type, max_kv, ac_dc, capacity_mw, in_service_year,
           states_abbr, iso_rto, CAST(ROUND(length_mi, 1) AS DOUBLE) AS length_mi
    FROM dim_tx_upgrades_ogf
    WHERE ${w}
    ORDER BY COALESCE(capacity_mw, 0) DESC, COALESCE(max_kv, 0) DESC
    LIMIT ${n} OFFSET ${a}
    `);return{dataset:"upgrades",total:Number(O[0]?.total||0),kpis:{total_miles:Number(O[0]?.mi||0)},rows:g}}function V(t){return t.replace(/--[^\r\n]*/g," ").replace(/\/\*[\s\S]*?\*\//g," ").trim()}async function ot(t){const n=t.trim().replace(/;+\s*$/,"").trim(),a=V(n);if(!Y.test(a))throw new Error("Only read-only SELECT, WITH, DESCRIBE, SUMMARIZE, SHOW, or EXPLAIN queries are permitted.");const e=a.match(P);if(e)throw new Error(`Forbidden SQL keyword '${e[1].toUpperCase()}' in read-only DuckDB-Wasm workbench.`);const _=await m(j),i=performance.now(),l=await _.query(n),S=Math.round((performance.now()-i)*10)/10,w=l.schema.fields.map(c=>c.name),O=l.numRows,g=Math.min(500,O),A=[];for(let c=0;c<g;c++)A.push(w.map(d=>D(l.getChild(d)?.get(c))));return{columns:w,rows:A,row_count:g,truncated:O>500,elapsed_ms:S}}export{G as staticAssetTaxStack,nt as staticCrossFilter,ot as staticExecuteSql,_t as staticExplorer,at as staticPlantDetail,tt as staticQueueDetail,Z as staticSearch,it as staticSummary,et as staticUtilityDetail};
