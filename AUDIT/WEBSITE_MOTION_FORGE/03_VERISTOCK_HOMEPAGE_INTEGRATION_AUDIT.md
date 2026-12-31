# 03 — VeriStock Pro Homepage Integration Audit

**Source File:** `C:\Users\sm\Desktop\veristock-website\index.html` (3,135 lines, 209,023 bytes)  
**Stylesheet:** `assets/css/style.css` (3,440 lines)  
**Visual Evidence:** `PHASE01_MOTION_FORGE_AUDIT/screenshots/live/live-home-1440.png`, `gate/home-gate-1440.png`, `gate/home-gate-dark-1440.png`, `gate/home-gate-375.png`  
**Status:** Read-Only Forensic Audit Complete

---

## 1. Current Motion Forge Touchpoints on the Main Homepage

Based on grep and manual inspection of `index.html`, Motion Forge currently appears in **only 3 places**:

| Location | Line(s) | Current Implementation | Visibility / Discovery Rating |
| --- | --- | --- | --- |
| **Header stacked brand pill** (`#header-motion-forge-gate`) | L221–224 | Small `0.68rem` dark-teal pill (`Motion Forge ↗`) stacked underneath the `VERISTOCK PRO` logo inside `.brand-stack` | **Low–Medium** (easy to mistake for a version badge/sub-label; crowded bar) |
| **Top Nav `Products` link** | L231 | Generic text link `Products` pointing to `products/index.html` | **Low** (indirect — requires 2 clicks to reach Motion Forge) |
| **Footer `Product` column** | L3026–3027 | `All Products Hub` + `Motion Forge (Desktop)` text links | **Very Low** (buried at bottom of 3,135-line page) |

**What does NOT exist on the homepage today:**
- **Zero** mention in the top announcement bar (L199–206 — only promotes Pulse Reels, 30-Sec Onboarding, Electronics ERP)
- **Zero** mention in the hero section (`<h1>`, subtitle, CTAs, or stat pills)
- **Zero** dedicated Motion Forge featured showcase section anywhere in the scroll flow (unlike `VeriStock Connect`, `VeriStock Pulse`, `VeriStock Explore`, and `Electronics Suite`, which each get full-width glowing showcase sections!)
- **Zero** cross-link from `VeriStock Pulse` (short video reels!) to `Motion Forge` (desktop video editor!) — an obvious natural ecosystem bridge!

---

## 2. Visual Issues Spotted in Current Homepage Screenshots

1. **Desktop Header Crowding (`gate/home-gate-1440.png`, `gate/home-gate-dark-1440.png`):**
   - Contains: `VERISTOCK PRO` + stacked `Motion Forge ↗` + **10 nav items** (`Products`, `Features`, `How It Works`, `Explore B2C LIVE`, `Pulse REELS`, `Connect B2B`, `Industries ▾`, `Pricing`, `FAQ`, `Contact`) + Theme toggle + `Web Portal` + `Get App`.
   - At `1440px`, almost every pixel is occupied; at `1024px–1280px` it risks wrapping or tight compression.
2. **Mobile Announcement Bar Wrapping (`gate/home-gate-375.png`):**
   - At `375px`, the green `NEW UPDATE` pill wraps vertically into an awkward tall oval (`NEW` / `UPDATE`).
3. **Hero Vertical Positioning:**
   - The stacked `Motion Forge` badge pushes the logo taller inside the navbar and sits visually disconnected right above `"Run Your Business. Not Your Problems."`.
4. **Inconsistent Theme Tone:**
   - Homepage defaults to **light mode** (`live-home-1440.png`), while Motion Forge defaults to **dark studio mode** (`#07090F` / `#0a0c10`). A dark cinematic showcase band on the homepage (mirroring the existing dark `#connect`, `#pulse`, and `#explore` bands already in `index.html`!) bridges both identities cleanly without breaking VeriStock Pro ERP branding.

---

## 3. Recommended Homepage Integration Strategy (Without Breaking ERP Focus)

VeriStock Pro ERP remains the **primary** homepage product. Motion Forge should be discovered naturally as the flagship **SM Technologies Creative Software** companion — especially linked to creators and merchants making **Pulse / Explore Reels**.

### A. Keep & Clean Up Header Navigation
- Keep `#header-motion-forge-gate` (or evaluate moving it cleanly into the `Products` dropdown menu containing `Motion Forge (Desktop Video Editor)`, `VeriStock Pro ERP`, and `WAKT Suite` to reduce header crowding).
- Keep the direct `Products` nav link pointing to `products/index.html`.
- Do **not** replace the `Get App` / `Web Portal` primary ERP CTAs.

### B. Add One High-Impact Mid-Page Featured Showcase Section (`#motion-forge-spotlight`)
- **Best Placement:** Immediately after `#pulse` (VeriStock Pulse Video Reels) or `#explore` (Dukaan Reels), OR right before `#contact`/footer as a distinct *"From SM Technologies — Beyond ERP"* ecosystem showcase.
- **Recommended Narrative Placement:** Right after **`#explore`** (or right before `#pricing`/`#faq`) with a clean dark obsidian gradient (`#0A0C10` → `#11151D` with `#14B8A6` teal-cyan border glow matching Motion Forge's real `tokens.css`), featuring:
  - Eyebrow: `SM TECHNOLOGIES • DESKTOP CREATIVE STUDIO`
  - Headline: `Motion Forge — AI creates. Humans control.`
  - 1-sentence value prop explaining Windows 64-bit desktop video editing + approval-gated AI agent collaboration (useful for creators, YouTubers, agencies, AND merchants editing Pulse/Explore reels!).
  - Real **populated** Motion Forge studio screenshot (not the empty project!).
  - 3 compact highlight pills (`Multi-Track Timeline`, `MCP AI Agent Ready`, `Local-First Privacy`).
  - Dual CTA: Primary `Explore Motion Forge →` (`products/motion-forge/index.html`) + Secondary `All Products` (`products/index.html`).

### C. Subtle Hero Ecosystem Mention (Low-Disruption Option)
- Add a single subtle pill or inline link below the hero live-stat pills (or inside a compact "Also from SM Technologies" line) rather than diluting the ERP headline.

### D. Cross-Page Navigation Consistency
- Ensure `pages/other-products/index.html`, `pages/support/index.html`, and `products/index.html` maintain consistent links to `/products/motion-forge/`.
- Keep the **existing URL `/products/motion-forge/` unchanged** so all existing QR codes, WhatsApp links, Google Search indexes, and social shares remain intact.

---

## 4. Risk Assessment for Homepage Edits

- **Low Risk:** Adding a self-contained `<section id="motion-forge-spotlight">` in `index.html` with scoped `.mf-spot-*` classes in `assets/css/style.css` (or loading a tiny deferred CSS file) — zero changes to ERP simulator, verticals hub, pricing, or FormSubmit logic.
- **Medium Risk:** Modifying the main `<header>` nav structure — test carefully across `1440px`, `1280px`, `1024px`, `768px`, and `375px` to avoid breaking the sticky header, scroll progress bar, or mobile slide-out drawer.
- **Governance Rule:** Keep all existing compliance links (`/privacy.html`, `/terms.html`, `/account-deletion/`) untouched.
