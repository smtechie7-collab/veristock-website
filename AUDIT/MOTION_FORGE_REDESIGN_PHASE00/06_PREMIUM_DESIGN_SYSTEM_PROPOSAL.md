# 06 — PREMIUM DESIGN SYSTEM PROPOSAL (GATE 00-F)

- **Brand Identity:** Motion Forge Studio by SM Technologies — *"AI creates. Humans control."*
- **Visual Benchmark:** Flagship professional desktop NLE & creative workstation brands (DaVinci Resolve, Linear, Raycast, Cursor) — precision dark-room ergonomics, tactile timeline geometry, high-contrast telemetry typography, and zero generic SaaS fluff.
- **Technical Constraint Compliance:** 100% Pure Vanilla CSS3 + ES6 JS (`AGENTS.md` §1.1), Zero external frameworks, Zero inline `style=""` attributes (100% compatible with `/products/*` strict CSP `style-src 'self' https://fonts.googleapis.com`), and decoupled from the 81 KB ERP `style.css`.

---

## 1. Standalone CSS Architecture Proposal

Replace the current 3-file cascade (`style.css` 81.2 KB + `motion-forge.css` 33.7 KB + `motion-forge-cinematic.css` 39.9 KB = **154.8 KB**) on `/products/motion-forge/*` with **one cohesive, self-contained design system stylesheet**:
- `assets/css/motion-forge-studio.css` (**target < 38 KB uncompressed / ~7 KB Brotli**), containing self-sufficient tokens, reset, shared VeriStock+MotionForge header gate, footer, 3-page layout primitives, interactive AI demo, pricing tables, and lightbox — cutting render-blocking CSS by **>75%**.
- *(Note: `products/index.html` and `index.html` remain untouched or keep their existing stylesheets so zero regressions occur on VeriStock Pro ERP pages!)*

---

## 2. Color Palette & Surface Elevation Tokens

Motion Forge is a **dark-room video editing workstation**. Rather than maintaining a fragile half-dark/half-light hybrid mode where studio modals clash against white backgrounds, the Motion Forge 3-page product suite should adopt an **Authoritative Dark Studio Palette** (mirroring Motion Forge Desktop's actual `tokens.css`), with curated semantic elevation layers:

```css
:root {
  /* ── Studio Canvas & Elevation Surfaces ── */
  --mfs-bg-canvas:        #07090E;   /* Deep Obsidian Root Canvas */
  --mfs-bg-section-alt:   #0B0E16;   /* Alternating Chapter Band */
  --mfs-surface-1:        #101521;   /* Standard Card / Bento Surface */
  --mfs-surface-2:        #161D2D;   /* Interactive Hover & Input Surface */
  --mfs-surface-3:        #1D263B;   /* Active Control / Selected Tab */
  --mfs-surface-glass:    rgba(16, 21, 33, 0.74);

  /* ── Precision Hairline Borders ── */
  --mfs-border-subtle:    rgba(148, 163, 184, 0.12);
  --mfs-border-default:   rgba(148, 163, 184, 0.20);
  --mfs-border-strong:    rgba(148, 163, 184, 0.34);
  --mfs-border-accent:    rgba(45, 212, 191, 0.42);

  /* ── Brand & Editorial Accents (Harmonized with AGENTS.md & Desktop UI) ── */
  --mfs-cobalt:           #1A56DB;   /* SM Technologies / VeriStock Primary Action Cobalt */
  --mfs-cobalt-bright:    #3B82F6;   /* Hover / Focus Ring Cobalt */
  --mfs-teal:             #14B8A6;   /* Motion Forge Studio Signature Teal (MCP / Playhead) */
  --mfs-teal-bright:      #2DD4BF;   /* High-Contrast Telemetry Teal (>= 10.4:1 on #07090E) */
  --mfs-amber:            #F59E0B;   /* PRO Entitlement / Approval Gate Pending */
  --mfs-success:          #22C55E;   /* Verified / Approved Execution / Ed25519 Valid */
  --mfs-danger:           #EF4444;   /* Playhead Red / Rejected Proposal / Security Block */

  /* ── Typography Hierarchy (WCAG AA/AAA Verified on #07090E & #101521) ── */
  --mfs-text-primary:     #F8FAFC;   /* Contrast 19.1:1 */
  --mfs-text-secondary:   #CBD5E1;   /* Contrast 13.2:1 */
  --mfs-text-muted:       #94A3B8;   /* Contrast  7.1:1 (AAA normal text) */
}
```

---

## 3. Typography System

- **Primary UI & Display Font:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` (loaded via non-blocking `<link rel="stylesheet" ... display=swap>`, zero CSS `@import`).
- **Technical, Timecode, Checksum & Pricing Font:** `'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, monospace` (`font-variant-numeric: tabular-nums`).

| Token / Role | Fluid Size (`clamp`) | Weight | Line Height | Letter Spacing | Usage |
| --- | --- | :---: | :---: | :---: | --- |
| **Display Hero (`h1`)** | `clamp(2.35rem, 5.2vw, 4.25rem)` (`37.6px–68px`) | `800` | `1.05` | `-0.035em` | Page 01 Hero headline (trimmed from `76px` so >55% of studio window appears above `1280×800` fold). |
| **Page Title (`h1` subpages)** | `clamp(2.1rem, 4.2vw, 3.35rem)` | `800` | `1.08` | `-0.03em` | Page 02 (Features) & Page 03 (Pricing & Download) top headers. |
| **Section Heading (`h2`)** | `clamp(1.75rem, 3.1vw, 2.5rem)` | `800` | `1.14` | `-0.025em` | Primary section titles. |
| **Card / Engine Title (`h3`)** | `1.1875rem` (`19px`) | `700` | `1.3` | `-0.015em` | Standardized across all bento, feature, and plan cards (fixing current `15.2px–24px` drift). |
| **Lead Copy** | `clamp(1.02rem, 1.4vw, 1.15rem)` | `400` | `1.62` | `0` | Hero & section subtitles (`max-width: 64ch`). |
| **Body Copy** | `0.95rem` (`15.2px`) | `400` | `1.62` | `0` | Card descriptions, table cells, FAQ answers. |
| **Telemetry / Eyebrow** | `0.75rem` (`12px`, `JetBrains Mono`) | `700` | `1.4` | `+0.10em` | Timecodes, version tags, SHA-256 hashes, LUFS specs, MCP tool badges. |

---

## 4. Background Treatments, Glassmorphism & Gradients

1. **Precision Timeline Grid & Atmospheric Lighting:**
   - Subtle top radial studio key-light (`radial-gradient(ellipse 68% 46% at 50% -6%, rgba(20, 184, 166, 0.18), transparent 65%)`) paired with secondary cobalt rim glow (`rgba(26, 86, 219, 0.14)`).
   - NLE Timecode Hairline Dividers preserved only between major structural shifts (max 3 per page instead of 9, keeping them visually special).
2. **Controlled Glassmorphism (GPU-Budgeted):**
   - Apply `backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);` **only** to sticky navigation bars (`.mfs-header`, `.mfs-feature-bar`) and modal overlays (`#mf-lightbox`). Never place `backdrop-filter` on 20+ scrolling bento cards (prevents mobile GPU composite overdraw).
3. **Signature Gradients:**
   - Headline Accent Text: `linear-gradient(92deg, #60A5FA 0%, #2DD4BF 58%, #5EEAD4 100%)`.
   - Primary Action CTA: `linear-gradient(135deg, #1A56DB 0%, #2563EB 100%)` with `0 10px 28px -6px rgba(26, 86, 219, 0.48)` elevation shadow and subtle `1px solid rgba(147, 197, 253, 0.28)` top inner highlight.
   - Pro Featured Plan Border: 1px crisp border (`rgba(45, 212, 191, 0.48)`) + restrained ambient halo (`0 20px 50px -12px rgba(20, 184, 166, 0.16)`).

---

## 5. Core UI Components Specification

### 5.1 Buttons (Strict 44px–48px Touch Compliance)
- **Primary CTA (`.mfs-btn-primary`):** Cobalt gradient, `min-height: 48px`, `border-radius: 12px`, `padding: 12px 24px`, used exclusively for **`Download for Windows`** and **`Buy Motion Forge Pro`**.
- **Studio Teal CTA (`.mfs-btn-teal`):** Solid `#14B8A6` with `#041413` high-contrast dark text (`weight: 700`), reserved for interactive product controls (`Approve & Execute`, `Play Walkthrough`, `Copy SHA-256`).
- **Secondary Surface CTA (`.mfs-btn-secondary`):** `--mfs-surface-1` fill, `--mfs-border-strong` border, hover border `--mfs-teal-bright`, `min-height: 48px`.
- **Assisted Sales CTA (`.mfs-btn-whatsapp`):** Restrained emerald outline surface (`rgba(34, 197, 94, 0.12)` + `#4ADE80`), used only in the Sales/Contact module — never overpowering primary download/checkout buttons.

### 5.2 Cards & Application Frames
- **Standard Radius:** `16px` (`1rem`) on cards and modals (`AGENTS.md` §2.3); `12px` on buttons/inputs; `8px` on monospace spec chips.
- **Populated Windows 11 Studio Frame (`.mfs-win-frame`):**
  - Retains authentic Windows titlebar (`MotionForge Studio v0.1.0 — Documentary_Cut.mforge.json` + `− □ ×` controls).
  - **Mandatory Visual Upgrade Rule:** Every full-workspace screenshot must show a **real populated project** (video frame in Preview Monitor, multi-track clips on `V1`/`V2`/`FX`, audio waveforms on `A1`/`A2`, non-zero cache stats).
  - **Panel Close-Up Rule:** Feature cards on Page 02 (`Effects`, `Transitions`, `Titles`, `6-Bus Mixer`, `Revisions`) must display **tightly framed high-DPI panel crops (`16:10` or `4:3`)** rather than distant `1360×840` uncropped windows.

### 5.3 Multi-Page Navigation Header
- **Left:** `VERISTOCK PRO` shield link (`/`) + `1px` separator + `Motion Forge` active brand gate (`/products/motion-forge/`).
- **Center (Desktop `≥1024px`):** `Overview` (`index.html`) • `Features` (`features/`) • `Pricing & Download` (`pricing/`) • `All Products` (`/products/`). Active page receives `aria-current="page"` with a `2px` `#2DD4BF` bottom indicator bar.
- **Right:** `Download` (`.mfs-btn-secondary .mfs-btn-sm`) + `Buy Pro` (`.mfs-btn-primary .mfs-btn-sm`) + Mobile drawer toggle (`<1024px`).

---

## 6. Motion, Transitions, Responsive Grid & Accessibility Standards

1. **Hover & Micro-Interactions:**
   - `transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s ease, box-shadow 0.2s ease;`
   - Card hover: `transform: translateY(-2px)` + border brighten to `--mfs-border-accent`.
2. **Scroll & Page Choreography:**
   - Top 3px playhead progress bar via native CSS `animation-timeline: scroll(root)` (zero scroll-event main-thread cost on modern Chromium/Firefox/Safari).
   - Section reveal via `IntersectionObserver` (`opacity: 0; translateY(16px)` → `1 / 0`, `0.45s cubic-bezier(0.22, 1, 0.36, 1)`), progressively enhanced via `.mfs-js` class so content is 100% visible if JS is blocked.
   - Smooth cross-page navigation via CSS `@view-transition { navigation: auto; }` progressive enhancement (zero JS bundle weight, instant native fade between `Home ↔ Features ↔ Pricing`).
3. **Harmonized 3-Tier Breakpoint System (Fixing Current 6-Breakpoint Drift):**
   - **Desktop (`≥ 1024px`):** `1200px` max-width container (`24px` side padding), horizontal product nav, 3-col / 4-col / bento multi-column grids.
   - **Tablet (`640px – 1023px`):** **True 2-column grids** (`repeat(2, minmax(0, 1fr))` — fixing the `768px` 1-column collapse!), slide-out drawer nav, auto-centering horizontal pill bars (`scrollIntoView({ inline: 'center', block: 'nearest' })`).
   - **Mobile (`< 640px`):** `16px` side padding, single-column grids, full-width stacked primary CTAs (`min-height: 48px`), compact non-overlapping support button (or tucked cleanly when scrolling forms/modals).
4. **Accessibility & Performance Budgets:**
   - Every `<button>`, `<a>`, and `<input>` (including hidden honeypots via `aria-hidden="true"` + `tabindex="-1"` + `aria-label="Do not fill"`) properly labeled (`0` Chrome DevTools form-field warnings).
   - Minimum `4.5:1` AA contrast on all body/badge text (`7:1+` on primary copy) and `≥ 44×44px` touch targets.
   - Strict `@media (prefers-reduced-motion: reduce)` disabling all transforms, EQ bar pulses, view transitions, and smooth-scroll jumps.
   - **Hard Performance Budget per Page:** HTML `< 55 KB`, CSS `< 38 KB`, JS `< 24 KB`, Hero WebP `< 85 KB`, Total Initial Load `< 220 KB`, Desktop & Mobile Lighthouse **97–100**.
