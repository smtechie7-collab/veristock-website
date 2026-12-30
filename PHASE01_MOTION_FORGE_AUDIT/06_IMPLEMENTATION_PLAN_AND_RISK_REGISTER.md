# Phase 01A — Report 06: Phase 01B Implementation Plan & Risk Register

**Status:** **`AWAITING FOUNDER APPROVAL — NO EXISTING WEBSITE FILES MODIFIED YET`**  
**Date:** 2026-12-30

## 1. Proposed Phase 01B Architecture (Zero-Framework Compliant)
Fully honors `veristock-website/AGENTS.md` (pure HTML5, CSS3, ES6 JS — **zero** bundlers, **zero** npm dependencies, **zero** breaking changes to existing VeriStock Pro ERP pages):

### New Files to Create
1. `products/index.html` — Multi-product directory showcasing **VeriStock Pro ERP**, **Motion Forge** (Desktop AI-Human Video Editor), and **WAKT & WAKT Companion** (links to existing `/pages/other-products/`).
2. `products/motion-forge/index.html` — Complete Motion Forge product landing page with all **9 required sections**:
   - Hero (`"AI creates. Humans control."`, real Studio UI visual, Explore Features, Join Early Access, WhatsApp Support)
   - What is Motion Forge? (human-controlled AI collaboration, NOT autonomous black-box generator)
   - Core Features (`IMPLEMENTED` / `IN DEVELOPMENT` / `PLANNED` badges strictly matching code)
   - Product Demonstration (curated real desktop screenshots with honest demo video placeholder)
   - Free vs Pro comparison (`720p + watermark` vs `up to 4K, 0 watermark, 30-min trial, 1 seat, 0s cooldown`, **`Pricing to be announced`**)
   - System Requirements (verified Windows 64-bit test machine + explicit `TBD` notes)
   - FAQ (accordion: AI control, internet/offline lease, trial duration, devices, licensing, support)
   - Early Access form (Name, Email, optional WhatsApp, optional Intended Usage, explicit privacy consent checkbox — zero fake success!)
   - Support section (`+91 99258 11505` WhatsApp, `smtechie7@gmail.com`, FAQ, installation help)
   - Floating Motion Forge WhatsApp CTA with prefilled message identifying Motion Forge
   - Complete SEO metadata: `<title>`, `<meta description>`, canonical `https://veristockpro.com/products/motion-forge/`, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`), Twitter/X card, Schema.org `SoftwareApplication` JSON-LD (zero fake reviews/ratings/prices), CSP `<meta>` tag.
3. `assets/css/motion-forge.css` — Dark studio design tokens harmonized with `style.css`, responsive across desktop (`1440px`), tablet (`768px`), mobile (`375px`).
4. `assets/js/motion-forge.js` — Accessible FAQ accordion, screenshot lightbox viewer, honest Early Access form handler (zero `innerHTML` with user data!), smooth scroll, mobile menu binding.
5. `assets/images/motion-forge/` — Curated real Motion Forge screenshots copied from `MotionForge` (preserving originals, excluding any QA emails) + `motion-forge-og.png` (`1200×630`).

### Minimal Existing File Updates (Non-Breaking)
- `sitemap.xml` — Add `/products/` and `/products/motion-forge/`.
- `index.html`, `pages/other-products/index.html`, `pages/support/index.html` — Add clean top-level **`Products`** navigation link pointing to `/products/`.
- *(Optional bugfix if approved)* `assets/js/main.js` — Fix `UX-01` (`contact-business` ID mismatch) and `UX-02` (honest error alert on failed form submit).

## 2. Risk Register

| Risk ID | Severity | Description | Mitigation |
|---|---|---|---|
| `RISK-01` | Medium | Relative path mismatch on nested `/products/motion-forge/` vs root `index.html` | Use explicit `../../assets/...` and verify every asset/link locally via HTTP server + headless browser |
| `RISK-02` | Medium | Early Access form spam or failed email delivery (FormSubmit) | Include explicit honeypot + honest error fallback to WhatsApp (`+91 99258 11505`) + optional upgrade to Cloud Function backend |
| `RISK-03` | Low | Social preview cropped poorly on Instagram/WhatsApp | Design `motion-forge-og.png` at exact `1200×630` with safe center margins |
| `RISK-04` | Low | Regression to existing VeriStock ERP homepage/nav/legal links | Only add 1 `Products` nav link; run full verification across homepage, `/pages/other-products/`, `/pages/support/`, `/privacy.html`, `/terms.html`, `/account-deletion/` |
| `RISK-05` | Low | Premature commercial claims (pricing, macOS support, downloads) | Strictly enforce `"Pricing to be announced"`, `"Windows 64-bit"`, and Early Access CTA — zero fake download buttons |

## 3. Founder Approval Decisions Required Before Phase 01B Edits
1. **Authorize Phase 01B Implementation:** Proceed with creating `/products/`, `/products/motion-forge/`, `assets/css/motion-forge.css`, `assets/js/motion-forge.js`, and curated screenshots?
2. **Early Access Backend Choice:**
   - **Option A (Recommended for Phase 01 — Fastest, Zero Backend Change):** Use existing FormSubmit relay (`smtechie7@gmail.com`) with explicit privacy consent checkbox + honest error handling + WhatsApp fallback.
   - **Option B (Structured Database — Separate Cloud Function):** Add a rate-limited `earlyAccessLead` HTTP function + Firestore `early_access_leads` collection (requires approval to touch `motionforge-studio-prod` or separate backend).
3. **Existing `main.js` Bugfixes (`UX-01` & `UX-02`):** Also fix the `contact-business` ID mismatch and misleading form-error messages on `index.html` / `account-deletion/`?
4. **Social Handles & OG Image:** Confirm whether any official **Instagram** or **YouTube** URLs exist today (otherwise omit social links), and confirm using the curated real desktop screenshots (plus an honest "Demo video coming soon" placeholder).
5. **Hosting `_headers` File:** Are you deploying to **Cloudflare Pages** (supports `_headers` for CSP/HSTS/X-Frame-Options) or **GitHub Pages** (uses `<meta>` CSP only)?
