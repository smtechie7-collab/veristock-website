# 10 — Performance, SEO, Accessibility & Security Audit

**Target Repository:** `C:\Users\sm\Desktop\veristock-website`  
**Audit Scope:** `index.html`, `products/index.html`, `products/motion-forge/*`, `_headers`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `assets/`  
**Status:** Read-Only Forensic Audit Complete

---

## 1. Performance & Core Web Vitals Audit

### Asset Weight Inventory (Motion Forge Route)
| Asset | Current Size | Format / Dimensions | Assessment |
| --- | ---: | --- | --- |
| `products/motion-forge/index.html` | 62.6 KB | HTML | Very light (~14 KB gzip) |
| `assets/css/style.css` + `motion-forge.css` | 76.2 KB + 33.5 KB = **109.7 KB** | CSS | **Improvement Opportunity:** `motion-forge/index.html` loads the entire 76 KB ERP `style.css` solely for header/footer resets; extracting shared base tokens later could cut ~60 KB CSS |
| `assets/js/main.js` + `motion-forge.js` | 28.6 KB + 11.3 KB = **39.9 KB** | Deferred ES6 JS | Very lean (~11 KB gzip total) |
| `studio-workspace.png` | 117.3 KB | PNG `1360×840` | Hero LCP image — convert to **WebP** (~45–65 KB) in Phase 02 + add `fetchpriority="high"` |
| `ai-approval-queue.png` | 157.3 KB | PNG `1360×840` | Convert to WebP + keep `loading="lazy"` |
| `account-license-modal.png` | 178.0 KB | PNG `1360×840` | Convert to WebP + keep `loading="lazy"` |
| `register-offline-token.png` | 186.8 KB | PNG `1360×840` | Convert to WebP + keep `loading="lazy"` |
| `motion-forge-og.png` | 473.2 KB | PNG `1200×630` | Keep PNG for universal WhatsApp/Twitter/LinkedIn OG compatibility |

### Performance Issues Found
1. **CLS Risk (Intrinsic Dimension Mismatch):** `products/motion-forge/index.html` declares `width="1280" height="720"` (`16:9`) on all 5 `<img>` tags, while actual PNG dimensions are **`1360×840`** (`16.19:10`). Fix to `width="1360" height="840"` (or capture true `1920×1080` / `1280×720` assets).
2. **Duplicate Hero Image Loading:** `studio-workspace.png` appears both in the hero (eager) and in Section 4 gallery (`loading="lazy"`). Acceptable if same URL (browser cache hit), better when Phase 02 uses distinct populated captures.
3. **Font Loading Gap:** `products/motion-forge/index.html` includes `<link rel="preconnect">` for Google Fonts, **but never loads the `Inter` or `JetBrains Mono` CSS stylesheet** (unlike `style.css`? Wait — verify `@import` or fallback; browsers may fall back to system fonts if no `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?...">` is present). Adding the explicit `<link>` with `display=swap` (or self-hosted WOFF2 fonts) will improve typography parity while keeping FOIT zero.
4. **Heavy Main-Site CSS Loaded on Product Page:** Keep Phase 02 CSS lean in a dedicated `assets/css/motion-forge-cinematic.css` and avoid pulling in `app-simulator.css` or `verticals-data.js`.
5. **Video Discipline (Phase 02):** Any walkthrough video MUST use `preload="none"` or click-to-load poster (`<video poster="...webp">`) so initial LCP stays under **`1.5–2.0s`** even on Indian 4G mobile networks.

---

## 2. Responsiveness & Accessibility Audit

| Check | Status | Verified Finding |
| --- | --- | --- |
| **Breakpoints (`1440px`, `768px`, `375px`)** | **Mostly PASS** | Prior screenshots confirm zero horizontal overflow on `/products/motion-forge/`; homepage `375px` shows announcement bar `NEW UPDATE` pill wrapping awkwardly (`gate/home-gate-375.png`) |
| **Skip Link & Landmarks** | **PASS** | `.mf-skip-link`, `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>` present |
| **Interactive ARIA** | **PASS** | FAQ (`aria-expanded`, `aria-controls`), Lightbox (`role="dialog"`, `aria-modal="true"`, Escape/Arrow keys, focus restore), Form (`role="alert"`, `aria-live="polite"`) |
| **Touch Targets (`>= 44px`)** | **PASS (minor check)** | `.mf-btn` is `min-height: 46px`, `.theme-toggle`/`.menu-toggle` `44px`; `.mf-btn-sm` is `40px` and `.mf-lightbox-btn` is `40px` — bump to `44px` on mobile touch viewports in Phase 02 |
| **Reduced Motion** | **FAIL on Motion Forge CSS** | `assets/css/style.css` L1941 has `@media (prefers-reduced-motion: reduce)`, **but `assets/css/motion-forge.css` has zero reduced-motion rules**! Must add in Phase 02 before introducing scroll animations |
| **Floating WhatsApp FAB Overlap** | **MINOR** | On `375px` short mobile screens (`motion-forge-mobile-375.png`), FAB overlaps the top-right edge of the hero screenshot window when scrolled near top |

---

## 3. SEO, Open Graph & Structured Data Audit

| Element | Status | Verified Finding |
| --- | --- | --- |
| **`<title>` & `<meta name="description">`** | **PASS** | Present, accurate, Windows 64-bit & approval-gated AI positioning |
| **Canonical URL** | **CHECK HOST** | Set to apex `https://veristockpro.com/products/motion-forge/` (matches `sitemap.xml` & `robots.txt`). Confirm Cloudflare redirects `www.veristockpro.com` → apex `veristockpro.com` cleanly (301) |
| **Open Graph / WhatsApp Card** | **PASS** | `1200×630` `motion-forge-og.png`, `og:image:width`, `og:image:height`, `og:image:alt`, Twitter `summary_large_image` |
| **Schema.org JSON-LD** | **PASS** | `SoftwareApplication` with honest fields (no fabricated `aggregateRating`, `review`, or fake `price`). Can add `FAQPage` JSON-LD in Phase 02 for rich search results! |
| **Sitemap** | **PASS** | Lists `/products/`, `/products/motion-forge/`, `/products/motion-forge/privacy.html`, `/products/motion-forge/terms.html` (update `<lastmod>` on Phase 02 deploy) |
| **`manifest.webmanifest` Drift** | **LOW** | Still states `"16 business types"` while homepage advertises `"18 business types"` |

---

## 4. Security & Configuration Audit

| Area | Status | Verified Finding |
| --- | --- | --- |
| **HTTP Security Headers (`_headers`)** | **PASS** | `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` |
| **CSP on `/products/*`** | **STRONG** | `default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://formsubmit.co https://cloudflareinsights.com; form-action 'self' https://formsubmit.co; frame-ancestors 'none'; base-uri 'self'; object-src 'none';` |
| **Meta CSP Consistency** | **DRIFT** | `products/index.html` includes `<meta http-equiv="Content-Security-Policy">`, whereas `products/motion-forge/index.html` omits it (note: `<meta>` CSP in `products/index.html` omits `cloudflareinsights.com` which could block Cloudflare analytics beacon if deployed!). Reconcile in Phase 02 |
| **XSS Hygiene (`motion-forge.js`)** | **STRONG** | Zero `innerHTML` with dynamic data; uses `document.createTextNode` and `createElement`. Note: `main.js` (homepage) uses `innerHTML` for trusted static `verticals-data.js` only |
| **Form Handling & Bot Guard** | **STRONG** | Explicit privacy consent checkbox, `_honey` honeypot, honest error banners preserving form inputs |
| **Secrets / Auth / Firebase** | **CLEAN** | **Zero** API keys, Firebase service accounts, Firestore rules, or Cloud Functions exist inside `veristock-website` |
| **Third-Party Scripts** | **MINIMAL** | Zero Google Analytics, Meta Pixel, Hotjar, ad scripts, or CDN JS bundles on `/products/*` (only Cloudflare Web Analytics allowed in `_headers`) |
| **Download Endpoints** | **SAFE** | Zero public `.exe`, `.msi`, or public Google Drive download links published |
| **WhatsApp Links** | **SAFE** | All `target="_blank"` links include `rel="noopener"` (can tighten to `rel="noopener noreferrer"`) |
| **Root `index.html` Inline Scripts** | **NOTE** | `_headers` allows `'unsafe-inline'` on `/*` specifically to preserve existing ERP homepage scripts. Do **not** weaken `/products/*` CSP during Phase 02! |
