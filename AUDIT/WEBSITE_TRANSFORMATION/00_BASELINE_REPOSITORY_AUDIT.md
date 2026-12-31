# 00 — BASELINE REPOSITORY AUDIT
## MOTION FORGE — WEBSITE TRANSFORMATION BASELINE

- **Audit Timestamp:** 2026-12-31T21:50:00+05:30
- **Repository:** `C:\Users\sm\Desktop\veristock-website`
- **Git Branch / HEAD:** `main` @ `f94eba483a6aa84f594dd11236d189b0dccdf251` (read-only inspected; zero Git mutations performed)
- **Desktop Source Reference Verified (Read-Only):** `C:\Users\sm\Desktop\MotionForge` (`b1305a0`)

---

## 1. Baseline Architecture
- **Hosting & Stack:** Static Vanilla HTML5, CSS3, and ES6 JavaScript hosted on Cloudflare Pages. Zero npm packages, zero build scripts, zero server runtime inside `veristock-website`.
- **Motion Forge Asset Load (Pre-Transformation):**
  - `products/motion-forge/index.html` (`1,731 lines`, `110,998 bytes`, `21,915 px` desktop height, `33,702 px` mobile height).
  - `assets/css/style.css` (`81,170 bytes`) + `assets/css/motion-forge.css` (`33,746 bytes`) + `assets/css/motion-forge-cinematic.css` (`39,867 bytes`) = **154.8 KB CSS**.
  - `assets/js/main.js` (`28,568 bytes`) + `assets/js/motion-forge.js` (`17,436 bytes`) + `assets/js/motion-forge-demo.js` (`13,086 bytes`) = **59.1 KB JS**.

## 2. Existing Working Features Verified (Must Preserve)
1. **7-Step Interactive AI Workflow Simulator (`assets/js/motion-forge-demo.js`):** Real interactive state machine (`Step 1 Instruction` → `Step 2 MCP Inspection` → `Step 3 Media Organization` → `Step 4 Proposed Timeline` → `Step 5 FDR-05 Human Approval Gate` → `Step 6 Execution Feedback` → `Step 7 Human Refinement & Taste Memory`), supporting Play/Pause walkthrough, Prev/Next, Approve & Execute, Reject, `-4 dB` Music Trim refinement, and `prefers-reduced-motion`. **Preserved intact (`0` edits to `motion-forge-demo.js`).**
2. **Executable Architecture Verification (`motionforge.exe mcp`):** Empirically executed JSON-RPC `initialize` (`2024-11-05`), `tools/list`, and `resources/list` against `C:\Users\sm\Desktop\MotionForge\MOTION_FORGE_INTERNAL_RELEASE\motionforge.exe`, confirming **exact counts of `107` structured tools and `6` live resources**.
3. **VeriStock Pro Global Brand Access Gate:** `index.html` header `#header-motion-forge-gate` (`L221-225`), mid-page `#motion-forge-spotlight` (`L673-712`), and `.mf-header-brand-group` on `/products/*`.
4. **Interactive Components:** Lightbox modal (`Escape` / `ArrowLeft` / `ArrowRight` + focus return), accessible FAQ accordion (`aria-expanded`, `aria-controls`, `hidden`), Light/Dark theme persistence (`localStorage.theme`, dark default on Motion Forge), copy-link utility, and FormSubmit AJAX early-access/updates form with `_honey` bot trap and honest error UI.
5. **Legal & Compliance Pages:** `/privacy.html`, `/terms.html`, `/account-deletion/`, `/pages/wakt-privacy/`, `/products/motion-forge/privacy.html`, and `/products/motion-forge/terms.html`.

## 3. Dependencies
- **External Runtime Dependencies:** Google Fonts CSS (`Inter` & `JetBrains Mono`), FormSubmit AJAX relay (`https://formsubmit.co/ajax/smtechie7@gmail.com`), Cloudflare Insights beacon (optional edge injection), Google Drive public installer hosting (`drive.google.com`), WhatsApp click-to-chat (`wa.me/919925811505` & `wa.me/919824069400`), Google Maps search link.
- **Third-Party JS Libraries:** **0**.

## 4. Security Controls
- `_headers` enforces `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
- `/products/*` strict Content Security Policy (also mirrored in HTML `<meta http-equiv="Content-Security-Policy">`):
  `default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://formsubmit.co https://cloudflareinsights.com; form-action 'self' https://formsubmit.co; frame-ancestors 'none'; base-uri 'self'; object-src 'none';`
- **Zero `'unsafe-inline'` scripts or styles** are permitted on `/products/*`.

## 5. Existing Routes
- `/` (`index.html`), `/products/` (`products/index.html`), `/products/motion-forge/` (`products/motion-forge/index.html`), `/products/motion-forge/privacy.html`, `/products/motion-forge/terms.html`, plus 20 ERP `/pages/*` routes and `/account-deletion/`.

## 6. Forensic Download & Binary Verification
- **Live Website Download Link (`products/motion-forge/index.html:1277,1280`):**
  - Direct URL: `https://drive.google.com/uc?export=download&id=1GzDwMLGQ7_o36Q-teBlHPPUZ8daRQ_3h`
  - Preview URL: `https://drive.google.com/file/d/1GzDwMLGQ7_o36Q-teBlHPPUZ8daRQ_3h/view?usp=drive_link`
  - Live HTTP Verification: `200 OK` public access; resolves to Google Drive virus-scan confirmation page identifying the exact hosted binary as **`MotionForge Studio_0.1.0_x64-setup.exe` (`43M`)**.
- **Critical Binary Distinction Discovered:**
  - Local morning build in `C:\Users\sm\Desktop\MotionForge\MOTION_FORGE_INTERNAL_RELEASE\MotionForge_Setup.exe` (`09:13:28`) is **`14,048,436` bytes (`13.40 MB`)** (unbundled executable installer, `SHA-256: 8139f50e...`).
  - Afternoon Google Drive upload (`1GzDwMLGQ7_o36Q-teBlHPPUZ8daRQ_3h`, committed at `15:21:47` in `f94eba48`) is **`43M`** (`MotionForge Studio_0.1.0_x64-setup.exe`, bundling the ~28 MB LGPLv3 FFmpeg 7.1.6 shared libraries).
  - **Strict Compliance Action:** Per Section 2 & Section 7.6, these two binaries are **not identical**. The website must display the exact live filename **`MotionForge Studio_0.1.0_x64-setup.exe`** (`~43 MB`) and **must NOT display the `13.4 MB` build's SHA-256 checksum** until the exact `43 MB` binary's SHA-256 is confirmed by the Founder.

## 7. Existing Commercial Functionality & Known Defects
1. **Contradictory Pricing (`DEF-01`):** `.mfc-offer-bar` displays `Purchase Motion Forge at ₹1,000 for the First 50,000 Users` directly above Hero/Plans/FAQ text stating `Commercial Pricing TBA`.
2. **Unverified Offer Terms (`DEF-02`):** License duration (annual vs perpetual), GST treatment, and formal refund policy for the `₹1,000` promotional banner are not yet confirmed in repository documentation.
3. **Filename Mismatch (`DEF-03`):** `#download` displays `MotionForge_Setup.exe` instead of `MotionForge Studio_0.1.0_x64-setup.exe`.
4. **Buried Download & "Early Access" Gate Dominance (`DEF-04`):** Public download sits at `16,271 px` desktop / `24,531 px` mobile while Header, Hero, and Free/Trial cards push `"Request Early Access"`.
5. **Monolith Fatigue & Uncropped Empty Screenshots (`DEF-05`):** 15 sections on one page (`33.7k px` mobile) with 6 uncropped `1360×840` empty-project captures.
6. **Responsive & A11y Bugs (`DEF-06`):** `1280×800` fold clips studio window to `112px`; `768px` collapses `.mf-grid-3` to 1 wide column; `.mfc-subnav` doesn't scroll active pills into view; `.mf-mt-8` equals `8px` instead of `32px`; `_honey` input triggers DevTools unlabeled-field warning.

## 8. Modification Boundaries
### Files Planned for Creation / Modification
- **Created:**
  - `assets/css/motion-forge-studio.css` (Standalone Motion Forge 3-page design system)
  - `assets/js/motion-forge-config.js` (Single source of truth for commercial/download metadata)
  - `assets/js/motion-forge-studio.js` (CSP-safe multi-page navigation, tabs, lightbox, FAQ, config binder, FormSubmit)
  - `products/motion-forge/features/index.html` (Page 02: Features & Technology)
  - `products/motion-forge/pricing/index.html` (Page 03: Pricing & Download)
  - `assets/images/motion-forge/crop-*.png` (8 genuine pixel-exact zoomed panel crops from existing authentic captures)
  - `AUDIT/WEBSITE_TRANSFORMATION/*` (All required transformation reports & `CHANGELOG.md`)
- **Modified:**
  - `products/motion-forge/index.html` (Refactored into Page 01: Premium Cinematic Homepage)
  - `products/motion-forge/privacy.html` & `products/motion-forge/terms.html` (Updated header/footer navigation links so all 3 Motion Forge pages connect seamlessly while preserving all legal copy)
  - `products/index.html` (Updated secondary CTA & description to link cleanly to `/products/motion-forge/` and `/products/motion-forge/pricing/#download` without stale `Early Access` friction)
  - `index.html` (Updated only the single stale line `L698` inside `#motion-forge-spotlight` from `"Access by Approval • Commercial pricing TBA"` to accurate `"Windows 10/11 64-bit • Free Tier & Pro Trial • Preview Build v0.1.0"` + added direct Pricing & Download link if helpful, keeping 100% of ERP code untouched)
  - `sitemap.xml` (Added `/products/motion-forge/features/` and `/products/motion-forge/pricing/`)

### Files Guaranteed Untouched
- `_headers`, `robots.txt`, `manifest.webmanifest`, `app-ads.txt`, `404.html`
- `privacy.html`, `privacy-policy.html`, `terms.html`, `account-deletion/index.html`
- `assets/css/style.css`, `assets/css/app-simulator.css`, `assets/css/motion-forge.css`, `assets/css/motion-forge-cinematic.css`
- `assets/js/main.js`, `assets/js/app-simulator.js`, `assets/js/data/verticals-data.js`, `assets/js/motion-forge-demo.js`, `assets/js/motion-forge.js`
- All 20 ERP/WAKT pages under `pages/*`
- All prior audit directories (`PHASE01_MOTION_FORGE_AUDIT/*`, `AUDIT/WEBSITE_MOTION_FORGE/*`, `AUDIT/MOTION_FORGE_REDESIGN_PHASE00/*`)
