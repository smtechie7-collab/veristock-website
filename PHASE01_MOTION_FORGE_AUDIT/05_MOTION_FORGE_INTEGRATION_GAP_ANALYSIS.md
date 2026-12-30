# Phase 01A — Report 05: Motion Forge Integration Gap Analysis

**Source of Truth Inspected:** `c:\Users\sm\Desktop\MotionForge` (`main @ 6bc099e`)  
**Audit Date:** 2026-12-30

## 1. Verified Motion Forge Capabilities (Code-Grounded Classification)

| Category / Feature | Classification | Evidence in `MotionForge` Repo |
|---|---|---|
| Desktop NLE Studio (Tauri v2 + React 19 + Rust) | **`IMPLEMENTED`** | `frontend/src-tauri/`, `crates/motionforge_app/` |
| AI-Human Collaboration (Command Bus + Origin Trust) | **`IMPLEMENTED`** | `crates/motionforge_app/src/command_bus.rs`, `ipc.rs` |
| LiveBridge (Local Authenticated Bridge) | **`IMPLEMENTED`** | `frontend/src-tauri/src/live_bridge.rs`, `test_wave2a_ipc_and_approval_security.rs` |
| AI Proposal & Human Approval Workflow (`ai.propose → ai.approve → ai.execute`) | **`IMPLEMENTED`** | `frontend/src/components/AiProposalQueue.tsx`, Wave 2A/2A.1 reports |
| Project Revision Management & AI Shadow Recovery | **`IMPLEMENTED`** | `frontend/src/utils/autosavePolicy.ts`, `revision_intelligence.rs` |
| Preview Cache, Proxy Playback & D3D11/CPU Compositing | **`IMPLEMENTED`** | `preview_service.rs`, `preview_cache.rs`, `proxy_manager.rs` |
| Audio Engine, DSP & Waveform Foundation (Sprint 2B) | **`IMPLEMENTED`** | Accepted Sprint 2B reports & `audio_engine_sprint2b.test.mjs` |
| Sandboxed HTML VFX Overlays & Strict CSP | **`IMPLEMENTED`** | `overlaySandbox.ts`, `LiveHtmlOverlayStage.tsx`, `tauri.conf.json` |
| Secure Cloud Licensing (Firebase Auth Email/Password + Google, Ed25519 `mf-prod-k1`, DPAPI, `MFREV1`, 30-min trial, 1 seat, 0s cooldown) | **`IMPLEMENTED`** | `crates/motionforge_app/src/license.rs`, `functions/src/`, Wave 2C & 2C.1 `PASS` |
| Export Entitlement Enforcement (Free 720p + watermark vs Pro up to 2160p/4K) | **`IMPLEMENTED`** | `crates/motionforge_app/src/export_service.rs`, `ExportWorkstation.tsx` |
| Real-time 60 FPS Full HD GPU Zero-Readback Preview | **`IN DEVELOPMENT`** | Sprint 2A/Post-2B residual analysis (`11.797 ms` readback bottleneck) |
| Paid Checkout (Razorpay / UPI / Orders / Refunds) | **`PLANNED`** | Wave 2D (not implemented yet) |
| Code-Signed Public Windows Installer & Auto-Updater | **`PLANNED`** | Wave 2E (not implemented yet — **no fake download button!**) |
| Legal-Cleared FFmpeg Binary Replacement (`FDR-08` Option A) | **`IN DEVELOPMENT`** | Planned binary replacement outside Wave 2C.1 |

## 2. Verified Free vs Pro Entitlements (Zero Invented Pricing)
- **Free Tier:** Max **720p** export resolution, **watermarked** output.
- **30-Minute Pro Trial (`trial_pro`):** Requires verified Email or Google account, **30 minutes (`1800s`)**, non-resetting, up to **4K (2160p)** export, **zero watermark**, **1 active device**, **0-second deactivation cooldown**.
- **Pro Tier:** Up to **4K (2160p)** export, **zero watermark**, **1 active device**, **0-second deactivation cooldown**, **1-day (`86400s`) offline lease**, **24-hour online refresh**, Ed25519 device-bound signed token (`MFLIC1`).
- **Pricing:** **`Pricing to be announced`** (do NOT publish old hardcoded `₹500` until Founder ratifies commercial pricing in Wave 2D).

## 3. Verified System Requirements
- **Tested Platform:** Windows 64-bit desktop with Microsoft Edge WebView2 (verified on `Intel Core i7-4770` 4c/8t, `15.89 GB` RAM, `Intel HD Graphics 4600` / `NVIDIA GeForce GT 610`).
- **Minimum Specs (RAM/CPU/GPU/Windows build floor):** **`TBD — pending broader hardware QA`**.
- **macOS / Linux:** **`Not yet supported`**.

## 4. Visual Asset Inventory (Genuine vs Missing)
### Real Screenshots Available (Ready to Curate into `assets/images/motion-forge/`)
- Full Studio Shell: `MotionForge/MOTION_FORGE_COMMERCIAL_LAUNCH_AUDIT/WAVE_2C/screenshots/01_header_account_free.png` (114.5 KB)
- AI Proposal & Approval Queue (Pending / Long Path / Executed): `MotionForge/MOTION_FORGE_WAVE2A_DESKTOP_ACCEPTANCE/evidence/02_ai_approval_queue_pending.png` (153.6 KB), `04_t08_long_path_queue_no_clipping.png` (205.2 KB)
- AI Shadow Recovery: `MotionForge/MOTION_FORGE_WAVE2A_DESKTOP_ACCEPTANCE/evidence/07_ai_shadow_recovery_indicator.png` (126.4 KB)
- **Avoid using screenshots containing test email strings (`01`–`05` in `MOTION_FORGE_WAVE_2C_1/screenshots/`)** without cropping/redacting or use the clean Wave 2C `02_account_license_modal_unauthenticated.png` (173.8 KB).

### Missing Assets Requiring Explicit Placeholders
- Short real product workflow demo video (MP4/WebM) — **not yet recorded** (use clean "Demo walkthrough video coming soon — request a live WhatsApp walkthrough" panel, never fake video).
- Custom `1200×630` Motion Forge Open Graph / Instagram preview banner — **needs creation** (can render a clean branded SVG/PNG from real Studio screenshot in Phase 01B).
- Official Motion Forge Instagram & YouTube handles — **not configured** (do not invent).

## 5. Findings Table

| Finding ID | Severity | File Path | Evidence | Impact | Recommended Solution | Dependencies | Verification Method |
|---|---|---|---|---|---|---|---|
| `GAP-01` | P1 | `veristock-website` | No `/products/` or `/products/motion-forge/` page exists | Cannot run Instagram/YouTube/WhatsApp/QR campaigns for Motion Forge | Build `/products/index.html` and `/products/motion-forge/index.html` in Phase 01B | Founder approval | Local browser + responsive tests |
| `GAP-02` | P1 | `veristock-website` | No dedicated Early Access capture backend | Cannot store structured Early Access leads with consent & usage intent | Choose Option A (FormSubmit w/ consent + honest errors) or Option B (Cloud Function + Firestore `early_access_leads`) | Founder decision | End-to-end form test |
| `GAP-03` | P2 | `MotionForge` media assets | No dedicated `1200×630` Motion Forge OG image or recorded demo MP4 | Social previews on WhatsApp/Instagram would fall back to VeriStock ERP `og-preview.png` | Generate clean `1200×630` `motion-forge-og.png` in Phase 01B using real Studio UI screenshot; keep demo video as honest placeholder | Phase 01B | Inspect `og:image` & preview |
| `GAP-04` | P3 | `veristock-website` | No official download URL exists yet (Wave 2E pending) | Download CTA must not be faked | Use **"Join Early Access"** and **"WhatsApp Support"** as primary CTAs until signed installer ships | Wave 2E | Audit page for zero fake downloads |
