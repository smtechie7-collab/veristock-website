# 08 — Animation & Frontend Technology Comparison

**Context:** `veristock-website` is a **zero-framework, zero-build Vanilla HTML5/CSS3/ES6 JS** site hosted on Cloudflare Pages with **strict CSP (`script-src 'self'`, `style-src 'self'`)** on `/products/*`.  
**Constraint:** Do not recommend installing everything; select the **smallest suitable stack**.

---

## 1. Comprehensive Technology Comparison Matrix

| Technology | Runtime JS Size (gzip) | GPU / 60fps Perf | Mobile Behavior | Browser Support | CSP Compatibility (`/products/*`) | Maintenance & Build Complexity | Fits `AGENTS.md`? |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| **CSS Transitions + `@keyframes` + `position: sticky`** | **0 KB** | Excellent (GPU `transform`/`opacity`) | Excellent | 100% Universal | Perfect (external CSS only) | **Minimal** | **YES — Core Choice** |
| **Vanilla `IntersectionObserver` + `rAF` Scroll Progress** | **~1.5 KB** | Excellent (passive, off main-thread layout thrash) | Excellent | 99%+ (`IE` unsupported; graceful visible fallback) | Perfect (self-hosted ES6 file) | **Minimal** | **YES — Core Choice** |
| **Native CSS Scroll-Driven Animations (`animation-timeline: view()`)** | **0 KB** | Best (compositor thread, zero JS!) | Great where supported; progressive fallback | Chrome 115+, Edge 115+, Safari 18+ (Firefox behind flag/rolling out) | Perfect | **Minimal** | **YES — Progressive Enhancement** |
| **Short Optimized `<video>` (WebM VP9/AV1 + MP4 H.264) + WebP Poster** | **0 KB JS** (`2–4 MB` lazy-loaded media) | Great if muted & hardware-decoded | Disable autoplay on mobile/save-data; use poster | 99%+ | Perfect (`default-src 'self'`) | Low (one-time encode) | **YES — Optional for Hero/Real Demo** |
| **GSAP + ScrollTrigger** | ~28–45 KB gzip (self-hosted) | Excellent | Good (can jank on low-end mobile pin if misused) | 99%+ | Needs self-hosted copy (no CDN per CSP!) | Medium — adds vendor JS + license awareness (commercial Club plugins vs core) | **Discouraged** unless complex timeline scrubbing proves CSS/IO insufficient |
| **Framer Motion** | ~35–55 KB+ (requires React!) | Excellent | Good | 99%+ | **Incompatible** without introducing React + bundler | **Very High** — breaks zero-framework rule | **NO — Rejected** |
| **Lottie (`lottie-web` / dotLottie)** | ~50–100 KB gzip + JSON assets | Moderate (SVG heavy on mobile; Canvas better) | Drains battery on complex paths | 98%+ | Needs self-hosted JS; `eval` concerns in expression mode | Medium–High (After Effects export pipeline) | **NO — Overkill** |
| **WebGL / Three.js** | ~150 KB+ gzip + shaders | High GPU load / fan spin on laptops | Poor battery & thermal on mid-range Android phones | 95%+ | High complexity, shader fallback needed | **Very High** | **NO — Unjustified** for a desktop video editor showcasing real screenshots |

---

## 2. Recommended Minimal Stack (Winner)

Keep the stack **100% zero-dependency, zero-bundler, zero-CDN**:

1. **Foundation (0 KB JS):**
   - Pure CSS3 `@keyframes`, GPU-composited `transform`/`opacity`/`clip-path` transitions, `position: sticky` narrative pinning, and CSS `data-*` state selectors (strict CSP safe!).
2. **Scroll Choreography (~2 KB custom ES6 JS):**
   - Extend `motion-forge.js` (or add `motion-forge-cinematic.js`) using:
     - `IntersectionObserver` for staggered reveals & active sticky-chapter tracking (`threshold` + `rootMargin`).
     - Throttled `requestAnimationFrame` scroll listener (matching `main.js`'s existing pattern!) driving subtle `--mf-scroll-p` CSS progress variables / hairline progress bar / gentle timeline horizontal pan.
     - Note on strict `style-src 'self'`: verify in Chrome whether `el.style.setProperty('--p', val)` triggers CSP violations on `/products/*`. If blocked by strict `style-src`, switch to discrete CSS step classes (`data-scroll-band="1..10"`) or native CSS `animation-timeline: scroll()/view()` inside `@supports`!
3. **Progressive Enhancement (0 KB JS):**
   - `@supports (animation-timeline: view())` for silky native compositor-thread parallax & scale curves in Chromium/Safari browsers.
4. **Interactive Visuals (~12 KB custom ES6 JS):**
   - `motion-forge-demo.js` for the 7-step interactive AI Agent Workflow Simulator (Report 07).
   - Pure HTML `<input type="range">` + CSS `clip-path` for a touch-friendly Before/After Color Grade slider.
5. **Selective Real Video (Optional, Lazy):**
   - Single real 15–30s desktop workflow demo (`WebM` + `MP4` fallback, `preload="none"` or click-to-play, crisp WebP poster) — **never** heavy auto-playing full-screen hero video on mobile!
6. **Mandatory Reduced Motion:**
   - Wrap all motion enhancements in `@media (prefers-reduced-motion: reduce)` fallbacks so users sensitive to motion get an immediate, crisp, static layout.

---

## 3. Why We Explicitly Reject Framer Motion, Lottie & WebGL

- **Framer Motion** requires React + bundler, directly conflicting with `veristock-website`'s `AGENTS.md` §1.1 & §5.1 and Cloudflare zero-build deployment.
- **Lottie** adds 50–100 KB+ JS and risk of `unsafe-eval` expression CSP conflicts for animations that crisp real desktop screenshots + CSS transitions communicate more authentically.
- **WebGL / Three.js** hurts LCP, mobile battery, and Indian mid-range Android devices while distracting from the **real** Motion Forge desktop UI.
- **GSAP + ScrollTrigger** is kept strictly as a **contingency fallback** only if, during Phase 02 prototyping, CSS `animation-timeline` + `IntersectionObserver` + `rAF` cannot achieve a Founder-approved hero scroll scrub sequence (and if adopted, it would require explicit Founder waiver of `AGENTS.md` §1.1 + self-hosting under `assets/js/vendor/`).
