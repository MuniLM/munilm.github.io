# MuniLM Showcase Portal Engineering & Deployment Logs (`logs/`)

Institutional engineering memory for `MuniLM/munilm.github.io` (`https://munilm.github.io/`)â€”tracking substantive `RESEARCH`, `AUDIT`, `PLAN`, `ADR`, and `WALKTHROUGH` logs in Git.

> **Public Repository Hygiene:** `MuniLM/munilm.github.io` is a public GitHub Pages repository. Never include vault passphrases, invite keys, OAuth/API credentials, local workstation usernames/paths, or gated unencrypted benchmark data in `logs/*.md`.

## 1. File Naming Convention
```text
YYYY-MM-DD_<seq>_<TYPE>_<scope>_<topic-slug>.md
```
- `YYYY-MM-DD`: ISO-8601 date.
- `<seq>`: Two-digit daily sequence (`01`, `02`, ...) ordered chronologically within that date.
- `<TYPE>`: Controlled uppercase enum: `RESEARCH` | `AUDIT` | `PLAN` | `ADR` | `WALKTHROUGH`.
- `<scope>`: Lowercase target slice (`all`, `frontend`, `security`, `portal`, `benchmark`).
- `<topic-slug>`: Concise 3â€“6 word `kebab-case` summary (no spaces).

## 2. Mandatory YAML Frontmatter Header
```yaml
---
log_id: YYYY-MM-DD_01
date: YYYY-MM-DD
type: RESEARCH | AUDIT | PLAN | ADR | WALKTHROUGH
status: draft | pending-approval | approved | executed | superseded
scope: [frontend]
source_artifact: <original_artifact_filename_if_exported>
conversation_id: <agent_conversation_uuid_if_applicable>
---
```

## 3. Chronological Log Index

| Date & Seq | Type | Scope | File | Summary |
| :--- | :---: | :---: | :--- | :--- |
| `2026-11-22_01` | `WALKTHROUGH` | `frontend` | [`2026-11-22_01_WALKTHROUGH_frontend_munilm-pages-portal-and-documentation-bootstrap.md`](2026-11-22_01_WALKTHROUGH_frontend_munilm-pages-portal-and-documentation-bootstrap.md) | Documented two-level MuniLM Prototype Workspace (`/`, `/acfr-extraction/`, `/benchmark/`, and 5 encrypted city workstations @ `0504766`) and added `README.md`, `AGENT.md`, `AGENTS.md`, `.gitignore`, and `logs/README.md`. |
| `2026-11-24_01` | `PLAN` | `frontend` | [`2026-11-24_01_PLAN_frontend_munilm-launch-investor-roadshow-task-manager.md`](2026-11-24_01_PLAN_frontend_munilm-launch-investor-roadshow-task-manager.md) | Approved plan adding vault-encrypted `MuniLM Launch` (`/launch/`) Investor Readiness & Roadshow Task Manager (Gantt + work-day math + Table/Kanban + `.xlsx`/`.json` sync) above Prototype Modules on `/`. |
| `2026-11-24_02` | `WALKTHROUGH` | `frontend` | [`2026-11-24_02_WALKTHROUGH_frontend_munilm-launch-investor-roadshow-task-manager.md`](2026-11-24_02_WALKTHROUGH_frontend_munilm-launch-investor-roadshow-task-manager.md) | Compiled vault-encrypted `/launch/` (`munilm_launch_v1`, `21` tasks across 5 phases) and root `MUNILM LAUNCH` card, passing W3C WebCrypto decryption, wrong-key rejection, and zero-plaintext-leak checks. |
| `2026-11-24_03` | `WALKTHROUGH` | `frontend` | [`2026-11-24_03_WALKTHROUGH_frontend_competitor-analysis-atlas-muni-and-esg-materiality-reports.md`](2026-11-24_03_WALKTHROUGH_frontend_competitor-analysis-atlas-muni-and-esg-materiality-reports.md) | Added `Municipal ESG Materiality Map` (`/esg-materiality-map/`, `14` sectors Ã— `32` issues) to `PROTOTYPE MODULES` and new `COMPETITOR ANALYSIS` section (`Atlas Muni` -> `/atlas-muni/`, score & Section 3.5 GIS LEGO-brick `ST_Union` teardown), passing W3C WebCrypto and zero-plaintext-leak checks. |
| `2026-11-28_01` | `WALKTHROUGH` | `frontend` | [`2026-11-28_01_WALKTHROUGH_frontend_letterhead-whitepapers-stanford-and-raw-research-toggle.md`](2026-11-28_01_WALKTHROUGH_frontend_letterhead-whitepapers-stanford-and-raw-research-toggle.md) | Added `Stanford Municipal Finance` (`/stanford-municipal-finance/`), upgraded all three working papers onto MuniLM 2026 `Figtree` letterhead with interactive SVG/JS explainers and an above-title `White Paper` $\leftrightarrow$ `Original Research` toggle, and passed W3C WebCrypto zero-plaintext-leak checks. |
| `2026-11-29_01` | `WALKTHROUGH` | `frontend` | [`2026-11-29_01_WALKTHROUGH_frontend_munilm-launch-google-sheet-two-way-sync.md`](2026-11-29_01_WALKTHROUGH_frontend_munilm-launch-google-sheet-two-way-sync.md) | Recompiled `/launch/` (`25` tasks, `33` subtasks) with live two-way Google Apps Script + private Google Sheet cloud sync and AES-GCM encrypted `#sync=` co-founder invite links, passing W3C WebCrypto zero-plaintext-leak checks. |
| `2026-12-04_01` | `WALKTHROUGH` | `frontend` | [`2026-12-04_01_WALKTHROUGH_frontend_munilm-infrastructure-prototype-and-portal-card.md`](2026-12-04_01_WALKTHROUGH_frontend_munilm-infrastructure-prototype-and-portal-card.md) | Published Vault-gated `MuniLM Infrastructure` (`/munilm-infrastructure/`, `13` `PMTiles v3` archives + `24` public-edition `DuckDB-Wasm` Parquet views) and added its live `PROTOTYPE MODULES` card on `/`, passing canary, `no-referrer`, and zero-leak audits. |
| `2026-12-04_02` | `WALKTHROUGH` | `frontend` | [`2026-12-04_02_WALKTHROUGH_frontend_munilm-infrastructure-interconnection-queues.md`](2026-12-04_02_WALKTHROUGH_frontend_munilm-infrastructure-interconnection-queues.md) | Refreshed `/munilm-infrastructure/` with the Interconnection Queues layer (7 ISOs + non-ISO utilities, 6,846 active / 1,406 GW; 286.16 MB bundle), passing canary, no-referrer, and zero-leak audits. |
| `2026-12-04_03` | `WALKTHROUGH` | `frontend` | [`2026-12-04_03_WALKTHROUGH_frontend_munilm-infrastructure-retail-rates-and-site-analysis.md`](2026-12-04_03_WALKTHROUGH_frontend_munilm-infrastructure-retail-rates-and-site-analysis.md) | Refreshed `/munilm-infrastructure/` with Wave 4B `EIA-861`/`861S` retail power rates (`3,269` utilities, 50-state industrial `¢/kWh` choropleth) and client-side `DuckDB-Wasm` `5/10/25-mi` `Site Analysis` radius scorecard + `Report Builder` pinning, passing canary, `no-referrer`, and zero-leak audits. |
| `2026-12-04_04` | `WALKTHROUGH` | `frontend` | [`2026-12-04_04_WALKTHROUGH_frontend_munilm-infrastructure-wholesale-lmps.md`](2026-12-04_04_WALKTHROUGH_frontend_munilm-infrastructure-wholesale-lmps.md) | Refreshed `/munilm-infrastructure/` with Wave 4C Wholesale Nodal LMPs (`26,964` pricing nodes across 8 markets, `6,152` geocoded) and Binding Transmission Constraints (`772` constraints, `12_market_prices.pmtiles` `4.67 MB`, `15` PMTiles + `29` `DuckDB-Wasm` Parquet views), passing canary, `no-referrer`, redaction, and zero-leak audits. |
| `2026-12-05_01` | `WALKTHROUGH` | `frontend` | [`2026-12-05_01_WALKTHROUGH_frontend_munilm-infrastructure-research-page-and-research-section.md`](2026-12-05_01_WALKTHROUGH_frontend_munilm-infrastructure-research-page-and-research-section.md) | Added Vault-encrypted `/munilm-infrastructure-research/` (provider atlas, provenance audit, original paper, notebook link, media tabs) and a new `RESEARCH` portal section that now holds the ESG Materiality Map card, passing W3C WebCrypto zero-plaintext-leak checks. |
| `2026-12-10_01` | `WALKTHROUGH` | `frontend` | [`2026-12-10_01_WALKTHROUGH_frontend_acfr-studio-react-liquid-glass-workstation.md`](2026-12-10_01_WALKTHROUGH_frontend_acfr-studio-react-liquid-glass-workstation.md) | Upgraded `/acfr-extraction/` to `MuniLM ACFR Studio` (`React 19 + TypeScript + liquid-glass-react` bento launchpad, smart Hub embed trim, client-side WebCrypto decryption of all 5 benchmark cities, 2-page PDF spread + `BBoxPt` cockpit, and HMAC-gated GPU PDF upload), passing `#portalVaultCanary`, `no-referrer`, and zero-leak checks. |
