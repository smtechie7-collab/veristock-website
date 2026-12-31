# 01 — REPOSITORY ARCHITECTURE AUDIT (GATE 00-A)

- **Repository Path:** `C:\Users\sm\Desktop\veristock-website`
- **Git Branch & Commit:** `main` @ `f94eba483a6aa84f594dd11236d189b0dccdf251`
- **Hosting Platform:** Cloudflare Pages (verified via live HTTP headers `Server: cloudflare`, `CF-RAY`, `_headers`)
- **Framework Stack:** Zero-Framework Pure Static HTML5 + CSS3 + Vanilla ES6 JavaScript (`AGENTS.md` §1.1)

---

## 1. Complete Repository Structure

```text
C:\Users\sm\Desktop\veristock-website\
├── _headers                                  (1,070 B)  Cloudflare Pages HTTP security & CSP rules
├── index.html                                (211,912 B) VeriStock Pro ERP main homepage + Motion Forge gate & spotlight
├── 404.html                                  (3,701 B)  Custom 404 fallback page
├── manifest.webmanifest                      (646 B)    Web App Manifest
├── robots.txt                                (70 B)     Crawler directives + sitemap pointer
├── sitemap.xml                               (4,658 B)  25 canonical URLs (includes /products/ & /products/motion-forge/*)
├── app-ads.txt                               (59 B)     AdMob publisher verification for Android apps
├── privacy.html / privacy-policy.html        (35.1 KB)  VeriStock Pro ERP Privacy Policy (Google Play compliance)
├── terms.html                                (17.0 KB)  VeriStock Pro ERP Terms & Conditions
├── account-deletion/index.html               (12.7 KB)  Google Play mandatory Account Deletion Portal
├── AGENTS.md                                 (10.8 KB)  Mandatory developer & AI architectural rules
├── AI_WEBSITE_CONTEXT.md                     (16.0 KB)  Historical VeriStock Pro context notes
├── products/                                            ── MULTI-PRODUCT CATALOG & MOTION FORGE ──
│   ├── index.html                            (16,030 B) SM Technologies Products Hub (Motion Forge, ERP, WAKT)
│   └── motion-forge/
│       ├── index.html                        (110,998 B / 1,731 lines) Motion Forge 12-chapter product page
│       ├── privacy.html                      (11,367 B / 141 lines)    Motion Forge Desktop Privacy Policy
│       └── terms.html                        (9,613 B / 133 lines)     Motion Forge Terms & Licensing Policy
├── assets/
│   ├── css/
│   │   ├── style.css                         (81,170 B / 3,663 lines) Global VeriStock ERP styles + MF homepage spotlight
│   │   ├── app-simulator.css                 (50,466 B) ERP interactive phone simulator styles (homepage only)
│   │   ├── motion-forge.css                  (33,746 B / 1,590 lines) Shared Products Hub + Motion Forge base components
│   │   └── motion-forge-cinematic.css        (39,867 B / 1,704 lines) Phase 02 cinematic dark tokens, chapters, demo, download
│   ├── js/
│   │   ├── main.js                           (28,568 B / 746 lines)   Global theme toggle, mobile nav, ERP forms/carousel
│   │   ├── app-simulator.js                  (137,113 B)              ERP phone mockup simulator (homepage only)
│   │   ├── data/verticals-data.js            (83,156 B)               ERP 18-vertical dataset (homepage only)
│   │   ├── motion-forge.js                   (17,436 B / 467 lines)   MF dark default, FAQ, lightbox, FormSubmit, tour, spy
│   │   └── motion-forge-demo.js              (13,086 B / 337 lines)   7-step interactive MCP AI approval simulation
│   └── images/
│       ├── logo.svg, og-preview.png, screenshot-billing.png, screenshot-repairs.png
│       └── motion-forge/                     (22 files: 1 SVG, 5 PNGs, 16 WebPs — 1,929.7 KB total; 746.1 KB active WebP/SVG)
├── pages/                                    20 VeriStock Pro ERP vertical, compliance, reseller, support & WAKT sub-routes
├── docs/archive/                             Historical ERP multi-user markdown archives
├── PHASE01_MOTION_FORGE_AUDIT/               Phase 01 discovery & baseline QA reports + screenshots
└── AUDIT/
    ├── WEBSITE_MOTION_FORGE/                 Phase 02 & download/contact update audit logs
    └── MOTION_FORGE_REDESIGN_PHASE00/        (THIS AUDIT — read-only Phase 00 deliverables & viewport captures)
```

**Zero Build Tooling Confirmed:** There is no `package.json`, `node_modules`, `wrangler.toml`, `_redirects`, `functions/` directory, Webpack/Vite bundler, or `.env` file anywhere in the repository.

---

## 2. Current Homepage & Product Routes

| Route URL | Backing File | Purpose | Inbound Links to Motion Forge |
| --- | --- | --- | --- |
| `/` | `index.html` | Flagship VeriStock Pro ERP homepage | 1. Header brand gate `#header-motion-forge-gate` (`L221-225`)<br>2. Mid-page `#motion-forge-spotlight` section (`L673-712`)<br>3. Footer link (`L3068`) |
| `/products/` | `products/index.html` | SM Technologies Digital Products Hub | Header inline gate (`L75`), Header CTA (`L108`), Featured Hub Card (`L144-165`), Footer (`L228`) |
| `/products/motion-forge/` | `products/motion-forge/index.html` | Primary Motion Forge single-page experience | Self (`aria-current="page"` on `.mf-inline-gate` at `L165`) |
| `/products/motion-forge/privacy.html` | `products/motion-forge/privacy.html` | Motion Forge Desktop Privacy Policy | Linked from MF footer (`L1657`), form consent (`L1540`), reqs table (`L1330`), header/footer nav |
| `/products/motion-forge/terms.html` | `products/motion-forge/terms.html` | Motion Forge Terms & Licensing Policy | Linked from MF footer (`L1658`), form consent (`L1540`), reqs table (`L1330`), header/footer nav |
| `/pages/other-products/` | `pages/other-products/index.html` | WAKT & WAKT Companion product page | Footer link `#footer-motion-forge` (`L354`) |
| `/pages/support/` | `pages/support/index.html` | Customer Support page | **Gap:** Links to `/products/` in nav, but has **no** dedicated Motion Forge support card or link |

---

## 3. HTML Page Structure (`products/motion-forge/index.html`)

The file is **1,731 lines (110,998 bytes)** structured as a single monolithic document:

1. **`<head>` (`L3-122`):**
   - `<meta http-equiv="Content-Security-Policy">` (`L6`) matching `/products/*` strict CSP (no `'unsafe-inline'`).
   - SEO meta tags, canonical (`https://veristockpro.com/products/motion-forge/`), Google Fonts `Inter` (400–800) + `JetBrains Mono` (500–700) (`L16`), Open Graph (`1200×630` `motion-forge-og.png`), Twitter Card (`summary_large_image`).
   - 3 CSS stylesheets: `style.css`, `motion-forge.css`, `motion-forge-cinematic.css` (`L37-39`).
   - 2 JSON-LD schemas: `SoftwareApplication` (`L43-72`, `softwareVersion: "0.1.0"`, honest fields without fake ratings/price) and `FAQPage` (`L75-121`, 5 Q&A items).
2. **Top Chrome (`L123-209`):**
   - Skip link (`.mf-skip-link`), fixed 3px scroll progress bar (`#mfc-playhead-bar`), Early Bird `₹1,000` offer bar (`.mfc-offer-bar`), sticky `.mf-header` (`VERISTOCK PRO` SVG + separator + `.mf-inline-gate` Motion Forge pill + 5 global nav links + theme toggle + `Request Early Access` CTA + mobile hamburger `#menu-toggle`).
3. **`<main id="main-content">` (`L211-1627`) — 15 `<section>` Blocks + Sticky Sub-Nav:**
   - `#hero` (`L213-267`): Breadcrumb, `v0.1.0` eyebrow, H1 (`AI creates. Humans control.`), subtitle, 2 anchor CTAs, meta line, Windows studio frame (`studio-workspace.webp`).
   - `.mfc-subnav` (`L270-286`): Sticky horizontal anchor strip with 12 jump links (`Overview`, `Workspace`, `AI Workflow`, `Timeline`, `VFX & Color`, `Audio DSP`, `Architecture`, `Plans`, `Download`, `Team`, `FAQ`, `Early Access`).
   - `#future-editing` (Ch 02, `L289-326`): Editorial contrast statement + `What Motion Forge IS / is NOT` box.
   - `#workspace-tour` (Ch 03, `L337-402`): 4 interactive zone buttons (`data-tour="bin|player|timeline|inspector"`) + sticky cropped pane switcher.
   - `#media-org` (Ch 04, `L413-451`): FFprobe / proxy / manifest split layout + Whisper accuracy disclosure.
   - `#ai-workflow` (Ch 05, `L462-643`): 7-step interactive MCP workflow simulator (`#mfd-demo`) + 3 real FDR-05 approval queue screenshot cards + media gap disclosure.
   - `#timeline-control` (Ch 06, `L654-688`): 2-card bento grid (RationalTime editing math + LRU preview cache) + pending visual note.
   - `#vfx-titles` (Ch 07, `L699-793`): 3-card bento grid + 3 real screenshot cards (`effects-panel`, `transitions-panel`, `titles-panel`) + CSS gradient before/after color slider (`#mfc-compare-stage`).
   - `#audio-dsp` (Ch 08, `L802-878`): 6 animated CSS EQ bus cards (`B1_DIALOGUE`..`B6_FOLEY_IMPACT`) + 3 feature cards + 1 full-width `audio-mixer-panel.webp` card.
   - `#revision-intelligence` (Ch 09, `L889-943`): 4-column feature cards + 5-step approval lifecycle strip + 1 full-width `revisions-panel.webp` card.
   - `#architecture` (Ch 10, `L954-1053`): `IMPLEMENTED` (6 cards), `IN DEVELOPMENT` (2 cards), `PLANNED` (2 cards) + 1 full-width `export-workstation.webp` card.
   - `#plans` (Ch 11, `L1064-1378`): Manual sales banner + 3 plan cards (`Free`, `30-Min Trial`, `Pro TBA`) + 7-row comparison matrix + 2 auth/token screenshot cards + 3-step activation strip + WhatsApp sales band + **`#download` (`GET MOTION FORGE` Google Drive download panel)** + 7-row System Requirements table + 6-step manual WhatsApp fulfillment grid.
   - `#faq` (Ch 12, `L1381-1479`): 12-item accessible accordion.
   - `#early-access` (`L1482-1554`): FormSubmit AJAX registration form with role chips, honeypot, and consent checkbox.
   - `#team` (`L1557-1610`): Founder (`Hasnain Raza Memon`) & Product Manager (`Harun Pathan`) cards + Anand, Gujarat office card (`#office`).
   - `#support` (`L1613-1626`): Final conversion band (`Request Demo on WhatsApp`, `Replay AI Workflow`, `Copy Product Link`).
4. **Footer, Lightbox & Floating Widget (`L1630-1730`):**
   - 4-column `<footer>`, `#mf-lightbox` dialog modal, `#whatsapp-float-widget`, and 3 deferred scripts (`main.js`, `motion-forge.js`, `motion-forge-demo.js`).

---

## 4. CSS Architecture & Design Tokens

Motion Forge loads **154.8 KB of uncompressed CSS across 3 files** (`style.css` + `motion-forge.css` + `motion-forge-cinematic.css`), creating **three overlapping token namespaces**:

| Stylesheet | Size / Lines | Token Namespace | Role & Architectural Issue |
| --- | --- | --- | --- |
| `assets/css/style.css` | 81.2 KB / 3,663 lines | `:root` (`--primary: #1A56DB`, `--bg`, `--surface`, `--radius-lg: 16px`) | Built for VeriStock Pro ERP homepage. Motion Forge only uses ~12% of this file (`.container`, `.nav-container`, `.nav-menu`, `footer`, `.whatsapp-float`). Note: Line 8 uses render-blocking `@import url('https://fonts.googleapis.com/...')` duplicating the `<link>` tag in HTML! |
| `assets/css/motion-forge.css` | 33.7 KB / 1,590 lines | `.mf-page` (`--mf-bg: #07090F`, `--mf-surface: #111622`, `--mf-cyan: #14B8A6`, `--mf-primary: #3B82F6`) | Shared across `/products/` hub, `privacy.html`, `terms.html`, and Motion Forge base cards, buttons, tables, FAQ, form, lightbox, and header gate. |
| `assets/css/motion-forge-cinematic.css` | 39.9 KB / 1,704 lines | `.mf-cinematic` (`--mfc-bg-0: #0A0C10`, `--mfc-bg-1: #11151D`, `--mfc-teal: #14B8A6`, `--mfc-teal-bright: #2DD4BF`) | Overrides `.mf-page` background from `#07090F` to `#0A0C10` and implements cinematic hero, subnav, timecode dividers, tour, AI simulator, bento grids, audio bars, download panel, team cards, and offer bar. |

**Light/Dark Theme Coupling Quirk:**
- `main.js` (`initTheme()`, `L49-69`) defaults to **Light Mode** if `localStorage.theme` is unset and OS prefers light.
- `motion-forge.js` (`applyDefaultDarkTheme()`, `L16-28` & `L40`) runs synchronously and again via `setTimeout(..., 0)` inside `DOMContentLoaded` to force `.dark` back onto `body.mf-page` unless `localStorage.theme === 'light'`. While functional, toggling Light Mode on Motion Forge reveals uneven visual polish because several `.mf-cinematic` components (`.mfd-shell`, `.mfc-win-frame`, `.mfc-download-panel`, `.mfc-profile-card`, `.mfc-final-cta`) remain hardcoded dark (`#0D111A` / `#11151D`) while surrounding sections turn white (`#F8FAFC`).

---

## 5. JavaScript & Animation Architecture

### 5.1 JavaScript Files Loaded on `/products/motion-forge/`
1. **`assets/js/main.js` (28.6 KB, 746 lines, `defer`):**
   - Active on Motion Forge: `initTheme()`, `initHeaderScroll()`, `initMobileMenu()`.
   - Dead weight on Motion Forge: `initCarousel()`, `initFaqAccordion()` (queries `.faq-item`, unused because MF uses `.mf-faq-item`), `initContactForms()`, `initScrollReveal()` (queries `.reveal`), `initVerticalsArchitectureHub()`, `initRepairSimulator()`, `initCookieBanner()`, `initStatCounters()`, `initHowStepsAnimation()`.
2. **`assets/js/motion-forge.js` (17.4 KB, 467 lines, `defer`):**
   - Strict IIFE (`'use strict'`), **zero `innerHTML`**, **zero inline style mutations** (100% compliant with `style-src 'self'`).
   - 10 modular controllers: `applyDefaultDarkTheme`, `initFaqAccordion`, `initLightbox` (with Escape/Arrow keys + focus return), `initEarlyAccessForm` (FormSubmit AJAX + honeypot + honest error fallback), `initCopyLinkButton`, `initScrollReveals` (`IntersectionObserver`), `initPlayheadProgress` (snaps `data-pct="0..100"` in 5% steps when CSS `animation-timeline: scroll()` is unsupported), `initSubnavSpy` (`IntersectionObserver`), `initWorkspaceTour`, `initCompareSlider` (snaps `data-split="10..90"`), `initRoleChips`.
3. **`assets/js/motion-forge-demo.js` (13.1 KB, 337 lines, `defer`):**
   - Pure state-driven browser simulation of the 7-step MCP AI proposal & FDR-05 human approval gate (`data-step="1..7"`, `data-decision="pending|approved|rejected"`, `data-refined="true|false"`), auto-play timer respecting `prefers-reduced-motion`, and `aria-live="polite"` step announcements.

### 5.2 Animation Implementation
- **External Animation Libraries:** **None** (Zero GSAP, Framer Motion, Lenis, Lottie, Three.js, or AOS).
- **Native Techniques Used:**
  - CSS Scroll-Driven Animation (`@supports (animation-timeline: scroll())` on `.mfc-playhead-fill`, `motion-forge-cinematic.css:101-113`).
  - Progressive-enhancement `IntersectionObserver` scroll reveals (`.mfc-js .mfc-reveal`, `0.55s cubic-bezier(0.22, 1, 0.36, 1)` — defaults to `opacity: 1` if JS fails).
  - Pure CSS `@keyframes mfcEqPulse` (`scaleY` on 6-bus audio bars) and `@keyframes mfcFadeIn` (workspace tour panes).
  - `data-*` attribute state transitions for CSP-safe interactive slider (`clip-path: inset(...)`) and timeline ghost-to-solid clip transitions.
  - Full `@media (prefers-reduced-motion: reduce)` support in both `motion-forge.css:1581` and `motion-forge-cinematic.css:1516`.

---

## 6. Responsive Breakpoints & Navigation Architecture

### 6.1 Breakpoint Collision Analysis
Because `style.css`, `motion-forge.css`, and `motion-forge-cinematic.css` all apply simultaneously, **6 different max-width breakpoints** fire at subtly mismatched widths:
- `1320px–1181px` (`style.css:3398`): Tightens `.nav-menu` link gaps.
- **`1180px`** (`style.css:3415`): Collapses `<header> nav` into mobile slide-out drawer (`body.nav-open`) and shows `#menu-toggle` hamburger button!
- **`1024px`** (`motion-forge.css:1381`, `motion-forge-cinematic.css:1487, 1545`): Collapses 2-column splits/tours to `1fr`, `.mf-grid-4` and `.mf-grid-3` to 2 columns, `.mfc-audio-grid` to 3 columns.
- **`768px`** (`motion-forge.css:1405`, `motion-forge-cinematic.css:1573`): Collapses **all** `.mf-grid-2`, `.mf-grid-3`, `.mf-grid-4`, `.mfc-bento` to **1 column** (causing `768px` iPad Portrait to render wide single-column cards instead of 2-column tablet grids!).
- **`640px`** (`motion-forge.css:137, 1441`, `motion-forge-cinematic.css:1494`): Hides `.mf-inline-gate-text` (leaving icon-only `MF` badge) and hides header `Request Early Access` CTA button.
- **`480px`** (`motion-forge.css:1468`, `motion-forge-cinematic.css:1600`): Reduces container padding to `16px`, makes CTA buttons 100% width, adds `78px–92px` footer bottom padding for WhatsApp FAB clearance.

### 6.2 Navigation & Routing Limitations
- **Global vs Product Navigation Conflict:** The primary `<header>` nav links (`Home`, `Products`, `About`, `Support`, `Contact`) exit Motion Forge back to VeriStock Pro ERP (`../../index.html#why-veristock`, `../../index.html#contact`), leaving **zero top-level multi-page navigation for Motion Forge itself** (only the 12-pill sticky `#anchor` subnav exists).
- **Subnav Horizontal Scroll Bug on Tablet/Mobile:** At `<1200px`, `.mfc-subnav` scrolls horizontally with hidden scrollbars, but `initSubnavSpy()` (`motion-forge.js:353-387`) never scrolls the active pill into view (`activeLink.scrollIntoView(...)`), so chapters 7–12 highlight invisibly off-screen on `768px` and `390px`.

---

## 7. Cloudflare Pages Configuration, CSP & Security Headers

### 7.1 `_headers` & Live Production Verification
Live `HEAD` requests to `https://www.veristockpro.com/products/motion-forge/` and `https://veristockpro.com/products/motion-forge/` verified:
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Triple-Evaluated CSP on `/products/motion-forge/`:**
  1. `_headers` rule `/*` (allows `'unsafe-inline'` scripts/styles + `img-src 'self' data: https:`)
  2. `_headers` rule `/products/*` (restricts `script-src 'self' https://static.cloudflareinsights.com`, `style-src 'self' https://fonts.googleapis.com`, `img-src 'self' data:`, `connect-src 'self' https://formsubmit.co https://cloudflareinsights.com`, `form-action 'self' https://formsubmit.co`, `frame-ancestors 'none'`)
  3. HTML `<meta http-equiv="Content-Security-Policy">` (`products/motion-forge/index.html:6`, identical to `/products/*` minus `frame-ancestors`).
- **Architectural Implication:** Browsers enforce the **intersection (strictest union)** of all delivered CSP headers and `<meta>` tags. Any inline `style="..."`, inline `<script>`, third-party checkout script (`checkout.razorpay.com`), payment iframe (`frame-src`), or external HTTPS image (`img-src https:`) on `/products/*` will be **hard-blocked** unless both `_headers` (`/products/*`) and the HTML `<meta>` CSP are updated together.
- **Missing Canonical Host Redirect:** Both `www.veristockpro.com` and `veristockpro.com` serve `200 OK` without a `301` redirect, splitting canonical link equity.

---

## 8. Asset Inventory (Images, Video, Fonts, Icons)

### 8.1 Motion Forge Image Assets (`assets/images/motion-forge/`)

| Asset Filename | Format & Dimensions | File Size | Used In Production? | Quality / Content Assessment |
| --- | --- | ---: | :---: | --- |
| `motion-forge-logo.svg` | SVG (`viewBox 0 0 64 64`) | 1.0 KB | Yes | Crisp vector `MF` badge used in header gate & window titlebar. |
| `motion-forge-og.png` | PNG (`1200×630`) | 462.1 KB | Yes (OG/Twitter) | Social share card (WhatsApp/LinkedIn/X compatible). |
| `studio-workspace.webp` | WebP (`1360×840`) | 69.5 KB | Yes (Hero, Hub, Home) | Real Windows UI, **but empty project (`0 loaded`, black preview)**. |
| `crop-media-bin.webp` | WebP (`495×380`) | 11.9 KB | Yes (Ch 03 Tour) | Clean left-bin crop, **0 media items loaded**. |
| `crop-preview-player.webp` | WebP (`545×380`) | 9.2 KB | Yes (Ch 03 Tour) | Clean player controls crop, **blank black video frame**. |
| `crop-timeline-toolbar.webp` | WebP (`1040×396`) | 15.5 KB | Yes (Ch 03 Tour) | Toolbar + `Live Bridge Ready`, **empty tracks (no clips/waveforms)**. |
| `crop-inspector-cache.webp` | WebP (`320×770`) | 25.7 KB | Yes (Ch 03 Tour) | Right inspector + storage cache telemetry crop (`0.00 s` duration). |
| `ai-approval-queue.webp` | WebP (`1360×840`) | 34.7 KB | Yes (Ch 05) | Real FDR-05 modal (`PENDING`), contains QA text `"Wave 2A Gate B/C01"`. |
| `ai-approval-executed.webp` | WebP (`1360×840`) | 41.5 KB | Yes (Ch 05) | Real FDR-05 modal (`EXECUTED` + Audit Log), QA text + blurred `₹500` bg. |
| `ai-approval-rejected.webp` | WebP (`1360×840`) | 50.5 KB | Yes (Ch 05) | Real FDR-05 modal (`REJECTED`), QA text + blurred `₹500` bg. |
| `effects-panel.webp` | WebP (`1360×840`) | 76.4 KB | Yes (Ch 07) | Real Effects tab, but full `1360×840` uncropped window (72% empty black UI). |
| `transitions-panel.webp` | WebP (`1360×840`) | 79.3 KB | Yes (Ch 07) | Real 10 A/B Transitions tab, full uncropped window (72% empty black UI). |
| `titles-panel.webp` | WebP (`1360×840`) | 79.5 KB | Yes (Ch 07) | Real Titles & RTL Arabic cards tab, full uncropped window (72% empty black UI). |
| `audio-mixer-panel.webp` | WebP (`1360×840`) | 77.7 KB | Yes (Ch 08) | Real 6-Bus Broadcast Mixer tab, full uncropped window (`0 clips`). |
| `revisions-panel.webp` | WebP (`1360×840`) | 68.6 KB | Yes (Ch 09) | Real Revision Intelligence right tab, full uncropped window (`0` groups). |
| `export-workstation.webp` | WebP (`1360×840`) | 40.1 KB | Yes (Ch 10) | Real Export Studio modal (`NVIDIA GeForce GT 610`, Free 720p gate banner). |
| `account-license-modal.webp` | WebP (`1360×840`) | 26.7 KB | Yes (Ch 11) | Real Account & License modal (`UNAUTHENTICATED`, Free 720p rules). |
| `register-offline-token.webp` | WebP (`1360×840`) | 30.1 KB | Yes (Ch 11) | Real Create Account + Offline `MFLIC1` Ed25519 token modal. |
| `studio-workspace.png`, `ai-approval-queue.png`, `account-license-modal.png`, `register-offline-token.png` | PNG (`1360×840`) | 633.9 KB (4 files) | Unreferenced in HTML | Legacy PNG originals retained on disk after WebP migration. |

### 8.2 Video, Fonts & Icons
- **Video Assets:** **0** video files (`.mp4` / `.webm`) exist in `assets/`.
- **Fonts:** External Google Fonts CSS2 (`Inter` weights 400, 500, 600, 700, 800; `JetBrains Mono` weights 500, 600, 700) with `display=swap`. Zero self-hosted `.woff2` files.
- **Icons:** Inline SVGs (VeriStock shield logo, theme sun/moon, hamburger, FAQ chevrons, WhatsApp icon) + `motion-forge-logo.svg`.

---

## 9. Reusable Components vs Technical Limitations

### Reusable Assets & Components (Keep & Evolve)
1. **Header Brand & Motion Forge Access Gate (`.mf-header-brand-group` + `.mf-inline-gate` / `#header-motion-forge-gate`):** Preserves ecosystem link between VeriStock Pro and Motion Forge (mandatory restriction: must not break or remove).
2. **CSP-Safe Interactive Architecture (`motion-forge.js` + `motion-forge-demo.js`):** Zero-`innerHTML`, zero-inline-style event controllers, accessible lightbox (`#mf-lightbox`), accessible FAQ accordion, and the 7-step MCP AI approval simulator (`#mfd-demo`).
3. **Authentic Windows 10/11 Studio Window Chrome (`.mfc-win-frame`):** Accurate Windows titlebar (`− □ ×`) replacing earlier macOS dots.
4. **Legal & Compliance Pages (`products/motion-forge/privacy.html` & `terms.html`):** Accurate architectural disclosures of local media processing, Firebase Auth (`motionforge-studio-prod`), SHA-256 `MachineGuid` hashing, Ed25519 `MFLIC1`/`MFREV1`, and Windows DPAPI.

### Technical Limitations to Address in Redesign
1. **CSS Coupling to 81 KB ERP `style.css`:** Motion Forge inherits ERP global selectors, `@import` Google Fonts overhead, and the `1180px` mobile header breakpoint.
2. **No Shared Template Includes (Static HTML):** Header and footer markup are duplicated across multi-page HTML files; keeping a clean 3-page Motion Forge suite (`index.html`, `features.html`, `pricing.html` + legal pages) requires disciplined shared CSS (`motion-forge-system.css`) and identical header/footer blocks.
3. **Strict Static Hosting (No Server Execution in Repo):** Payment order creation, webhook verification, and license issuance cannot live inside static HTML/JS and must execute in an external serverless API (`motionforge-studio-prod` Cloud Functions or Cloudflare Workers).
