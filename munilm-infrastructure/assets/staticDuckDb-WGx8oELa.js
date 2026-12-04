import{w as B,d as M,A as k,t as W,f as H,a as F}from"./duckdb-wasm-Bh_keo5Q.js";import{F as x,g as P}from"./index-D4xadvrS.js";import"./react-vendor-Dh4q2kwH.js";import"./ui-primitives-D7-cIMvU.js";import"./maplibre-DRStjnN8.js";const q=["gold_plant_metrics","gold_utility_summary","bridge_eia_utility_obligor","bridge_asset_taxstack","dim_utility_territories","dim_iso_ba","dim_plants_eia","bridge_plant_ownership_eia","dim_tx_lines","dim_substations","dim_tx_upgrades_ogf","dim_planned_subs_ogf","dim_corridors","dim_datacenters","dim_ixps","dim_renewable_footprints","dim_ev_stations","dim_fiber_ccbysa","dim_gas_pipelines","dim_lng_coal_shale","dim_transport_row","dim_energy_communities","dim_padus","dim_water_flood_risk"],Y=/\b(COPY|EXPORT|IMPORT|ATTACH|DETACH|INSTALL|LOAD|PRAGMA|CALL|CREATE|DROP|ALTER|INSERT|UPDATE|DELETE|TRUNCATE|MERGE|REPLACE)\b/i,j=/^\s*(SELECT|WITH|DESCRIBE|SUMMARIZE|SHOW|EXPLAIN)\b/i;let R=null;const D=new Set;function y(t){if(t==null)return null;if(typeof t=="bigint"){const i=Number(t);return Number.isSafeInteger(i)?i:t.toString()}return typeof t=="boolean"||typeof t=="number"||typeof t=="string"?t:t instanceof Date?t.toISOString().slice(0,10):String(t)}function s(t){return`'${String(t).replace(/'/g,"''")}'`}async function K(){return R||(R=(async()=>{const t=new Worker(M,{type:"module"}),i=new k(W.WARNING),a=new H(i,t);await a.instantiate(F);const n=await a.connect();return{db:a,conn:n}})(),R)}async function L(t){const{db:i,conn:a}=await K(),n=P();for(const o of t){if(D.has(o))continue;const e=`${o}.parquet`,l=`${n}/parquet/${e}`;await i.registerFileURL(e,l,B.HTTP,!1),await a.query(`CREATE OR REPLACE VIEW ${o} AS SELECT * FROM '${e}';`),D.add(o)}return a}async function c(t,i){const a=await t.query(i),n=a.schema.fields.map(e=>e.name),o=[];for(let e=0;e<a.numRows;e++){const l={};for(const S of n)l[S]=y(a.getChild(S)?.get(e));o.push(l)}return o}async function Z(t){const i=await L(["gold_plant_metrics","gold_utility_summary","dim_datacenters","dim_tx_upgrades_ogf"]),a=t.trim(),n=s(`%${a}%`),o=s(a);return await c(i,`
    (SELECT 'Plant' AS kind, plant_id_eia AS id, plant_name AS title,
            COALESCE(state, '') || ' · ' || primary_fuel || ' · ' || CAST(ROUND(nameplate_mw, 0) AS INT) || ' MW (' || status || ')' AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat, 11.5 AS zoom
     FROM gold_plant_metrics
     WHERE plant_name ILIKE ${n} OR entity_name ILIKE ${n} OR plant_id_eia = ${o}
     ORDER BY nameplate_mw DESC LIMIT 8)
    UNION ALL
    (SELECT 'Utility' AS kind, utility_id_eia AS id, utility_name AS title,
            COALESCE(state, '') || ' · ' || ownership_type || COALESCE(' · ' || CAST(customers AS VARCHAR) || ' cust', '') AS subtitle,
            CAST(centroid_lon AS DOUBLE) AS lon, CAST(centroid_lat AS DOUBLE) AS lat, 8.5 AS zoom
     FROM gold_utility_summary
     WHERE utility_name ILIKE ${n} OR utility_id_eia = ${o}
     ORDER BY COALESCE(customers, 0) DESC LIMIT 6)
    UNION ALL
    (SELECT 'Data Center' AS kind, dc_id AS id, facility_name AS title,
            COALESCE(city || ', ', '') || COALESCE(state, '') || COALESCE(' · ' || operator, '') AS subtitle,
            CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat, 13.0 AS zoom
     FROM dim_datacenters
     WHERE facility_name ILIKE ${n} OR operator ILIKE ${n} OR city ILIKE ${n}
     ORDER BY COALESCE(building_sqft, 0) DESC LIMIT 6)
    UNION ALL
    (SELECT 'Planned TX' AS kind, project_id AS id, project_name AS title,
            COALESCE(states_abbr, '') || ' · ' || pipeline_stage || COALESCE(' · ' || CAST(CAST(max_kv AS INT) AS VARCHAR) || ' kV', '') AS subtitle,
            CAST(NULL AS DOUBLE) AS lon, CAST(NULL AS DOUBLE) AS lat, 6.5 AS zoom
     FROM dim_tx_upgrades_ogf
     WHERE project_name ILIKE ${n} OR owner ILIKE ${n}
     LIMIT 4)
    `)}async function G(t,i){const a=await L(["bridge_asset_taxstack"]),n=await c(a,`
    SELECT geo_type, geo_key
    FROM bridge_asset_taxstack
    WHERE asset_type = ${s(t.toUpperCase())}
      AND (asset_id = ${s(i)} OR SPLIT_PART(asset_id, ':', 1) = ${s(i)})
    ORDER BY geo_type, geo_key
    `),o={"040":"State","050":"County","060":"Township",160:"City / Municipality",170:"Consolidated Metro",280:"Tribal Area",950:"Elementary School ISD",960:"Secondary School ISD",970:"Unified School ISD",C01:"Special District / MUD"};return n.map(e=>({geo_type:String(e.geo_type),label:o[String(e.geo_type)]||String(e.geo_type),geo_key:String(e.geo_key)}))}async function tt(t){const i=await L(["gold_utility_summary","gold_plant_metrics","bridge_eia_utility_obligor"]),a=await c(i,`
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
    WHERE utility_id_eia = ${s(t)}
    ORDER BY area_sq_km DESC NULLS LAST
    LIMIT 1
    `);if(!a.length)throw new Error("Utility not found");const n=a[0],o=await c(i,`
    SELECT plant_id_eia, plant_name, primary_fuel, status,
           CAST(ROUND(nameplate_mw, 1) AS DOUBLE) AS nameplate_mw,
           online_year_min, CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
    FROM gold_plant_metrics
    WHERE utility_id_eia = ${s(t)}
    ORDER BY nameplate_mw DESC NULLS LAST
    LIMIT 10
    `);n.top_plants=o;const e=await c(i,`
    SELECT obligor_id, geo_key, sector_code, match_tier,
           CAST(match_score AS DOUBLE) AS match_score,
           bond_beyond_fossil_retire_years
    FROM bridge_eia_utility_obligor
    WHERE utility_id_eia = ${s(t)} AND obligor_id IS NOT NULL
    LIMIT 1
    `);return e.length>0&&(n.atlas_muni_bridge=e[0]),n}async function et(t,i){const a=await L(["gold_plant_metrics","bridge_plant_ownership_eia","bridge_asset_taxstack"]),n=i?`AND status = ${s(i)}`:"",o=await c(a,`
    SELECT plant_id_eia, plant_name, utility_id_eia, entity_name, state, county, city,
           ba_code, sector, status, primary_fuel, fuel_breakdown_json, generator_count,
           CAST(nameplate_mw AS DOUBLE) AS nameplate_mw,
           CAST(summer_mw AS DOUBLE) AS summer_mw,
           CAST(storage_mwh AS DOUBLE) AS storage_mwh,
           online_year_min, online_year_max, retirement_year_max,
           is_retirement_estimated, source_release,
           CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
    FROM gold_plant_metrics
    WHERE plant_id_eia = ${s(t)} ${n}
    ORDER BY CASE WHEN status = 'Operating' THEN 0 ELSE 1 END, nameplate_mw DESC
    LIMIT 1
    `);if(!o.length)throw new Error("Plant not found");const e=o[0];let l={};try{l=e.fuel_breakdown_json?JSON.parse(e.fuel_breakdown_json):{}}catch{l={}}const S=await c(a,`
    SELECT owner_utility_id_eia, owner_utility_name, owner_state,
           CAST(ROUND(SUM(owned_mw), 1) AS DOUBLE) AS owned_mw,
           CAST(ROUND(AVG(fraction_owned) * 100.0, 1) AS DOUBLE) AS pct_avg
    FROM bridge_plant_ownership_eia
    WHERE plant_id_eia = ${s(t)}
    GROUP BY 1, 2, 3
    ORDER BY owned_mw DESC NULLS LAST
    LIMIT 12
    `),w=await G("POWER_PLANT",`${t}:${e.status}`);return{...e,fuel_breakdown:l,owners:S,taxstack:w}}async function at(t){const i=await L(["gold_plant_metrics","dim_tx_upgrades_ogf"]),a=t&&t!=="ALL"?t.toUpperCase():null,n=a?`AND state = ${s(a)}`:"",o=await c(i,`
    SELECT primary_fuel AS fuel, count(*) AS plants,
           CAST(ROUND(SUM(nameplate_mw)/1000.0, 2) AS DOUBLE) AS gw
    FROM gold_plant_metrics
    WHERE status = 'Operating' ${n}
    GROUP BY 1 ORDER BY gw DESC
    `),e=await c(i,`
    SELECT pipeline_stage AS stage, count(*) AS projects,
           CAST(ROUND(SUM(COALESCE(length_mi, 0)), 0) AS DOUBLE) AS miles
    FROM dim_tx_upgrades_ogf
    GROUP BY 1 ORDER BY projects DESC
    `),l=await c(i,`
    SELECT state, count(*) AS plants,
           CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE) AS gw
    FROM gold_plant_metrics
    WHERE status = 'Operating' AND state IS NOT NULL AND LENGTH(TRIM(state)) = 2
    GROUP BY 1 ORDER BY 1
    `);return{state:a||"ALL",states:l,fuels:o.map(S=>({fuel:String(S.fuel),plants:Number(S.plants),gw:Number(S.gw),color:x[String(S.fuel)]||"#94a3b8"})),planned_stages:e}}async function nt(t){const i=await L(["gold_plant_metrics","gold_utility_summary","dim_water_flood_risk"]),a=t.state&&t.state!=="ALL"?t.state.toUpperCase():null,n=["nameplate_mw > 0"];t.status&&t.status!=="ALL"&&n.push(`status = ${s(t.status)}`),a&&n.push(`state = ${s(a)}`),t.fuel&&t.fuel!=="ALL"&&n.push(`primary_fuel = ${s(t.fuel)}`);const o=n.join(" AND "),e=await c(i,`SELECT count(*) AS c, COALESCE(CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE), 0) AS gw FROM gold_plant_metrics WHERE ${o}`),l=[[0,2,"<2 MW"],[2,5,"2–5"],[5,10,"5–10"],[10,25,"10–25"],[25,50,"25–50"],[50,100,"50–100"],[100,250,"100–250"],[250,500,"250–500"],[500,1e3,"500–1k"],[1e3,99999,"1GW+"]],S=l.map(([_,E],A)=>`WHEN nameplate_mw >= ${_} AND nameplate_mw < ${E} THEN ${A}`).join(" "),w=await c(i,`SELECT CASE ${S} ELSE 0 END AS b, count(*) AS cnt FROM gold_plant_metrics WHERE ${o} GROUP BY b`),C=new Map(w.map(_=>[Number(_.b),Number(_.cnt)])),g=[[0,7,"<7¢"],[7,9,"7–9¢"],[9,11,"9–11¢"],[11,13,"11–13¢"],[13,15,"13–15¢"],[15,18,"15–18¢"],[18,22,"18–22¢"],[22,999,"22¢+"]],m=g.map(([_,E],A)=>`WHEN avg_retail_rate_cents_kwh >= ${_} AND avg_retail_rate_cents_kwh < ${E} THEN ${A}`).join(" "),r=`is_public_power AND avg_retail_rate_cents_kwh IS NOT NULL AND avg_retail_rate_cents_kwh > 0 ${a?`AND state = ${s(a)}`:""}`,u=await c(i,`SELECT CASE ${m} ELSE 0 END AS b, count(*) AS cnt FROM gold_utility_summary WHERE ${r} GROUP BY b`),d=new Map(u.map(_=>[Number(_.b),Number(_.cnt)])),O=[[1890,1970,"<1970"],[1970,1980,"1970s"],[1980,1990,"1980s"],[1990,2e3,"1990s"],[2e3,2010,"2000s"],[2010,2016,"2010–15"],[2016,2021,"2016–20"],[2021,2025,"2021–24"],[2025,2040,"2025+"]],U=O.map(([_,E],A)=>`WHEN online_year_min >= ${_} AND online_year_min < ${E} THEN ${A}`).join(" "),f=await c(i,`SELECT CASE ${U} ELSE -1 END AS b, CAST(ROUND(SUM(nameplate_mw)/1000.0, 1) AS DOUBLE) AS gw FROM gold_plant_metrics WHERE ${o} AND online_year_min IS NOT NULL GROUP BY b`),b=new Map(f.map(_=>[Number(_.b),Number(_.gw)])),T=[[0,15,"0–15"],[15,30,"15–30"],[30,45,"30–45"],[45,60,"45–60"],[60,75,"60–75"],[75,90,"75–90"],[90,101,"90–100"]],N=T.map(([_,E],A)=>`WHEN primary_score >= ${_} AND primary_score < ${E} THEN ${A}`).join(" "),$=`hazard_kind = 'FEMA_NRI_MULTI_HAZARD' AND primary_score IS NOT NULL ${a?`AND state = ${s(a)}`:""}`,I=await c(i,`SELECT CASE ${N} ELSE 0 END AS b, count(*) AS cnt FROM dim_water_flood_risk WHERE ${$} GROUP BY b`),h=new Map(I.map(_=>[Number(_.b),Number(_.cnt)]));return{state:a||"ALL",matched_plants:Number(e[0]?.c||0),matched_gw:Number(e[0]?.gw||0),capacity_bins:l.map(([_,E,A],p)=>({bin:p,label:A,min_mw:_,max_mw:E,count:C.get(p)||0})),retail_rate_bins:g.map(([_,E,A],p)=>({bin:p,label:A,min_rate:_,max_rate:E,count:d.get(p)||0})),cohort_bins:O.map(([_,E,A],p)=>({bin:p,label:A,min_year:_,max_year:E,gw:b.get(p)||0})),hazard_bins:T.map(([_,E,A],p)=>({bin:p,label:A,min_score:_,max_score:E,count:h.get(p)||0}))}}async function it(t){const i=t.limit??75,a=t.offset??0,n=t.state&&t.state!=="ALL"?t.state.toUpperCase():null,o=t.q?.trim()||"",e=o?s(`%${o}%`):null;if(t.dataset==="utilities"){const m=await L(["gold_utility_summary","bridge_eia_utility_obligor"]),r=["1=1"];t.publicOnly&&r.push("u.is_public_power = TRUE"),n&&r.push(`u.state = ${s(n)}`),e&&r.push(`(u.utility_name ILIKE ${e} OR u.utility_id_eia = ${s(o)})`);const u=r.join(" AND "),d=await c(m,`SELECT count(*) AS total, COALESCE(SUM(u.customers),0) AS cust, COALESCE(CAST(ROUND(SUM(u.operated_operating_mw)/1000.0,1) AS DOUBLE),0) AS gw FROM gold_utility_summary u WHERE ${u}`),O=await c(m,`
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
      WHERE ${u}
      ORDER BY COALESCE(u.customers, 0) DESC, u.area_sq_km DESC NULLS LAST
      LIMIT ${i} OFFSET ${a}
      `);return{dataset:"utilities",total:Number(d[0]?.total||0),kpis:{total_customers:Number(d[0]?.cust||0),operated_gw:Number(d[0]?.gw||0)},rows:O}}if(t.dataset==="plants"){const m=await L(["gold_plant_metrics"]),r=["1=1"];t.status&&t.status!=="ALL"&&r.push(`status = ${s(t.status)}`),n&&r.push(`state = ${s(n)}`),t.fuel&&t.fuel!=="ALL"&&r.push(`primary_fuel = ${s(t.fuel)}`),t.minMw&&t.minMw>0&&r.push(`nameplate_mw >= ${Number(t.minMw)}`),e&&r.push(`(plant_name ILIKE ${e} OR entity_name ILIKE ${e} OR plant_id_eia = ${s(o)})`);const u=r.join(" AND "),d=await c(m,`SELECT count(*) AS total, COALESCE(CAST(ROUND(SUM(nameplate_mw)/1000.0,2) AS DOUBLE),0) AS gw FROM gold_plant_metrics WHERE ${u}`),O=await c(m,`
      SELECT plant_id_eia, plant_name, state, county, ba_code, entity_name,
             primary_fuel, status, CAST(ROUND(nameplate_mw, 1) AS DOUBLE) AS nameplate_mw,
             CAST(ROUND(COALESCE(storage_mwh, 0), 1) AS DOUBLE) AS storage_mwh,
             online_year_min, retirement_year_max,
             CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM gold_plant_metrics
      WHERE ${u}
      ORDER BY nameplate_mw DESC NULLS LAST
      LIMIT ${i} OFFSET ${a}
      `);return{dataset:"plants",total:Number(d[0]?.total||0),kpis:{total_gw:Number(d[0]?.gw||0)},rows:O}}if(t.dataset==="datacenters"){const m=await L(["dim_datacenters"]),r=["1=1"];n&&r.push(`state = ${s(n)}`),e&&r.push(`(facility_name ILIKE ${e} OR operator ILIKE ${e} OR city ILIKE ${e})`);const u=r.join(" AND "),d=await c(m,`SELECT count(*) AS total, COALESCE(CAST(SUM(building_sqft) AS DOUBLE),0) AS sqft FROM dim_datacenters WHERE ${u}`),O=await c(m,`
      SELECT dc_id, facility_name, operator, city, state, county, geo_key,
             CAST(ROUND(building_sqft, 0) AS DOUBLE) AS building_sqft,
             net_count, ix_count, source,
             CAST(lon AS DOUBLE) AS lon, CAST(lat AS DOUBLE) AS lat
      FROM dim_datacenters
      WHERE ${u}
      ORDER BY COALESCE(building_sqft, 0) DESC, COALESCE(net_count, 0) DESC
      LIMIT ${i} OFFSET ${a}
      `);return{dataset:"datacenters",total:Number(d[0]?.total||0),kpis:{total_sqft:Number(d[0]?.sqft||0)},rows:O}}const l=await L(["dim_tx_upgrades_ogf"]),S=["1=1"];n&&S.push(`states_abbr ILIKE ${s(`%${n}%`)}`),e&&S.push(`(project_name ILIKE ${e} OR owner ILIKE ${e} OR iso_rto ILIKE ${e})`);const w=S.join(" AND "),C=await c(l,`SELECT count(*) AS total, COALESCE(CAST(ROUND(SUM(length_mi),0) AS DOUBLE),0) AS mi FROM dim_tx_upgrades_ogf WHERE ${w}`),g=await c(l,`
    SELECT project_id, project_name, segment_name, owner, pipeline_stage, is_active,
           project_type, max_kv, ac_dc, capacity_mw, in_service_year,
           states_abbr, iso_rto, CAST(ROUND(length_mi, 1) AS DOUBLE) AS length_mi
    FROM dim_tx_upgrades_ogf
    WHERE ${w}
    ORDER BY COALESCE(capacity_mw, 0) DESC, COALESCE(max_kv, 0) DESC
    LIMIT ${i} OFFSET ${a}
    `);return{dataset:"upgrades",total:Number(C[0]?.total||0),kpis:{total_miles:Number(C[0]?.mi||0)},rows:g}}function z(t){return t.replace(/--[^\r\n]*/g," ").replace(/\/\*[\s\S]*?\*\//g," ").trim()}async function ot(t){const i=t.trim().replace(/;+\s*$/,"").trim(),a=z(i);if(!j.test(a))throw new Error("Only read-only SELECT, WITH, DESCRIBE, SUMMARIZE, SHOW, or EXPLAIN queries are permitted.");const n=a.match(Y);if(n)throw new Error(`Forbidden SQL keyword '${n[1].toUpperCase()}' in read-only DuckDB-Wasm workbench.`);const o=await L(q),e=performance.now(),l=await o.query(i),S=Math.round((performance.now()-e)*10)/10,w=l.schema.fields.map(r=>r.name),C=l.numRows,g=Math.min(500,C),m=[];for(let r=0;r<g;r++)m.push(w.map(u=>y(l.getChild(u)?.get(r))));return{columns:w,rows:m,row_count:g,truncated:C>500,elapsed_ms:S}}export{G as staticAssetTaxStack,nt as staticCrossFilter,ot as staticExecuteSql,it as staticExplorer,et as staticPlantDetail,Z as staticSearch,at as staticSummary,tt as staticUtilityDetail};
