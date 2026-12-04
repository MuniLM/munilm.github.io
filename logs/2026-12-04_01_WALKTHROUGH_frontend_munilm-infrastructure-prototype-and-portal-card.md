---
log_id: 2026-12-04_01
date: 2026-12-04
type: WALKTHROUGH
status: executed
scope: [frontend, portal]
source_artifact: munilm_infrastructure_portal_release
conversation_id: 8b9bb05f-8893-41f2-8603-30cea1f0fb51
---

# Walkthrough: `MuniLM Infrastructure` Vault-Gated Prototype (`/munilm-infrastructure/`) & Root Portal Card

## 1. Summary
Published the serverless **MuniLM Infrastructure** 50-state U.S. Grid, Public Power & Data Center Tax-Base Siting workstation to [`https://munilm.github.io/munilm-infrastructure/`](https://munilm.github.io/munilm-infrastructure/) and added its live `Vault Encrypted` prototype card under **`PROTOTYPE MODULES`** on [`https://munilm.github.io/`](https://munilm.github.io/) via the upstream `build_hitl_showcase.py` compiler.

## 2. Architecture & Security Controls
- **Client-Side WebCrypto Vault Gate (`MuniVaultGate.tsx`):**
  - Enforces `PBKDF2-HMAC-SHA256` (`210,000` iterations) + `AES-256-GCM` (`256`-bit key) verification against `#portalVaultCanary` before mounting MapLibre GL, `PMTiles v3`, or `DuckDB-Wasm`.
  - Supports `#key=<INVITE_KEY>` URL-fragment auto-unlock (verifying before persisting to `localStorage["munilm_team_vault_key_v1"]` and immediately scrubbing `#key=...` via `history.replaceState`), seamless same-origin SSO with `/`, `<meta name="referrer" content="no-referrer" />`, and 1-click **`Lock Vault`**.
- **Public-Edition Open-Data Bundle (`267.97 MB` total, max file `50.89 MB`):**
  - `13` multi-zoom `PMTiles v3` vector tile archives (`211.40 MB`) served directly via HTTP 206 Range requests (`pmtiles://`).
  - `24` geometry-stripped `ZSTD` Parquet analytical views (`20.09 MB`) queried client-side via `@duckdb/duckdb-wasm`, exported with `--public-edition` so zero confidential vendor identifiers appear in public files.

## 3. Verification Gates
1. **Upstream Compiler Unit Suite (`<XBRL_REPO_ROOT>/tests`):** `7/7` tests passed (`test_launch_task_manager.py`, `test_research_reports_builder.py`), confirming root card presence and `preserve_existing_canary=True` AES-GCM integrity.
2. **File-Size, Canary & Zero-Leak Audit:**
   - Verified `58` static files under `/munilm-infrastructure/` (`267.97 MB` total; largest archive `10_siting_environment.pmtiles` at `50.89 MB` < `100 MB` GitHub limit).
   - Verified identical `#portalVaultCanary` ciphertext and `no-referrer` meta tags across `/`, `/acfr-extraction/`, and `/munilm-infrastructure/`.
   - Verified `24/24` Parquet views and all HTML/JS/JSON/CSS/MD files contain zero workstation paths or confidential vendor IDs.
