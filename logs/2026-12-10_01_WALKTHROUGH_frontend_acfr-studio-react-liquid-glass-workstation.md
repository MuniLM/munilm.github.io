---
log_id: 2026-12-10_01
date: 2026-12-10
type: WALKTHROUGH
status: executed
scope: [frontend]
source_artifact: walkthrough.md
conversation_id: 54cf6797-61c8-4bde-b990-329e30600557
---

# Walkthrough: `MuniLM ACFR Studio` (`React 19 + liquid-glass-react`) on `/acfr-extraction/`

## 1. Summary

Upgraded `<PAGES_REPO_ROOT>/acfr-extraction/` (`https://munilm.github.io/acfr-extraction/`) from the static 5-card directory page to **`MuniLM ACFR Studio`**, compiled from `<XBRL_REPO_ROOT>/prototype/acfr_studio/` via `build_hitl_showcase.py`:

- **Studio Split Layout & Liquid-Glass Bento Grid:** Adopts the `MuniLM Product Studio` two-column `CollapsibleSplitLayout`, `StreamCapsuleNav` pill navigation, WebGL `PearlSilkShader` silk backdrop, `3×3` `liquid-glass-react` capability cards, and smart iframe trim (`window.self !== window.top` or `?embed=1`) for seamless embedding inside `MuniLM Hub`.
- **Native 2-Page Facing-Spread & Synchronized `BBoxPt` Workstation:** Decrypts all 5 canonical AES-256-GCM benchmark city bundles (`Milwaukee FY2025`, `Boston FY2025`, `Tampa FY2025`, `Denver Water FY2024`, `Alpha Park FY2025`) client-side via W3C WebCrypto and opens them inside a full-screen 2-page PDF spread + statement grid + Top-5 conformal shortlist + 4-Gate GASB tie-out & XBRL export cockpit.
- **Drag-and-Drop Custom ACFR PDF Extraction:** Connects automatically to a local CUDA FastAPI worker (`127.0.0.1:8099`) or an auto-sleeping cloud GPU worker authenticated via `X-MuniLM-Vault-Proof` HMAC-SHA256 headers, storing extracted session bundles strictly client-side in browser `IndexedDB`.

## 2. Public-Origin Security & Verification

- `<meta name="referrer" content="no-referrer" />` and `<script id="portalVaultCanary" type="application/json">` verified byte-identical to `<PAGES_REPO_ROOT>/index.html`, with `#key=...` cryptographic validation, immediate `history.replaceState` URL scrubbing, and topbar `Lock Vault` controls intact.
- Verified zero plaintext leaks, zero local developer paths, and 100% route stability across `/`, `/launch/`, `/benchmark/`, `/munilm-infrastructure/`, `/munilm-infrastructure-research/`, `/esg-materiality-map/`, `/atlas-muni/`, `/stanford-municipal-finance/`, and all 5 `/<city-slug>/` deep links.
