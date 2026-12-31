# 01 — PHASE 01: BASELINE AND ARCHITECTURE

- **Phase Status:** COMPLETE
- **Target Product Suite:** Motion Forge Studio (`/products/motion-forge/`, `/products/motion-forge/features/`, `/products/motion-forge/pricing/`)

---

## 1. Architectural Strategy

To transform Motion Forge from a 1,731-line documentation monolith into a fast, cohesive 3-page commercial desktop software website **without risking regressions on VeriStock Pro ERP**:

1. **Extensionless Clean Directory Routing on Cloudflare Pages:**
   - **Page 01 — Home:** `products/motion-forge/index.html` → `/products/motion-forge/`
   - **Page 02 — Features & Technology:** `products/motion-forge/features/index.html` → `/products/motion-forge/features/`
   - **Page 03 — Pricing & Download:** `products/motion-forge/pricing/index.html` → `/products/motion-forge/pricing/`
   - **Legal Companion Routes (Preserved):** `/products/motion-forge/privacy.html` & `/products/motion-forge/terms.html`
2. **Legacy Anchor Compatibility (Zero Broken Incoming Links):**
   - Incoming links carrying legacy single-page hashes on `/products/motion-forge/` (specifically `#download`, `#delivery`, `#requirements`, `#plans`, `#early-access`, `#team`, `#office`) are automatically intercepted in `motion-forge-studio.js` or mapped cleanly so visitors requesting `#download` or `#plans` are routed straight to `/products/motion-forge/pricing/#download` or `/products/motion-forge/pricing/#plans`.
3. **Decoupled Stylesheet & Script Architecture:**
   - Instead of loading 81.2 KB ERP `style.css` (with render-blocking `@import` fonts) + 33.7 KB `motion-forge.css` + 39.9 KB `motion-forge-cinematic.css`, the three Motion Forge pages load **one standalone stylesheet**: `assets/css/motion-forge-studio.css` (~32 KB uncompressed), eliminating ERP breakpoint collisions (`1180px` vs `1024px` vs `768px`) and cutting CSS transfer weight by **~80%**.
   - Scripts on Page 01: `motion-forge-config.js` + `motion-forge-studio.js` + `motion-forge-demo.js` (preserving the real 7-step simulator unchanged).
   - Scripts on Pages 02 & 03: `motion-forge-config.js` + `motion-forge-studio.js`.

---

## 2. Central Commercial Configuration Isolation (`assets/js/motion-forge-config.js`)

To satisfy **Section 7.1** (*"Use one central commercial configuration source. Do not duplicate pricing literals across several files... If any mandatory commercial decision remains unverified, do not invent it. Use an honest pending state and report the exact blocker"*):

- `window.MF_STUDIO_CONFIG` holds all version, binary filename (`MotionForge Studio_0.1.0_x64-setup.exe`), exact binary size (`43.46 MB (45,573,834 bytes)`), fresh Founder-provided Google Drive download URLs (`id=1t0_Of3kXxPeloq6dQo14UIvyRW2ajvfG`), signing flag (`false`), cryptographically verified SHA-256 digest (`3c18f5e43ce03a5c404010eb817620949b3584beb83bc648021c62110e366665` — calculated directly from the live `45,573,834`-byte PE binary), and commercial Pro offer inquiry metadata (`+91 99258 11505`).
- All three HTML pages bind commercial labels, filenames, sizes, download hrefs, and WhatsApp offer inquiry URLs from `MF_STUDIO_CONFIG` (with truthful static HTML defaults for non-JS crawlers so zero `TBA` vs `₹1,000` contradiction ever appears even with JS disabled).

---

## 3. Verified Product Facts Matrix (Strictly Enforced Across All 3 Pages)

| Domain | Verified Fact | Source |
| --- | --- | --- |
| **Platform & Core** | Windows 10/11 (64-bit), Tauri v2, React 19, 7-crate Rust media engine (`app`, `audio`, `cli`, `compositor`, `media`, `time`, `timeline`), WebView2 | `Cargo.toml`, `frontend/package.json` |
| **MCP AI Server** | Bundled `motionforge.exe mcp` (`MCP 2024-11-05`), **107 structured tools**, **6 live resources**, loopback `127.0.0.1`, 256-bit `X-MF-Token`, Windows `icacls` current-user ACL, SSE `GET /events` | Empirically verified via `motionforge.exe mcp` CLI execution |
| **Approval Safety** | FDR-05 `ai.propose → ai.approve → ai.execute`, SHA-256 `params_hash`, `expected_revision` optimistic concurrency, shadow recovery isolation | `command_bus.rs`, `ai-approval-*.webp` |
| **Audio DSP** | 6 dedicated 48 kHz buses (`B1_DIALOGUE`..`B6_FOLEY_IMPACT`), Biquad EQ, compression, IR convolution, Speech-Pause Auto-Duck, 5 LUFS profiles (`-12` to `-23 LUFS`), 6 pure-Rust SFX generators, 24-bit WAV stems + REAPER `.RPP` | `AudioMixerPanel.tsx`, `crop-audio-mixer.png` |
| **VFX, Titles & Color** | 10 native A/B transitions, 10 visual transitions, 6 light leaks, Slide Swipe Photo Montage, 47° Hyperlapse Mirror-Wipe, 10 color looks + 3D `.cube` LUTs, sandboxed HTML/CSS/SVG & Arabic RTL title cards | `TransitionsTab.tsx`, `EffectsTab.tsx`, `crop-*-bin.png` |
| **Export Pipeline** | Bundled FFmpeg 7.1.6 shared LGPLv3 (`--enable-version3 --enable-shared --disable-gpl --disable-nonfree`), `h264_qsv`, `h264_mf`, `hevc_mf`, `mpeg4`, `prores_ks` (`.mov`), `ffv1` (`.mkv`) | `ExportWorkstation.tsx`, `crop-export-modal.png` |
| **Editions & Licensing** | **Free:** Max 720p watermarked export, multi-track timeline, 6-bus DSP, read-only MCP + approval safety.<br>**Trial:** One-time 30-minute (`1800s`) 4K watermark-free evaluation per verified Email/Google account.<br>**Pro:** Up to 4K (`2160p`) zero watermark, 1 active device seat (`0s` reassignment cooldown), 1-day (`86,400s`) offline lease, 24h online refresh, Ed25519 (`mf-prod-k1`, `MFLIC1`, `MFREV1`) + Windows DPAPI | `account-license-modal.webp`, `register-offline-token.webp`, `privacy.html`, `terms.html` |
| **In Development / Planned** | `IN DEVELOPMENT`: 60 FPS Full HD GPU zero-readback preview; Native scene-cut helper & built-in LLM adapter (`NullOfflineProvider` today). Optional external `whisper-cli.exe` required for offline STT.<br>`PLANNED`: Automated online payment checkout; Authenticode-signed Windows installer & auto-updater | `11_FEATURE_CLAIM_AND_SOURCE_VERIFICATION_LEDGER.md` |
