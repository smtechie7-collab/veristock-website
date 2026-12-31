# 12 — Phase 02 Implementation Roadmap

> **STATUS:** `PLANNING ONLY — PHASE 02 NOT AUTHORIZED`  
> Every stage below is gated on explicit Founder sign-off before editing any file in `C:\Users\sm\Desktop\veristock-website`.

---

## Dependency Graph Overview

```
STAGE 04 (Real Screenshots & Media Capture) ──┐
                                              ▼
STAGE 01 (Homepage Spotlight)   STAGE 02 (Cinematic Hero) ──► STAGE 03 (Storytelling Chapters)
                                                                      │
                                                                      ▼
                                                              STAGE 05 (Interactive AI Demo)
                                                                      │
                                                                      ▼
                                                              STAGE 07 (Scroll Choreography & Motion)
                                                                      │
                                                                      ▼
                                                              STAGE 08 (Pricing, FAQ & Conversion)
                                                                      │
                                                                      ▼
                                                              STAGE 09 (Mobile, A11y, Perf & SEO)
                                                                      │
                                                                      ▼
                                                              STAGE 10 (Final QA & Founder Acceptance)

STAGE 06 (Real Desktop AI Integration) — SEPARATE TRACK inside C:\Users\sm\Desktop\MotionForge (optional desktop enhancements only; existing MCP + LiveBridge already work!)
```

---

## Stage-by-Stage Execution Plan

### STAGE 01 — Homepage Motion Forge Integration
- **Files Likely to Change:** `index.html`, `assets/css/style.css` (minor scoped additions for `#motion-forge-spotlight` + fix `375px` announcement pill wrapping), optionally `pages/other-products/index.html` for copy consistency.
- **Technical Implementation:** Add a self-contained dark obsidian `#motion-forge-spotlight` section on `index.html` (placed right after `#explore` or before `#pricing`), displaying a real populated Motion Forge screenshot, 3 compact pills (`Multi-Track Timeline`, `MCP AI Agents`, `Local-First Privacy`), and dual CTAs (`Explore Motion Forge →`, `All Products`). Refine mobile `NEW UPDATE` pill wrapping (`white-space: nowrap; flex-shrink: 0;`). Consider cleaning header crowding via a compact `Products` dropdown (Founder decision).
- **Dependencies:** Populated hero screenshot from Stage 04 (can temporarily prototype after Stage 04 completes).
- **Complexity:** Low–Medium.
- **Risks:** Crowding/breaking homepage sticky header or scroll reveal on mobile.
- **Acceptance Criteria:** Homepage showcases Motion Forge naturally in scroll flow; zero regression on ERP simulator, verticals hub, contact form, or header across `1440px`, `1280px`, `768px`, `375px`.
- **Testing Strategy:** Multi-viewport Chrome CDP screenshots + console/overflow check + click-through to `/products/motion-forge/`.

### STAGE 02 — Cinematic Hero Experience
- **Files Likely to Change:** `products/motion-forge/index.html`, `assets/css/motion-forge-cinematic.css` (new scoped stylesheet), `assets/css/motion-forge.css`.
- **Technical Implementation:** Replace hero layout with full-viewport dark obsidian cinematic stage (`#0A0C10`), authentic **Windows** window chrome (remove macOS dots & `"Debug Build Capture"` label!), populated studio screenshot/WebP poster, subtle scroll parallax lift, crisp H1 (`AI creates. Humans control.`), aligned CTAs (`See AI Workflow ↓` + `Request Early Access / Demo` matching `v0.1.0` Internal Preview truth!), and sticky timeline-style anchor sub-nav appearing below hero.
- **Dependencies:** Stage 04 populated hero capture.
- **Complexity:** Medium.
- **Risks:** LCP slowdown if hero asset is oversized PNG or autoplay video.
- **Acceptance Criteria:** Hero loads cleanly above fold at `1440×900`, `1280×720`, `768×1024`, and `375×812`; LCP image `< 100 KB` WebP with `fetchpriority="high"` and accurate `width`/`height`.
- **Testing Strategy:** Lighthouse / Core Web Vitals check + visual review at 4 viewports + reduced-motion test.

### STAGE 03 — Product Storytelling Sections (12-Chapter Flow)
- **Files Likely to Change:** `products/motion-forge/index.html`, `assets/css/motion-forge-cinematic.css`.
- **Technical Implementation:** Convert flat 13-card feature wall into engaging alternating chapters: (2) Future of Video Editing contrast statement, (3) Sticky Workspace Tour (`position: sticky`), (4) Intelligent Media Organization, (6) Multi-Track Timeline Control close-up, (7) VFX/Titles/Transitions Bento + Before/After Color Grade CSS `clip-path` slider, (8) 6-Bus Audio DSP & Sync, (9) Revision Intelligence & Taste Memory, (10) Performance & Honest Architecture (`IMPLEMENTED / IN DEVELOPMENT / PLANNED` — **reconciling the FFmpeg 7.1.6 LGPLv3 contradiction!**).
- **Dependencies:** Stage 04 real screenshots.
- **Complexity:** Medium–High.
- **Risks:** Over-dense text or awkward sticky behavior on tablet/mobile.
- **Acceptance Criteria:** Every chapter accurately reflects real Motion Forge code; zero fake UI; FFmpeg status consistent across entire page; sticky panels unpin cleanly below `1024px`.
- **Testing Strategy:** Full-page scroll audit (`1440px`, `768px`, `375px`) + factual cross-check against `MotionForge` source.

### STAGE 04 — Application Screenshot & Visual System (Prerequisite Media Pack)
- **Files Likely to Add:** `assets/images/motion-forge/*.webp` (+ optimized `.png` fallbacks if needed) and optional `assets/media/motion-forge/workflow-demo.{webm,mp4}` + poster.
- **Technical Implementation:** Capture **real Windows desktop screenshots** from Motion Forge using a visually rich, populated sample project (no empty `0.00 s` timelines, no private data, no QA test emails, no fake prices):
  1. Populated Studio Workspace (multi-track V1/V2/FX/A1/A2 + waveforms + preview frame)
  2. Zoomed Multi-Track Timeline close-up
  3. Real `AiAgentConnectModal` (MCP config + Bridge Active)
  4. Real `AudioMixerPanel` (6-bus DSP)
  5. Effects / Transitions / Titles / Graded frame (plus before/after grade pair)
  6. Real `ExportWorkstation` modal
  7. Real `RevisionIntelligencePanel` / `CapabilitiesHubPanel`
  8. Existing `ai-approval-queue.png` (re-encoded to WebP with accurate dims)
- **Dependencies:** Running Motion Forge desktop build on Founder's Windows PC.
- **Complexity:** Medium (requires manual/scripted clean sample project capture).
- **Risks:** Exposing private paths/tokens or capturing debug overlays — inspect every screenshot before committing!
- **Acceptance Criteria:** All assets `< 120 KB` WebP (except optional `< 4 MB` lazy video), accurate `width`/`height`, zero macOS chrome, zero PII.
- **Testing Strategy:** Visual inspection + file size check + aspect ratio verification.

### STAGE 05 — Interactive AI Agent Workflow Demonstration
- **Files Likely to Add/Change:** `assets/js/motion-forge-demo.js` (new, ~12 KB, zero deps), `assets/css/motion-forge-cinematic.css`, `products/motion-forge/index.html`.
- **Technical Implementation:** Build the 7-step interactive Hinglish/English simulation from Report 07: user prompt → MCP inspect logs → scene grouping → proposed tracks → clickable **FDR-05 `Approve & Execute` / `Reject`** gate → clips animating into tracks + SSE event toast → human fine-tune / Taste Memory toast. Use CSS `data-*` attributes (zero inline `style=""`, zero `innerHTML`!). Prominent badge: **`Interactive Workflow Simulation • Mirrors Real MCP + Approval Queue Architecture`**.
- **Dependencies:** Stage 03 chapter container.
- **Complexity:** Medium–High.
- **Risks:** Misleading visitors into thinking the browser controls their local PC; CSP blocking inline styles.
- **Acceptance Criteria:** Plays smoothly step-by-step and via click; `Approve` & `Reject` branches both work; zero CSP violations; works cleanly on `375px` mobile; honors `prefers-reduced-motion`.
- **Testing Strategy:** Automated/manual keyboard + click + mobile + CSP console test.

### STAGE 06 — Real AI Integration Architecture (Optional Desktop Track — Separate Repo)
- **Repository:** `C:\Users\sm\Desktop\MotionForge` (**NOT** `veristock-website`!).
- **Current Status:** **MCP (`motionforge.exe mcp`), Live Bridge (`127.0.0.1` + `X-MF-Token` + ACL), SSE (`GET /events`), 107 tools, and FDR-05 `AiProposalQueue` ALREADY EXIST!**
- **Optional Future Desktop Enhancements (Only If Founder Prioritizes):**
  1. Native shot-boundary / scene-cut detection tool (e.g., FFmpeg `scdet` metadata helper) so external agents get pre-computed cut timestamps without decoding every frame.
  2. Built-in BYOK / local LLM provider implementing `AiProvider` trait in `crates/motionforge_app/src/ai/provider.rs` (currently `NullOfflineProvider`).
  3. Record a real 30–60s video of **Antigravity** driving **Motion Forge** over MCP for embedding on the website!
- **Dependencies:** Separate Founder authorization for desktop repo work.
- **Complexity:** High (Rust + Tauri + QA), whereas recording a real demo clip is Low.
- **Risks:** Never weaken Live Bridge ACL or CORS to expose localhost to web pages.

### STAGE 07 — Scroll Animations & Interactions
- **Files Likely to Change:** `assets/js/motion-forge.js` (or new `assets/js/motion-forge-cinematic.js`), `assets/css/motion-forge-cinematic.css`.
- **Technical Implementation:** Progressive-enhancement `IntersectionObserver` reveals (default visible without JS!), `rAF`-throttled timeline-playhead scroll progress hairline, sticky workspace step switcher, `@supports (animation-timeline: view())` subtle parallax, pure CSS animated audio visualizer bars, keyboard-accessible before/after slider, and complete `@media (prefers-reduced-motion: reduce)` support.
- **Dependencies:** Stages 02, 03, 05.
- **Complexity:** Low–Medium.
- **Risks:** Strict `style-src 'self'` CSP rejecting `element.style.setProperty`; mobile jank if animating non-composited properties.
- **Acceptance Criteria:** 60fps smooth scroll using only `transform`/`opacity`/`clip-path`; zero CSP warnings; instant static render when `prefers-reduced-motion: reduce`.
- **Testing Strategy:** Chrome DevTools Performance trace + CSP console check + Reduced Motion emulation.

### STAGE 08 — Pricing, FAQ & Conversion Improvements
- **Files Likely to Change:** `products/motion-forge/index.html`, `assets/css/motion-forge-cinematic.css`, `products/motion-forge/privacy.html` & `terms.html` (only if copy sync needed).
- **Technical Implementation:** Add scannable `Free` vs `30-Min Trial` vs `Pro (TBA)` comparison matrix table, align Hero & Commercial CTAs (`Request Commercial Offer` / `Request Demo` / `Request Internal Preview Access`), add 3-step *How License Activation Works* strip, add creator role selector chips to Early Access form, expand FAQ 8 → 12 items (MCP agents, codecs/FFmpeg, SmartScreen, Early Access timing), keep `v0.1.0` unsigned preview disclosure & 6-step WhatsApp manual verification intact.
- **Dependencies:** Founder confirmation of exact FAQ wording & FFmpeg/preview copy.
- **Complexity:** Low.
- **Risks:** Accidentally implying active checkout or public downloads — forbidden!
- **Acceptance Criteria:** Zero fake prices/ratings/downloads; all WhatsApp pre-filled links verified; Early Access form submits honestly with consent + honeypot + error recovery.
- **Testing Strategy:** Link audit + form validation & network-abort failure test (no live spam).

### STAGE 09 — Mobile, Accessibility, Performance & SEO Optimization
- **Files Likely to Change:** `products/motion-forge/index.html`, `assets/css/motion-forge-cinematic.css`, `assets/css/motion-forge.css`, `sitemap.xml`, `manifest.webmanifest`.
- **Technical Implementation:** Fix intrinsic `width`/`height` on all images, add explicit `Inter` + `JetBrains Mono` Google Fonts `<link>` (matching `_headers` CSP), add `FAQPage` JSON-LD alongside `SoftwareApplication`, reconcile `<meta>` CSP with `_headers`, bump mobile touch targets (`>= 44px`), prevent WhatsApp FAB overlap on `375px` hero, update `sitemap.xml` `<lastmod>` & `manifest.webmanifest` ("18 business types"), verify apex vs `www.` Cloudflare redirect.
- **Dependencies:** Stages 01–08.
- **Complexity:** Low–Medium.
- **Risks:** Strict CSP blocking fonts or Cloudflare analytics beacon if mismatched.
- **Acceptance Criteria:** Lighthouse Mobile/Desktop targets (`Performance >= 90`, `Accessibility >= 95`, `Best Practices = 100`, `SEO = 100`); `0` console/CSP errors; `0` horizontal overflow at `375px`, `768px`, `1280px`, `1440px`.
- **Testing Strategy:** Automated Lighthouse/CDP pass + W3C HTML check + keyboard-only navigation pass.

### STAGE 10 — Final QA & Founder Acceptance Audit
- **Deliverable:** Post-implementation QA ledger, fresh desktop/tablet/mobile/full-page screenshots, live smoke test checklist (WhatsApp OG card preview, single Early Access test submission, Cloudflare `curl -I` header verification).
- **Dependencies:** Stages 01–09 complete.
- **Complexity:** Low.
- **Acceptance Criteria:** Explicit Founder approval before Git commit, push, or Cloudflare Pages deployment.
