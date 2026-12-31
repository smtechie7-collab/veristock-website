# 01 — Website Source Discovery

**Project:** VeriStock Pro Website — Product: Motion Forge  
**Phase:** 01 — Forensic Discovery (Discovery Only — Implementation Not Authorized)  
**Audit Date:** 2026-12-31  
**Authority:** Founder  
**Status:** Verified from local filesystem & Git history

---

## 1. Exact Project Root & Sibling Desktop Repositories

| Item | Verified Absolute Path | Notes |
| --- | --- | --- |
| **Website Repository Root** | `C:\Users\sm\Desktop\veristock-website` | Git branch `main`, HEAD `fe3303b` |
| **Motion Forge Desktop App Root** | `C:\Users\sm\Desktop\MotionForge` | Separate Tauri v2 + React 19 + Rust workspace inspected read-only for AI integration feasibility |
| **Prior Website Audit Folder** | `C:\Users\sm\Desktop\veristock-website\PHASE01_MOTION_FORGE_AUDIT` | Existing Phase 01 audit docs & screenshots (dated 2026-12-30) |
| **This Discovery Audit Folder** | `C:\Users\sm\Desktop\veristock-website\AUDIT\WEBSITE_MOTION_FORGE` | Created strictly for Phase 01 forensic discovery deliverables |

---

## 2. Runtime & Toolchain Verification

| Tool / Config | Verified Value | Evidence |
| --- | --- | --- |
| **OS** | Windows | PowerShell 5.1 shell environment |
| **Node.js (Host Machine)** | `v24.19.0` | Installed globally; **not required** to build/serve the website |
| **npm (Host Machine)** | `11.17.0` | Installed globally; **no `package.json` exists** in `veristock-website` |
| **Package Manager / Build Step** | **None (Zero-Build Static Site)** | No `package.json`, `package-lock.json`, `pnpm-lock.yaml`, `vite.config.*`, `next.config.*`, `webpack.config.*`, or `tsconfig.json` |
| **Frontend Framework** | **None — Pure Vanilla HTML5, CSS3, ES6 JavaScript** | Verified by directory listing & governed by `AGENTS.md` §1.1 |
| **Backend Architecture** | **None in this repo** | Static files hosted on Cloudflare Pages; external services used: FormSubmit (`https://formsubmit.co/ajax/smtechie7@gmail.com`) and WhatsApp deep links (`https://wa.me/919925811505`) |
| **Hosting & Deployment** | Cloudflare Pages (static HTML preset, no build command) | Documented in `README.md`; `_headers` file present at repo root |

---

## 3. Git History & Branch Topology

- **Current Branch:** `main` (clean working tree at audit start)
- **Remote Branches:** `origin/main`, `origin/cloudflare/workers-autoconfig`, `origin/copilot/build-official-website`, `origin/copilot/veristock-pro-website`
- **Recent Commits:**
  - `fe3303b` — Update Motion Forge page for v0.1.0 Internal Preview — Access by Approval (`products/motion-forge/index.html`)
  - `382a22a` — motionfordge (added `products/motion-forge/privacy.html`, `terms.html`, `_headers`, `sitemap.xml`, updated `motion-forge.css` & `index.html`)
  - `90a69e8` — motionforge gate (added `motion-forge-logo.svg`, `.mf-brand-gate` stacked badge in `index.html`, inline gate in `products/` pages, `gate/` and `live/` screenshots)
  - `424051e` — motion fordge update (initial multi-product hub, Motion Forge page, `motion-forge.css`, `motion-forge.js`, 4 PNG captures + OG image)
  - `a7b378f` — policy adds updated

---

## 4. Complete Website Directory & Routing Map

Routing is **filesystem-based static HTML routing** served directly by Cloudflare Pages:

| Route / Path | File | Size (Bytes) | Purpose |
| --- | --- | ---: | --- |
| `/` | `index.html` | 209,023 | Main VeriStock Pro ERP landing page (3,135 lines) |
| `/404.html` | `404.html` | 3,701 | Custom 404 page |
| `/products/` | `products/index.html` | 15,945 | Multi-Product Hub (Motion Forge featured + ERP + WAKT) |
| `/products/motion-forge/` | `products/motion-forge/index.html` | 62,597 | Existing Motion Forge product gate (978 lines) |
| `/products/motion-forge/privacy.html` | `products/motion-forge/privacy.html` | 11,332 | Motion Forge Privacy Policy |
| `/products/motion-forge/terms.html` | `products/motion-forge/terms.html` | 9,586 | Motion Forge Terms & Licensing Policy |
| `/account-deletion/` | `account-deletion/index.html` | 12,731 | Google Play cloud account deletion portal |
| `/privacy.html`, `/privacy-policy.html` | Root HTML files | 35,117 / 35,180 | VeriStock Pro ERP privacy disclosures |
| `/terms.html` | `terms.html` | 16,996 | VeriStock Pro ERP terms |
| `/pages/*` | 19 subdirectories | varies | Vertical pages (`mobile-shop`, `pharmacy`, `clinic`, `restaurant`, `repair-workshop`, `garments`, `manufacturing`, `electronics`, `wholesale-distribution`, `trust-institute`, `crystal-agate`), `connect`, `features`, `resellers`, `support`, `other-products`, `wakt-privacy`, `ca-portal`, `privacy-policy`, `terms` |

### Stylesheets (`assets/css/`)
- `assets/css/style.css` — 76,161 bytes (3,440 lines) — Global design system, homepage, `.mf-brand-gate`, `.reveal`, `@keyframes`
- `assets/css/app-simulator.css` — 50,466 bytes — Interactive Android phone simulator on homepage
- `assets/css/motion-forge.css` — 33,503 bytes (1,581 lines) — Scoped `.mf-page` dark/light studio styles for `/products/*`

### JavaScript (`assets/js/`)
- `assets/js/main.js` — 28,568 bytes (746 lines) — Theme toggle, header scroll glass, mobile menu, carousel, FAQ, FormSubmit forms, `IntersectionObserver` scroll reveal, verticals hub, scroll progress bar, stat counters
- `assets/js/app-simulator.js` — 137,113 bytes — Homepage interactive Android POS simulator
- `assets/js/data/verticals-data.js` — 83,156 bytes — 18 vertical dataset
- `assets/js/motion-forge.js` — 11,291 bytes (297 lines) — Default dark theme, accessible FAQ accordion, screenshot lightbox modal, FormSubmit Early Access handler with honeypot & honest error UI, copy-link utility

### Images (`assets/images/`)
| Asset Path | Size (Bytes) | Dimensions | Format |
| --- | ---: | --- | --- |
| `logo.svg` | 945 | Vector | SVG |
| `og-preview.png` | 505,098 | `1024×1024` | PNG |
| `screenshot-billing.png` | 373,467 | `1024×1024` | PNG |
| `screenshot-repairs.png` | 453,282 | `1024×1024` | PNG |
| `motion-forge/motion-forge-logo.svg` | 992 | Vector | SVG |
| `motion-forge/motion-forge-og.png` | 473,205 | `1200×630` | PNG |
| `motion-forge/studio-workspace.png` | 117,289 | `1360×840` | PNG |
| `motion-forge/ai-approval-queue.png` | 157,257 | `1360×840` | PNG |
| `motion-forge/account-license-modal.png` | 177,993 | `1360×840` | PNG |
| `motion-forge/register-offline-token.png` | 186,765 | `1360×840` | PNG |

---

## 5. Framework Determination & Architectural Recommendation

- **Verified Fact:** The website does **not** use React, Next.js, Vue, Vite, TypeScript, Tailwind CSS, or Node.js at runtime/build time. It is strictly **Pure Vanilla HTML5, CSS3, and ES6 JavaScript** governed by `AGENTS.md` §1.1 ("Zero-Framework Philosophy") and §5.1 ("NEVER add npm dependencies, build scripts, or Webpack/Vite bundlers to this static repository unless explicitly instructed").
- **Recommendation (Phase 02):** Keep the upgraded Motion Forge page inside the existing **zero-framework static architecture** (`products/motion-forge/index.html`, modular CSS under `assets/css/motion-forge.css` or an added `assets/css/motion-forge-cinematic.css`, and modular ES6 JS under `assets/js/motion-forge.js` + optional `assets/js/motion-forge-demo.js`). Do **not** migrate the site to Next.js/React or introduce a separate repo; that would violate `AGENTS.md`, break Cloudflare Pages zero-build deployment, and create unnecessary maintenance risk.

---

## 6. Key Configuration & Environment Findings

- **Environment variables:** None in `veristock-website` (pure static site).
- **SEO / PWA files:** `robots.txt` (points to `https://veristockpro.com/sitemap.xml`), `sitemap.xml` (lists `/products/`, `/products/motion-forge/`, `/products/motion-forge/privacy.html`, `/products/motion-forge/terms.html`), `manifest.webmanifest` (still references "16 business types" — outdated vs homepage's "18 business types"), `app-ads.txt` (root AdMob verification).
- **Security Headers:** `_headers` configures `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and strict CSP without `'unsafe-inline'` specifically for `/products/*`.
- **Note on External Fonts:** `style.css` / pages preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`, but `products/motion-forge/index.html` relies on `style.css` for font loading (no explicit `<link href="https://fonts.googleapis.com/css2?...">` verified inside `products/motion-forge/index.html`).
