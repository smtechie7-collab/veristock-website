# Phase 01A — Report 01: Existing Website Architecture Audit

**Website Root:** `C:\Users\sm\Desktop\veristock-website`  
**Git Baseline (Read-Only):** branch `main`, HEAD `a7b378f`, remote `origin https://github.com/smtechie7-collab/veristock-website.git`  
**Audit Date:** 2026-12-30  
**Mode:** Strictly Read-Only Discovery (**zero** edits to existing files, **zero** Git operations)

## 1. Confirmed Technology Stack
- **Frontend Framework:** **NONE** — Pure Vanilla HTML5, CSS3, and ES6 JavaScript.
- **Build Tools / Package Managers:** **NONE** (`package.json`, Webpack, Vite, React, Next.js, TailwindCSS do **not** exist).
- **Architectural Mandate:** [AGENTS.md](file:///C:/Users/sm/Desktop/veristock-website/AGENTS.md) Section 1.1 explicitly **forbids** introducing React, Next.js, Vue, Angular, Svelte, TailwindCSS, Bootstrap, jQuery, or bundlers unless explicitly instructed by the Founder.
- **Backend / Database / Auth:** **NONE** inside `veristock-website` (pure static site).
- **Hosting & Deployment:** Static HTML hosting (GitHub Pages / Cloudflare Pages documented in [README.md](file:///C:/Users/sm/Desktop/veristock-website/README.md)); official domain `https://veristockpro.com`.
- **PWA / SEO Files:** [manifest.webmanifest](file:///C:/Users/sm/Desktop/veristock-website/manifest.webmanifest), [robots.txt](file:///C:/Users/sm/Desktop/veristock-website/robots.txt), [sitemap.xml](file:///C:/Users/sm/Desktop/veristock-website/sitemap.xml), [app-ads.txt](file:///C:/Users/sm/Desktop/veristock-website/app-ads.txt), [404.html](file:///C:/Users/sm/Desktop/veristock-website/404.html).

## 2. Complete HTML Page Inventory (28 HTML Files)
- **Root (5):** `index.html` (203.3 KB), `404.html` (3.6 KB), `privacy.html` (34.3 KB), `privacy-policy.html` (34.4 KB), `terms.html` (16.6 KB)
- **Account Deletion (1):** `account-deletion/index.html` (12.4 KB)
- **Pages (22):**
  - Core: `pages/features/index.html` (60.3 KB), `pages/support/index.html` (26.9 KB), `pages/resellers/index.html` (31.7 KB), `pages/other-products/index.html` (19.0 KB — WAKT & WAKT Companion), `pages/wakt-privacy/index.html` (18.3 KB), `pages/connect/index.html` (28.2 KB)
  - Redirect/Portal: `pages/ca-portal/index.html` (35.7 KB — redirects to `https://veristock-ad58d.web.app`), `pages/ca-portal/privacy.html`, `pages/ca-portal/terms.html`
  - Duplicate Legal: `pages/privacy-policy/index.html` (34.7 KB), `pages/terms/index.html` (11.4 KB)
  - Verticals (11): `clinic`, `crystal-agate`, `electronics`, `garments`, `manufacturing`, `mobile-shop`, `pharmacy`, `repair-workshop`, `restaurant`, `trust-institute`, `wholesale-distribution`

## 3. Static Assets Inventory
- **CSS:** `assets/css/style.css` (3,355 lines), `assets/css/app-simulator.css`
- **JS:** `assets/js/main.js` (741 lines), `assets/js/app-simulator.js`, `assets/js/data/verticals-data.js`
- **Images:** `assets/images/logo.svg`, `og-preview.png`, `screenshot-billing.png`, `screenshot-repairs.png`

## 4. Proposed Multi-Product Routing (Zero-Framework Compatible)
Using directory-based static routes matching existing conventions:
- `/products/` → `products/index.html` (hub linking VeriStock Pro ERP, **Motion Forge**, and WAKT)
- `/products/motion-forge/` → `products/motion-forge/index.html` (canonical QR-ready landing page)
- `/pages/other-products/` → **preserved untouched** for existing WAKT links & SEO
- Modular assets: `assets/css/motion-forge.css`, `assets/js/motion-forge.js`, `assets/images/motion-forge/` (completely decoupled so future products plug into `/products/<slug>/` without editing VeriStock ERP styles).

## 5. Findings Table

| Finding ID | Severity | File Path | Evidence | Impact | Recommended Solution | Dependencies | Verification Method |
|---|---|---|---|---|---|---|---|
| `ARCH-01` | P2 | `C:\Users\sm\Desktop\veristock-website\sitemap.xml` | Lists 21 URLs; omits `/products/`, `/products/motion-forge/`, and some duplicate/legal routes | Search engines & social crawlers will not discover new product pages automatically | Add `<url>` entries for `/products/` and `/products/motion-forge/` during Phase 01B | Phase 01B pages created | Validate XML syntax + check `<loc>` URLs |
| `ARCH-02` | P2 | `C:\Users\sm\Desktop\veristock-website\index.html`, `pages/other-products/index.html` | Navigation has no unified top-level `Products` link; WAKT sits under `pages/other-products/` | Multi-product discoverability is fragmented | Add clean `Products` link pointing to `/products/` across primary header/footer while keeping `/pages/other-products/` alive | Founder IA approval | Click-through check across desktop & mobile nav |
| `ARCH-03` | P2 | `privacy.html`, `privacy-policy.html`, `pages/privacy-policy/index.html` | Three separate copies of the VeriStock privacy policy (~34 KB each) and two copies of Terms | Policy updates drift easily across copies | Preserve all existing URLs (per `AGENTS.md` compliance rule); document canonical policy source before Motion Forge adds its own `/products/motion-forge/` privacy notice | Legal review | Confirm all compliance links resolve 200 |
| `ARCH-04` | P3 | `C:\Users\sm\Desktop\veristock-website\index.html` | Single HTML file is 203.3 KB (3,125 lines) | Slow initial parse on low-end mobile networks | Keep Motion Forge strictly in its own lightweight `/products/motion-forge/` page with dedicated CSS/JS; do not bloat `index.html` | None | Check byte size & load time |
| `ARCH-05` | P3 | `C:\Users\sm\Desktop\veristock-website\404.html` | Uses relative `assets/css/style.css` and `index.html` links | On nested missing URLs (e.g. `/products/unknown`), relative paths break styling/links | Consider root-relative `/assets/css/style.css` and `/` links if deployed at domain root | Hosting root confirmation | Test 404 on nested path |
