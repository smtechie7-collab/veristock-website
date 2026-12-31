# 02 — PHASE 02: MOTION FORGE DESIGN SYSTEM SPECIFICATION

- **Stylesheet:** `assets/css/motion-forge-studio.css`
- **Visual Direction:** Deep Obsidian / Cinematic Technology / Professional Creative Studio
- **CSP Posture:** Zero inline `style=""` attributes; zero JS `.style` writes; `style-src 'self' https://fonts.googleapis.com`

---

## 1. Color Token System

### Dark Studio Default (`body.mfs-body`, `.dark`)
| Token | Value | Purpose & WCAG Contrast |
| --- | --- | --- |
| `--mfs-bg-0` | `#07090E` | Primary Deep Obsidian page canvas |
| `--mfs-bg-1` | `#0D111A` | Elevated alternating section canvas |
| `--mfs-surface-1` | `#121723` | Standard card, table, and modal surface |
| `--mfs-surface-2` | `#182030` | Interactive hover & control surface |
| `--mfs-surface-3` | `#1F293D` | Selected tab / active pill surface |
| `--mfs-border` | `rgba(255, 255, 255, 0.10)` | Precision card & section hairline |
| `--mfs-border-strong` | `rgba(148, 163, 184, 0.26)` | Interactive button & input outline |
| `--mfs-border-teal` | `rgba(45, 212, 191, 0.42)` | Active focus & featured Pro card border |
| `--mfs-blue` | `#1A56DB` | Primary brand action blue (harmonized with VeriStock Cobalt) |
| `--mfs-blue-bright` | `#3B82F6` | Hover & gradient highlight blue |
| `--mfs-teal` | `#14B8A6` | Motion Forge signature creative accent teal |
| `--mfs-teal-bright` | `#2DD4BF` | Accessible telemetry & eyebrow teal (`10.8:1` contrast on `#07090E`) |
| `--mfs-text` | `#F8FAFC` | Primary headings & copy (`19.1:1`) |
| `--mfs-text-2` | `#C4CDD9` | Comfortable body copy (`12.4:1`) |
| `--mfs-text-muted` | `#94A3B8` | Metadata, captions, secondary labels (`7.1:1` AAA) |
| `--mfs-amber` / `--mfs-amber-text` | `#F59E0B` / `#FDE68A` | Accessible warning & preview status (`14.9:1` badge text) |
| `--mfs-green` / `--mfs-green-text` | `#22C55E` / `#86EFAC` | Implemented / Verified / Approved status (`13.6:1` badge text) |
| `--mfs-red` / `--mfs-red-text` | `#EF4444` / `#FCA5A5` | Playhead / Rejected / Block indicator |

### Functional Light Theme Override (`body.mfs-body:not(.dark)`)
Preserves working `#theme-toggle` across the VeriStock ecosystem: maps `--mfs-bg-0: #F8FAFC`, `--mfs-surface-1: #FFFFFF`, `--mfs-text: #0F172A`, `--mfs-text-2: #334155`, `--mfs-teal-bright: #0F766E`, while keeping dark-framed authentic application windows (`.mfs-win`, `.mfd-shell`) isolated with crisp dark studio chrome so genuine NLE screenshots never wash out.

---

## 2. Typography & Spacing Scale

- **Primary Font:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **Technical Metadata Font:** `'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, monospace`
- **Scale:**
  - Hero `h1`: `clamp(2.25rem, 4.8vw, 4.1rem)` (`36px–65.6px`), `weight: 800`, `line-height: 1.06`, `letter-spacing: -0.032em`
  - Subpage `h1`: `clamp(2rem, 4vw, 3.25rem)`, `weight: 800`, `line-height: 1.08`
  - Section `h2`: `clamp(1.65rem, 3vw, 2.45rem)`, `weight: 800`, `line-height: 1.14`, `letter-spacing: -0.025em`
  - Card `h3`: `1.15rem` (`18.4px`), `weight: 700`, `line-height: 1.3`
  - Lead paragraph: `clamp(1rem, 1.35vw, 1.125rem)`, `line-height: 1.65`, `max-width: 64ch`
  - Standard copy: `0.95rem`, `line-height: 1.62`
  - Monospace eyebrow/spec: `0.75rem`, `weight: 700`, `letter-spacing: 0.09em`, uppercase
- **Spacing Rhythm:**
  - Container: `max-width: 1220px`, `padding: 0 24px` (`0 16px` at `<480px`)
  - Section padding: `84px 0` desktop, `64px 0` tablet, `52px 0` mobile
  - Card radius: `16px`; Button/Input radius: `10px–12px`; Pill radius: `999px`

---

## 3. Responsive Breakpoints (Tested Across All 8 Target Widths)

| Breakpoint Tier | Viewport Targets Covered | Grid & Navigation Behavior |
| --- | --- | --- |
| **Widescreen / Desktop (`≥ 1024px`)** | `1024px`, `1280px`, `1440px`, `1920px` | Compact `68px` horizontal product header (`Home`, `Features`, `Pricing & Download`, `Support`, `Contact` + theme toggle + `Download` CTA); 2-col hero & splits; 3-col / 4-col feature cards. |
| **Tablet (`640px – 1023px`)** | `768px` | Accessible slide-down navigation drawer (`#mfs-menu-toggle`); **true 2-column feature & pricing grids** (`repeat(2, minmax(0, 1fr))`); 1-column split showcase for wide screenshots. |
| **Mobile (`< 640px`)** | `360px`, `390px`, `430px` | Single-column grids; full-width touch-friendly CTAs (`min-height: 46px–48px`); scrollable horizontal tabs & comparison tables inside bounded containers (`scrollWidth == clientWidth`); compact non-overlapping floating WhatsApp support button. |

---

## 4. Controlled Motion System (4 Categories)
1. **Ambient Background Lighting:** Static GPU-composited radial lighting + subtle CSS scroll-timeline playhead hairline (`@supports (animation-timeline: scroll())`).
2. **Section Entrance Animations:** `.mfs-js .mfs-reveal` via single `IntersectionObserver` (`opacity` + `translateY(14px)`, `0.48s cubic-bezier(0.22, 1, 0.36, 1)`).
3. **Interactive Hover & Focus States:** `-2px` card elevation, crisp `2px solid var(--mfs-teal-bright)` `:focus-visible` rings on all controls.
4. **Product Showcase & Simulator Transitions:** Smooth tab fade-in (`@keyframes mfsPaneFade`) for the 6-tab Product Showcase and `data-step` CSS transitions for the 7-step AI Workflow Simulator.
- **Reduced Motion Guarantee:** `@media (prefers-reduced-motion: reduce)` immediately disables all animations, transitions, and smooth scrolling.
