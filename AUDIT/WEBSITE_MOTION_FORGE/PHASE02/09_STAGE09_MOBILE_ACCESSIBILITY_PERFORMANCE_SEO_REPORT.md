# 09 — Stage 09: Mobile, Accessibility, Performance & SEO Report

**Stage Status:** **COMPLETE & VERIFIED LOCALLY**

## 1. Mobile & Responsiveness
- Tested across **`1440×900`**, **`1280×720`**, **`768×1024`**, and **`375×812`** on **8 routes**: `overflow: false` everywhere, `menuBtnOk: true` everywhere, sticky sections unpin at `<= 1024px`, single-column layouts at `<= 768px`.
- Touch targets bumped to `>= 44px` on mobile (`<= 768px`) for `.mf-btn-sm`, `.mf-lightbox-btn`, `.mfc-subnav-link`, `.mfd-btn`, `.mfc-role-chip`, and `.mfc-compare-range`.

## 2. Accessibility
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`), skip link, keyboard-operable tabs/accordions/lightbox/slider, visible teal `focus-visible` outlines, accurate `alt` text on all 13 images, `aria-live="polite"` on demo & form alerts, `prefers-reduced-motion: reduce` verified (`animationName: "none"`).

## 3. Real Measured Performance (Chrome CDP Performance API)
> **Honest Reporting Note:** `lighthouse` CLI is **not installed** globally on this host, so Lighthouse 0–100 category scores were **NOT fabricated**. Real Chrome CDP timing and payload metrics were measured instead on `/products/motion-forge/`:

| Profile | FCP | LCP | CLS | DCL | Load | Requests | Transfer Bytes | DOM Nodes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Desktop (`1440×900`, cold Chrome start)** | `2,884 ms`* | `2,884 ms`* | **`0.0037`** | `2,863 ms`* | `3,221 ms`* | `11` | **`279.7 KB`** | `1,175` |
| **Mobile (`375×812`, warm server)** | **`236 ms`** | **`236 ms`** | **`0`** | **`297 ms`** | **`300 ms`** | `12` | **`358.6 KB`** | `1,175` |

*\*Desktop first-run `ttfbMs: 1836 ms` reflected initial headless Chrome cold-start DNS/font/connection warmup. Hero image `studio-workspace.webp` is **71.2 KB** (`< 100 KB` target).*

## 4. SEO, Metadata & CSP Reconciliation
- **Structured Data:** Validated `SoftwareApplication` + **new `FAQPage`** JSON-LD blocks (zero fake prices/ratings).
- **Fonts:** Added explicit Google Fonts `<link>` (`Inter` + `JetBrains Mono`, `display=swap`) allowed by `_headers`.
- **Sitemap:** Updated `<lastmod>` to `2026-12-31` for `/`, `/products/`, `/products/motion-forge/`.
- **Manifest:** Updated `16 business types` → **`18 business types`**.
- **CSP:** Reconciled `<meta http-equiv="Content-Security-Policy">` on both `products/index.html` and `products/motion-forge/index.html` to match `_headers` (including `cloudflareinsights.com`). **`_headers` untouched; `0` CSP violations.**
- **Apex vs `www.` Redirect:** Repo consistently uses apex `https://veristockpro.com/`; Cloudflare dashboard redirect was **not modified** (production change prohibited).
