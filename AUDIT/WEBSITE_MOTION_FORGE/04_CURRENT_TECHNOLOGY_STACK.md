# 04 — Current Technology Stack

**Website Repository:** `C:\Users\sm\Desktop\veristock-website`  
**Motion Forge Desktop Repository:** `C:\Users\sm\Desktop\MotionForge` (inspected separately for factual accuracy)  
**Audit Date:** 2026-12-31

---

## 1. VeriStock Pro Website Stack (`veristock-website`)

| Layer | Technology | Version / Detail | Evidence |
| --- | --- | --- | --- |
| **Markup** | HTML5 | Semantic static pages, Schema.org JSON-LD, Open Graph, Twitter Card | `index.html`, `products/motion-forge/index.html` |
| **Styling** | Vanilla CSS3 | Custom properties (CSS tokens), Flexbox/Grid, `backdrop-filter`, CSS transitions | `assets/css/style.css`, `assets/css/motion-forge.css` |
| **Scripting** | Vanilla ES6 JavaScript | IIFE modular pattern, `async/await` `fetch`, `IntersectionObserver`, `requestAnimationFrame` | `assets/js/main.js`, `assets/js/motion-forge.js` |
| **Frameworks** | **None** | Zero React / Next.js / Vue / Angular / Svelte / Tailwind / Bootstrap / jQuery | Verified no `package.json`; prohibited by `AGENTS.md` §1.1 |
| **Build Tool / Bundler** | **None** | Zero Vite / Webpack / Rollup / Parcel / PostCSS | Direct file serving |
| **Package Dependencies** | **0 npm dependencies** | Host has Node `v24.19.0` & npm `11.17.0`, unused by site | Verified via directory listing |
| **Typography** | `Inter` + `JetBrains Mono` (referenced) | Declared in CSS stacks; Google Fonts preconnected (note: explicit CSS2 `<link>` missing on `products/motion-forge/index.html`) | `AGENTS.md` §2.2, `products/motion-forge/index.html` |
| **Icons / Brand Marks** | Inline SVG + standalone SVG | Crisp vector brand shields & Lucide-style stroke icons | `logo.svg`, `motion-forge-logo.svg` |
| **Forms / Relay** | FormSubmit.co AJAX endpoint | `POST https://formsubmit.co/ajax/smtechie7@gmail.com` | `assets/js/main.js`, `assets/js/motion-forge.js` |
| **Sales / Contact** | WhatsApp deep links | `https://wa.me/919925811505?text=...` | `products/motion-forge/index.html` |
| **Hosting & CDN** | Cloudflare Pages | Static HTML preset + `_headers` rules + `cloudflareinsights.com` allowed in CSP | `README.md`, `_headers` |
| **SEO / Discovery** | `sitemap.xml`, `robots.txt`, JSON-LD, OG PNG | `SoftwareApplication` schema (no fake prices/ratings) | Root files + `<head>` |
| **Security Policy** | HTTP Headers (`_headers`) | Strict CSP on `/products/*` (`script-src 'self'`, `style-src 'self' https://fonts.googleapis.com`, **no `'unsafe-inline'`**) | `_headers` L9–10 |

---

## 2. Motion Forge Desktop Application Stack (Verified Separately for Accurate Website Copy)

From `C:\Users\sm\Desktop\MotionForge`:

| Layer | Technology | Evidence |
| --- | --- | --- |
| **Desktop Shell** | **Tauri v2** (`@tauri-apps/api` `2.13.0`, `@tauri-apps/cli` `2.13.1`, `@tauri-apps/plugin-dialog` `2.9.0`) | `frontend/package.json`, `frontend/src-tauri/tauri.conf.json` |
| **Desktop Frontend UI** | **React `19.3.1` + TypeScript `5.9.3` + Vite `8.4.3`** | `frontend/package.json` |
| **Desktop Theme Tokens** | Obsidian dark studio (`#0a0c10` → `#1f2634`) + luminous teal-cyan (`#14b8a6` / `#2dd4bf` / `#06b6d4`) + amber (`#f59e0b`) | `frontend/src/styles/tokens.css` |
| **Core Backend Engine** | **Rust workspace** — 7 crates (`motionforge_app`, `motionforge_audio`, `motionforge_cli`, `motionforge_compositor`, `motionforge_media`, `motionforge_time`, `motionforge_timeline`) | `crates/` directory |
| **Media Engine** | Bundled FFmpeg/FFprobe (`avcodec-61`, `avformat-61`, `avfilter-10`, `avutil-59`, `swscale-8`, `swresample-5`, LGPLv3 license text) | `frontend/src-tauri/tauri.conf.json` |
| **MCP / Agent Binary** | Bundled `motionforge.exe` (`motionforge mcp --scratch-dir ...`) implementing zero-dependency JSON-RPC 2.0 MCP `2024-11-05` over `stdio` | `crates/motionforge_cli/src/mcp_server.rs` |
| **Live Bridge** | In-process Rust HTTP loopback server (`127.0.0.1:0`) with 256-bit `X-MF-Token`, Windows `icacls` current-user ACL, and SSE `GET /events` | `frontend/src-tauri/src/live_bridge.rs` |
| **Packaging** | Windows NSIS (`currentUser` install mode, WebView2 `downloadBootstrapper`, LZMA compression), product version `0.1.0` | `frontend/src-tauri/tauri.conf.json` |
| **Cloud Licensing** | Firebase Auth (`motionforge-studio-prod`), Firestore, Cloud Functions (`asia-south1`), Ed25519 verify-only (`mf-prod-k1`), Windows DPAPI, `MFREV1` revocations | `products/motion-forge/privacy.html` & `terms.html` |

---

## 3. Critical Color-Token Harmonization Finding

Notice the slight visual token mismatch between VeriStock Pro (`AGENTS.md`) and Motion Forge (`frontend/src/styles/tokens.css`):
- **VeriStock Pro ERP:** Cobalt `#1A56DB` + Gold `#F59E0B` on `#0A0A0F`
- **Motion Forge Studio:** Teal-Cyan `#14B8A6` / `#2DD4BF` / `#06B6D4` + Amber `#F59E0B` on `#0A0C10` / `#11151D`
- **Existing `motion-forge.css`:** Already bridges both well using `#07090F`, `#0D111A`, `#111622`, primary cobalt `#3B82F6`/`#1A56DB`, and studio teal `#14B8A6`.
- **Recommendation:** In Phase 02, align the cinematic Motion Forge canvas closer to Motion Forge's real obsidian `#0A0C10` + teal-cyan `#2DD4BF`/`#06B6D4` + subtle cobalt `#1A56DB` ecosystem accents + amber `#F59E0B` warning/approval states so the website seamlessly matches the actual desktop app UI.

---

## 4. CSP & Static-Site Constraints Shaping Phase 02 Architecture

Because `_headers` enforces **strict CSP without `'unsafe-inline'`** on `/products/*`:
1. **No inline `<script>` tags** (JSON-LD `<script type="application/ld+json">` is allowed as data, not executed JS).
2. **No inline `style="..."` attributes** in HTML or JS-generated DOM — use CSS classes and CSS custom properties toggled via `classList` or `CSSStyleDeclaration` methods where allowed (note: strict `style-src 'self'` blocks inline `style=""` attributes and `element.style.*` in some browsers — prefer pure CSS class toggling or `data-*` attributes + stylesheets, or verify in headless Chrome!).
3. **No external CDN JS/CSS** (e.g., no `unpkg.com` or `cdn.jsdelivr.net` GSAP/Framer scripts) — any chosen library would have to be self-hosted, increasing bundle size and violating `AGENTS.md` unless explicitly approved.
4. **No external HTTPS images on `/products/*`** (`img-src 'self' data:`) — all screenshots, thumbnails, posters, and videos MUST be self-hosted under `assets/images/motion-forge/` or `assets/media/motion-forge/`.
