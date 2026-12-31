# 02 — VISUAL FORENSIC AUDIT (GATE 00-B)

- **Inspected URL:** `https://www.veristockpro.com/products/motion-forge/` (verified identical to `HEAD` commit `f94eba48`)
- **Viewports Audited:** `1440×900` (Desktop), `1280×800` (Laptop), `768×1024` (Tablet), `390×844` (Mobile, DPR 2, Touch)
- **Captured Screenshot Directory:** `C:\Users\sm\Desktop\veristock-website\AUDIT\MOTION_FORGE_REDESIGN_PHASE00\screenshots\` (13 lossless PNGs)

---

## 1. Visual Forensic Scorecard (Out of 10)

| # | Audit Category | Score | Summary Verdict |
| :---: | --- | :---: | --- |
| 1 | **Typography Hierarchy** | **7.8 / 10** | Strong display scale (`76px` H1, `45.6px` H2, `JetBrains Mono` technical chips), minor H3 scale inconsistency (`15.2px` uppercase vs `18px–24px` cards). |
| 2 | **Hero Section Composition** | **6.2 / 10** | Bold headline & gradient, but severely undercut by `₹1,000` vs `Pricing TBA` contradiction in the same viewport, empty-project screenshot, and `1280×800` fold clipping (`112px` visible). |
| 3 | **Visual Density** | **5.4 / 10** | Extreme vertical length (`21,915 px` desktop / `33,702 px` mobile = ~40 phone screens); 15 sections stacked with heavy text cards, disclaimers, and tables. |
| 4 | **Spacing Inconsistencies** | **7.0 / 10** | Consistent `88px` desktop / `60px` mobile chapter rhythm, but double sticky bars (`115px`) + wrapped mobile offer bar (`113px`) + ad-hoc `margin-top: 8px/28px/32px` create uneven card density. |
| 5 | **Section Repetition** | **5.0 / 10** | High redundancy: 6 full-window screenshots repeat the same black empty workspace; AI approval flow is explained 4 separate times (Ch 02, Ch 05, Ch 09, Ch 12); pricing/preview disclaimers repeat 6+ times. |
| 6 | **Animation Quality** | **7.6 / 10** | Clean zero-dependency scroll playhead, smooth `IntersectionObserver` reveals, interactive 7-step MCP demo, and strict `prefers-reduced-motion` compliance; lacks real motion media/video. |
| 7 | **Screenshot Quality** | **4.8 / 10** | Sharp lossless/WebP compression (`<80 KB`), 100% genuine UI, **but 0% populated creative footage** (black preview boxes, `0 loaded` clips, internal QA strings `"Wave 2A Gate B/C01"`). |
| 8 | **CTA Visibility & Clarity** | **5.2 / 10** | Competing and contradictory CTAs: Topbar pushes `₹1,000` WhatsApp purchase, Header/Hero push `Request Early Access`, while `DOWNLOAD FOR WINDOWS` is buried at `16,271 px` (`24,531 px` on mobile). |
| 9 | **Mobile Usability (`390px` & `768px`)** | **7.4 / 10** | Zero horizontal overflow (`scrollWidth == clientWidth`), `≥44px` touch buttons, responsive tables; penalized by 40-screen scroll depth, `182px` top chrome on load, and non-auto-scrolling subnav pills. |
| 10 | **Page Loading & Visual Performance** | **9.2 / 10** | Lighthouse **95 Desktop / 91 Mobile** (`CLS: 0–0.004`, `TBT: 0 ms`, WebP assets `9–81 KB`, Cloudflare edge `HIT`); dragged slightly by loading 81 KB ERP `style.css` (`@import` fonts) + 28 KB `main.js`. |
| — | **OVERALL VISUAL FORENSIC AVERAGE** | **6.56 / 10** | **Solid engineering skeleton that urgently requires a 3-page editorial split, populated NLE visuals, and unified conversion hierarchy.** |

---

## 2. Captured Screenshot Evidence Manifest

All captures are stored in `AUDIT/MOTION_FORGE_REDESIGN_PHASE00/screenshots/`:

| File | Viewport | Target Region | Measured `scrollWidth / clientWidth` | Key Forensic Observation |
| --- | :---: | --- | :---: | --- |
| `01-mf-1440-hero.png` | `1440×900` | Top / Hero (`scrollY: 0`) | `1425 / 1425` (PASS) | Shows `₹1,000` topbar simultaneously with `"Commercial Pricing TBA"` in hero meta (`L236`) and empty project capture. |
| `02-mf-1440-ai-workflow.png` | `1440×900` | Ch 05 AI Demo (`scrollY: 4075`) | `1425 / 1425` (PASS) | Sticky header (`69px`) + subnav (`47px`) = `115px` pinned chrome; 7-step simulator fits cleanly in 2 columns. |
| `03-mf-1440-plans.png` | `1440×900` | Ch 11 Plans (`scrollY: 13891`) | `1425 / 1425` (PASS) | 3-column plan cards (`Free`, `30 min`, `TBA`); Free & Trial buttons say `"Request Early Access"` despite active download below. |
| `04-mf-1440-download.png` | `1440×900` | `#download` (`scrollY: 16151`) | `1425 / 1425` (PASS) | Strong visual card for `GET MOTION FORGE`, but buried 18 screens down the page; displays wrong filename `MotionForge_Setup.exe`. |
| `05-mf-1280-hero.png` | `1280×800` | Top / Hero (`scrollY: 0`) | `1265 / 1265` (PASS) | Only **`112.14 px`** of `.mfc-win-frame` (`top: 687.86px`) is visible above the `800px` laptop fold; WhatsApp FAB overlaps top-right `Export` button of the screenshot. |
| `06-mf-1280-subnav-tour.png` | `1280×800` | Ch 03 Tour (`scrollY: 2321`) | `1265 / 1265` (PASS) | `.mfc-subnav-inner` (`1200px`) fits without horizontal clipping at `1280px`; sticky right pane aligns cleanly. |
| `07-mf-768-hero.png` | `768×1024` | Top / Hero (`scrollY: 0`) | `753 / 753` (PASS) | Offer bar wraps to 2 lines (`68.95px`); header switches to hamburger + `Request Early Access` button (`181×44px`) without collision. |
| `08-mf-768-plans.png` | `768×1024` | Ch 11 Plans (`scrollY: 18549`) | `753 / 753` (PASS) | **Defects visible:** (1) `.mf-grid-3` collapses to **1 wide column** at `768px` instead of 2 columns; (2) `.mfc-subnav` remains scrolled left so active `Plans` pill is hidden off-screen right. |
| `09-mf-768-download.png` | `768×1024` | `#download` (`scrollY: 22713`) | `753 / 753` (PASS) | Download grid stacks cleanly into 1 column (`1024px` rule); active `Download` pill in `.mfc-subnav` is hidden off-screen right. |
| `10-mf-390-hero.png` | `390×844` | Top / Hero (`scrollY: 0`) | `390 / 390` (PASS) | Offer bar wraps to **3 lines (`113.23px`)** + `69px` header = **`182.2px` top chrome**; both hero CTAs (`358×46px`) remain above fold; WhatsApp FAB covers bottom-right of studio preview. |
| `11-mf-390-ai-workflow.png` | `390×844` | Ch 05 AI Demo (`scrollY: 5171`) | `390 / 390` (PASS) | 7-step tabs wrap into a 2-column × 4-row grid (taking ~220px vertical space before prompt & tracks appear). |
| `12-mf-390-plans.png` | `390×844` | Ch 11 Plans (`scrollY: 20083`) | `390 / 390` (PASS) | Plan cards stack cleanly; comparison `.mf-table` (`560px` min-width) scrolls inside `.mf-table-wrap` without page overflow. |
| `13-mf-390-download.png` | `390×844` | `#download` (`scrollY: 24531`) | `390 / 390` (PASS) | Buried **24,531 px down** (`~29 screens`); `DOWNLOAD FOR WINDOWS` (`320×46px`) & `CONTACT SALES` (`320×46px`) touch targets pass; inline `Open on Google Drive →` link height is `16px`. |

---

## 3. Detailed Forensic Breakdown by Category

### 3.1 Typography Hierarchy (`7.8 / 10`)
- **Measured Computed Styles at `1440px`:**
  - `h1.mfc-hero-title`: `Inter`, `76px` (`4.75rem`), weight `800`, line-height `79.04px` (`1.04`), letter-spacing `-1.52px` (`-0.02em` to `-0.035em`). High authority and NLE flagship presence.
  - `h2` (Chapter headings): `Inter`, `45.6px` (`2.85rem`), weight `800`, line-height `51.07px` (`1.12`), letter-spacing `-1.14px`.
  - `.mfc-statement` (Ch 02 lead): `Inter`, `37.6px`, weight `700`, line-height `48.88px`.
  - `.mfc-ch-tag` / badges / technical specs: `JetBrains Mono`, `11.52px` (`0.72rem`), weight `700`, uppercase, letter-spacing `1.38px` (`0.12em`), `#2DD4BF`.
  - Body `<p>`: varies across `19.2px` (`.mfc-hero-sub`), `17px` (`.mfc-ch-head p`), `15px` (`.mf-card p`), and `14.72px` (`.mfc-bento-card p` / `.mfc-tour-step p`).
- **Deficiencies:**
  - `h3` sizes fluctuate awkwardly because `.mf-contrast-box h3` (`15.2px` uppercase) overrides standard card `h3` (`18px`), while `.mfc-profile-name` `h3` jumps to `24px` (`1.5rem`).
  - Technical inline `<code>` tokens appear heavily inside marketing headlines and paragraphs (`ai.propose`, `h264_qsv`, `--disable-gpl`, `MFREV1`, `GET /events`), making consumer-facing chapters read like an internal Rust engineering specification rather than a creator product showcase.

### 3.2 Hero Section Composition (`6.2 / 10`)
- **Strengths:** Centered symmetric composition, radial teal/cobalt atmospheric glow, crisp Windows 10/11 window frame (`− □ ×`) with zero fake macOS chrome, and fast LCP (`1.1s` desktop, `69.5 KB` `studio-workspace.webp` with `fetchpriority="high"`).
- **Deficiencies:**
  1. **Laptop Above-the-Fold Clipping (`1280×800`):** Breadcrumb + Eyebrow + 2-line `76px` H1 + 3-line subtitle + CTA row + meta line + `42px` offer bar + `69px` header consume **`688px` of vertical height**, leaving only `112px` of the application screenshot visible at `800px` viewport height (`05-mf-1280-hero.png`).
  2. **Dead Hero Visual:** The hero window displays a blank black video player, `0 loaded` media items, `0.00 s` duration, and empty timeline tracks — failing to communicate *"video editing"* at a glance.
  3. **Above-the-Fold Price Conflict:** `Purchase Motion Forge at ₹1,000` sits at `y = 0..42px`, while `Commercial Pricing TBA` sits at `y = 595px` in the same frame.

### 3.3 Visual Density & 3.4 Spacing Inconsistencies (`5.4 / 10` & `7.0 / 10`)
- **Monolith Overload:** Packing 12 narrative chapters + Early Access form + Team profiles + Office card + Final CTA into one route yields **`21,915 px` desktop height** and **`33,702 px` mobile height**.
- **Warning/Disclaimer Box Fatigue:** There are **11 separate amber/dashed notice boxes** scattered down the page (`.mfc-pending-note` × 3, `.mfd-sim-badge`, `.mfd-disclaimer`, `.mf-pricing-banner`, `.mfc-download-notice`, `.mfc-win-footer` pending note, etc.). While factual honesty is essential, repeating amber caution boxes in almost every chapter visually signals *"broken/unfinished"* rather than *"refined professional software in preview"*.
- **Spacing Drift:** Utility classes `.mf-mt-8` (`margin-top: 8px`) are used in HTML (`L585`, `L730`, `L860`, `L928`, `L1038`, `L1137`, `L1185`, `L1301`) where `28px–36px` spacing was clearly intended (the developer likely confused Tailwind's `mt-8` = `32px` with `.mf-mt-8` which is defined in `motion-forge.css:1372` as **`margin-top: 8px`**!!). This causes screenshot cards and comparison tables to sit crammed `8px` below the preceding bento grids!

### 3.5 Section Repetition (`5.0 / 10`)
- **AI Approval Lifecycle Repeated 4×:** Explained in Ch 02 (`IS/NOT`), Ch 05 (Interactive Demo + 3 Queue screenshots), Ch 09 (`mf-flow-strip`: `ai.propose → Human Review → ai.approve → ai.execute`), and Ch 12 (FAQ #2).
- **Licensing / DPAPI / 30-Min Trial Repeated 4×:** Explained in Ch 02, Ch 10 (`Ed25519 Licensing & DPAPI` + `Export Entitlement Gating`), Ch 11 (Cards + Matrix + 2 Modals + 3-step Activation + 6-step Order Grid), and Ch 12 (FAQs #6–#9).
- **WhatsApp Contact CTAs Repeated 7×:** Topbar offer link, Ch 11 Pro card, Ch 11 WhatsApp sales band (4 buttons), `#early-access` footer note, `#team` cards (2 WhatsApp buttons), `#support` final CTA, and the persistent floating WhatsApp FAB.

### 3.6 Animation Quality (`7.6 / 10`)
- **Strengths:** Zero main-thread jank (`TBT: 0 ms`), native CSS scroll-timeline playhead bar, tactile step transitions in `#mfd-demo`, subtle `-2px` card hover lifts, and complete `prefers-reduced-motion` disabling.
- **Weaknesses:**
  - The Ch 07 `"Conceptual Color Look Comparison"` (`#mfc-compare-stage`) compares two abstract CSS radial gradients rather than an actual ungraded vs LUT-graded video frame, which feels synthetic next to real NLE UI.
  - Zero real motion capture (no short WebM/MP4 loop of playhead scrubbing, waveform playback, or real-time MCP clip insertion).

### 3.7 Screenshot Quality (`4.8 / 10`)
- **Technical Encoding:** 10/10 — sharp WebP conversion (`9 KB` to `81 KB`), proper `width`/`height` attributes (`CLS: 0.004` desktop / `0` mobile), accessible lightbox zoom (`mf-lightbox`).
- **Editorial Content Quality:** 2/10 —
  - 6 workspace/tab screenshots show an **empty timeline and black preview monitor**.
  - 5 full-window tab captures (`effects`, `transitions`, `titles`, `audio-mixer`, `revisions`) are uncropped `1360×840` frames where the relevant UI occupies less than 30% of the image area.
  - 3 AI Queue screenshots expose raw QA test rationales (`"Wave 2A Gate B/C01 acceptance test"`) and blurred legacy `Upgrade ₹500` chrome.

### 3.8 CTA Visibility & Hierarchy (`5.2 / 10`)
- A first-time visitor looking to **Download Free** or **Buy Pro** faces conflicting signals:
  - Header button says `Request Early Access` (`#early-access`, `scrollY: 18,400px`).
  - Hero primary button says `See AI Workflow ↓` (`#ai-workflow`), secondary says `Request Early Access / Demo`.
  - Topbar says `Purchase Motion Forge at ₹1,000 ... Claim on WhatsApp`.
  - Actual Windows installer button (`DOWNLOAD FOR WINDOWS`) is neither in the header nor in the hero — it sits inside Chapter 11 at `scrollY: 16,271px` (desktop) / `24,531px` (mobile), *below* the Starter/Trial cards whose own buttons skip `#download` and jump to `#early-access`!

### 3.9 Mobile Usability (`768px` & `390px`) (`7.4 / 10`)
- **Strengths:** Zero horizontal page overflow across all viewports; touch targets on primary buttons (`46px`), hamburger (`44×44px`), theme toggle (`44×44px`), and role chips (`44px`) pass WCAG 2.5.8; tables scroll cleanly inside `.mf-table-wrap`.
- **Deficiencies Found:**
  1. `390px` top offer bar wraps to 3 lines (`113.2px`), consuming `182px` together with `.mf-header` on initial load.
  2. Active chapter pill in `.mfc-subnav` scrolls off-screen right without auto-centering on `768px` and `390px`.
  3. At `768px`, `.mf-grid-3` drops prematurely to `1fr` (`max-width: 768px`) instead of maintaining a balanced 2-column tablet layout (`max-width: 640px` for 1-col).
  4. Floating WhatsApp button (`bottom: 12px; right: 12px`) overlaps bottom-right content frames while scrolling (`10-mf-390-hero.png`, `11-mf-390-ai-workflow.png`).
  5. Chrome DevTools Accessibility audit flagged 1 unlabeled form field (`input[name="_honey"]` lacks `aria-label`, and `<label>Primary Role (Optional)</label>` lacks `for`).

### 3.10 Page Loading & Visual Performance (`9.2 / 10`)
- **Verified Metrics (`AUDIT/WEBSITE_MOTION_FORGE/PHASE02/lighthouse-summary.json` + Live Edge Check):**
  - **Desktop:** Performance `95`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP: 1.1s`, `LCP: 1.1s`, `CLS: 0.004`, `TBT: 0ms`).
  - **Mobile:** Performance `91`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP: 2.6s`, `LCP: 2.9s`, `CLS: 0`, `TBT: 0ms`).
- **Remaining Performance Drag:** Mobile FCP/LCP (`2.6s` / `2.9s` under simulated Slow 4G) is primarily caused by loading the 81.2 KB render-blocking ERP `style.css` (which triggers an extra `@import` round-trip to Google Fonts) plus `motion-forge.css` (33.7 KB) + `motion-forge-cinematic.css` (39.9 KB) = **154.8 KB render-blocking CSS** on a single page. Decoupling Motion Forge from ERP `style.css` in the 3-page redesign will cut CSS payload by >60% and push Mobile Performance to **97–100**.
