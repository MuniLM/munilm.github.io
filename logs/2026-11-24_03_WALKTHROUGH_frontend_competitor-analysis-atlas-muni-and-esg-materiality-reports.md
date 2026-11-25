---
log_id: 2026-11-24_03
date: 2026-11-24
type: WALKTHROUGH
status: executed
scope: [frontend]
source_artifact: atlas_muni_reverse_engineering_research.md
conversation_id: b15a4128-c08e-4f2c-a579-1a6387c6a357
---

# Portal Expansion — Municipal ESG Materiality Map (`/esg-materiality-map/`) & Competitor Analysis: Atlas Muni (`/atlas-muni/`)

## 1. Summary of Compiled Release

1. **Root Portal Cards (`/index.html`):**
   - Added **`Municipal ESG Materiality Map`** (`Live` + `Vault Encrypted` -> `./esg-materiality-map/`) inside `PROTOTYPE MODULES`.
   - Added the new **`COMPETITOR ANALYSIS`** section directly below `PROTOTYPE MODULES` featuring **`Atlas Muni`** (`Live` + `Vault Encrypted` -> `./atlas-muni/`).
   - Preserved all published routes (`/launch/`, `/acfr-extraction/`, `/benchmark/`, and all 5 canonical city workstation slugs) and verified exact key parity against the live `#portalVaultCanary`.
2. **Client-Side Encrypted `/esg-materiality-map/` Report (`muni_esg_materiality_v1`):**
   - Compiled `/esg-materiality-map/index.html` via `<XBRL_REPO_ROOT>/prototype/hitl_showcase/rebuild_all_live_showcases.py` using `PBKDF2-HMAC-SHA256` (`210,000` iter) + `AES-256-GCM` (`0` plaintext strategic research or taxonomy rows in public HTML/JS source), `<meta name="referrer" content="no-referrer" />`, `#key=...` invite auto-unlock + `history.replaceState` scrubbing, `Print / Save PDF`, and `Lock Vault`.
   - Includes interactive **14-Sector Credit-Materiality Weighting Explorer** (`Tax-Backed` vs. `Enterprise Revenue`), **32-Key-Issue Pillar Browser**, **Lincoln Institute FiSC Overlapping-Jurisdiction Layer Breakdown (`N = 217` cities)**, primary literature synthesis (Marlowe 2024, Ren 2025, AllianceBernstein 2022, NRSRO crosswalk), dynamic FiSC equations, and `$0` open-data ingestion crosswalk.
3. **Client-Side Encrypted `/atlas-muni/` Competitor Report (`atlas_muni_competitor_v1`):**
   - Compiled `/atlas-muni/index.html` under identical `AES-256-GCM` zero-plaintext-leak protections.
   - Features the full forensic teardown across `99,600` obligors, `5.29M` CUSIPs, `2.26M` monthly score history rows, and `75,892` GIS polygons—including the `0%` ACFR `GroupScore2` ablation proof (`R^2 = 0.9864`), exact `AtlasCreditStyle` quadrant and tail-penalized `CreditScore` formulas, a visual plain-English walkthrough of **Section 3.5's Census "LEGO-Brick" `ST_Union()` Special-District GIS architecture**, an interactive **18-State `'D'` Portal vs. 32-State Zero-`'D'` Registry Explorer**, spatial overlap proofs, and MuniLM's clean-room competitive upgrade matrix.

## 2. Pre-Commit Cryptographic & Zero-Leak Gate

- Verified exact passphrase parity against `HEAD:index.html` (`PRIOR_HEAD_CANARY_EXACT_KEY_MATCH=TRUE`) and passed headless Node.js W3C WebCrypto decryption, wrong-key rejection, and zero-plaintext-leak checks across all portal routes (`[PORTAL_BENCHMARK_AND_LAUNCH_WEBCRYPTO_OK]`).
