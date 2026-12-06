---
log_id: 2026-12-05_01
date: 2026-12-05
type: WALKTHROUGH
status: executed
scope: [frontend]
source_artifact: infrastructure_build_research.md
conversation_id: n/a
---

# MuniLM Infrastructure Research Page and RESEARCH Section

## 1. Overview

Added a Vault-encrypted `/munilm-infrastructure-research/` page that supplements the `/munilm-infrastructure/` prototype map with the provenance and build-forensics research behind it, and introduced a **RESEARCH** section on the portal index. The `Municipal ESG Materiality Map` card moved from `PROTOTYPE MODULES` into `RESEARCH`; its route `/esg-materiality-map/` is unchanged.

## 2. Page Structure

Four in-page tabs (`?view=` deep links): **Interactive**, **Original Research**, **Notebook**, **Media**.

- **Interactive:** provider atlas (`33` providers), layer-to-source tracer, provenance audit (`37` rows, grades A/B/C), `15` PMTiles and `29` view catalog, field-utilization bars, defect register, candidate datasets and upgrade matrix, citation corrections.
- **Original Research:** the full paper rendered through the shared raw-research renderer, with a Markdown download.
- **Notebook:** outbound launch link. The NotebookLM notebook cannot be framed (`X-Frame-Options: DENY` plus sign-in redirect), so it is not embedded.
- **Media:** two videos behind a toggle plus a podcast, embedded as link-shared cloud-drive players with an open-in-drive fallback.

## 3. Security Posture

- All prose, media identifiers and the notebook URL exist only inside the AES-256-GCM payload (`munilm_infra_research_v1`, PBKDF2-SHA256, 210,000 iterations). The page script holds only generic UI chrome.
- `no-referrer`, Lock Vault, and `#key=` fragment unlock match the other encrypted pages.
- Source of truth lives in the private compiler repo; this repo receives compiled output only.

## 4. Verification

- Full encrypted rebuild via `rebuild_all_live_showcases.py` with a key file.
- `verify_portal_and_brief.cjs`: `zero_plaintext_leak=true`, `wrong_key_rejected=true`, schema `munilm_infra_research_v1`, `33` providers, `37` audit rows, `15` PMTiles, `29` views, `3` media entries.
- Public diff scan: zero local paths, zero key material, zero plaintext identifiers.

## 5. Repo Hygiene

`.gitignore` extended to also cover `*valut_key*`, `*_key.txt`, and `*-key.txt` so a locally stored key file cannot be committed. `AGENT.md` route list updated.
