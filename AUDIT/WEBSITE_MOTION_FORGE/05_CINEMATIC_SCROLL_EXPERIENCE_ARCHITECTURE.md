# 05 — Cinematic Scroll Experience Architecture

**Target Route:** `/products/motion-forge/` (preserved)  
**Architecture Fit:** Zero-Framework Vanilla HTML5 + CSS3 + ES6 JS (CSS Scroll-Driven Animations + `IntersectionObserver` + optional self-hosted lightweight scroll choreography — see Report 08)  
**Core Rule:** Every UI screenshot and capability shown MUST reflect **verified Motion Forge functionality** (no fabricated renders or fake UI).

---

## 1. Visual & Narrative Design Philosophy

Transform `/products/motion-forge/` from a **static documentation/feature-card page** into an **Apple / DaVinci-grade dark studio product film** controlled by the user's scroll:
- **Canvas:** Deep Obsidian `#0A0C10` → `#11151D` with controlled radial teal-cyan (`#14B8A6`) & cobalt (`#1A56DB`) studio lighting.
- **Typography:** Tight geometric display headlines (`Inter` 800, `clamp(2.4rem, 5.5vw, 4.8rem)`, `-0.03em` tracking) paired with crisp `JetBrains Mono` for timecodes (`00:01:24:08`), hashes, revision badges, and MCP tool names.
- **Rhythm:** Alternate **full-bleed pinned/sticky visual showcases** with **clean high-contrast editorial chapters** — avoid repeating identical 3-column card grids down the whole page.
- **Authenticity Badge:** Subtle `Actual Windows Desktop Capture` pill on genuine screenshots; clear `Conceptual Workflow Preview` badge on the interactive AI workflow demo (see Report 07).

---

## 2. Complete 12-Chapter Scroll Architecture

| Ch | Section | Visual Presentation | Required Real Assets | Scroll / Motion Choreography | Text Hierarchy | Mobile Adaptation (`<768px`) | Perf Impact |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | **Cinematic Hero — "AI creates. Humans control."** | Full-viewport centered or asymmetric dark stage with a **Windows 11/10 studio frame** (no macOS dots!) showcasing Motion Forge **populated with a real multi-track project** | New 1920×1080 / 1360×840 populated studio capture (or short muted looping `<video>` WebM/MP4 with WebP poster) | Subtle frame scale-in (`1.04 → 1.0`) + parallax glow lift on scroll (`transform` only, GPU-composited) | Eyebrow → H1 (max 6 words) → 1-line value prop → 2 crisp CTAs (`Request Access / Buy on WhatsApp` + `Watch AI Workflow`) | Stack vertically; show poster/high-res WebP instead of heavy autoplay video on mobile/reduced-motion | Low–Med (preload hero poster `fetchpriority="high"`) |
| **2** | **The Future of Video Editing** | Dramatic editorial contrast statement: *"Traditional editors force you to click everything. Black-box AI deletes your control. Motion Forge puts both on one timeline."* | Minimal timeline timecode strip motif (pure CSS/SVG, zero heavy assets) | Progressive word/line opacity reveal via `IntersectionObserver` | Large display statement + 2-column contrast strip | Single column, generous breathing room | Negligible |
| **3** | **One Workspace. Multiple Tracks.** | **Sticky/Pinned studio tour**: left column scrolls 4 concise callouts (Media Bin, Preview Monitor, Multi-Track Timeline, Inspector & Cache); right column stays pinned and highlights/cross-fades zoomed crops of the real Motion Forge workspace | 4 high-res cropped/annotated captures of populated Motion Forge UI | Sticky `position: sticky` CSS panel + `IntersectionObserver` step activator switching active crop with smooth opacity/scale cross-fade | Numbered steps (`01`–`04`) + 1–2 lines each | Unpin sticky container; render vertical swipeable/stacked cards | Very Low (pure CSS sticky + WebP) |
| **4** | **Intelligent Media Organization** | Visual showcase of Media Bin import, FFprobe probing, proxy generation, verification, color plates, and offline Whisper transcript indexing (clearly distinguish what MCP agents orchestrate vs native) | Real screenshot of populated Media Bin (`Project Media`, `Video/Plates`, `Audio Clips`, `Verify Links`) | Staggered card slide-in + animated metadata tag pills (resolution, codec, fps, proxy badge) | H2 + concise copy + metadata strip | 1-column stack, horizontal scroll chips | Low |
| **5** | **AI-Assisted Editing (Flagship Differentiator)** | Interactive **7-step Conceptual Workflow Simulator** (detailed in Report 07) paired with **real** `AiAgentConnectModal.tsx` and `ai-approval-queue.png` screenshots! | Real screenshot of **AI Agent Connect (MCP)** modal + real `ai-approval-queue.png` | Step-by-step interactive scrubber/timeline + scroll-triggered entrance | Headline + honest `Workflow Demo` vs `Real MCP Architecture` split badges | Vertical stepper with collapsible JSON/tool detail drawer | Low (pure DOM + CSS transitions) |
| **6** | **Professional Timeline Control** | Full-bleed close-up of populated multi-track timeline showing video clips, audio waveforms, FX track, markers, rational-time precision, undo/redo, J/L cuts, slip/slide/ripple edits | Real screenshot of populated multi-track timeline zoomed cleanly | Gentle horizontal pan (`translateX`) tied to scroll progress (clamped, GPU-only) | H2 + 4 compact pill specs | Static horizontally scrollable timeline viewer with pinch/tap zoom | Low |
| **7** | **Visual Effects, Titles & Transitions** | Bento-grid showcase featuring **real** Photo Montage (dual-track slide swipe), 3-layer Hyperlapse Mirror-Wipe Reveal, 3D `.cube` LUT / Color Grade, and Sandboxed HTML VFX Overlays (`window.__MF_SEEK`) | Real captures of Effects tab, Transitions tab, Titles tab, and a graded/composited frame | Bento card hover glow + lazy-loaded before/after grade slider (pure CSS `clip-path` + range input!) | H2 + concise capability cards with `IMPLEMENTED` badges | 1-column bento stack; touch-friendly comparison slider | Low |
| **8** | **Audio Editing & Synchronization** | Dark oscilloscope/mixer band showcasing Motion Forge's real **6-Bus 48kHz Audio DSP Mixer**, Biquad EQ, compressor, auto-ducking, beat detection, pure-Rust SFX synth, EBU R128 loudness, and REAPER `.RPP` export | Real screenshot of `AudioMixerPanel.tsx` + waveform tracks on timeline | Pure CSS animated equalizer bars (paused under `prefers-reduced-motion`) + crisp spec chips | H2 + 3 pillar callouts | Stack cleanly, hide decorative anim on low-power | Negligible |
| **9** | **Advanced Creative Workflow & Safety** | Trust & team-safety showcase: Revision Intelligence, Taste Memory (`collab.teach_rule`), selective rollback, Transaction History, and Shadow Recovery isolation | Real screenshot of `RevisionIntelligencePanel` / `CapabilitiesHubPanel` | Subtle fade-up 3-pillar layout with flow diagram (`ai.propose → Hash Diff → ai.approve → ai.execute`) | H2 + clean technical proof chips | Single column | Negligible |
| **10** | **Performance, Architecture & Rendering** | Split transparent status band separating **Implemented** (Tauri v2 + Rust 7-crate engine, D3D11 + CPU fallback, LRU preview cache, proxy playback) vs **In Development** (60 FPS Full HD zero-readback GPU preview) vs **Planned** (signed installer & auto-updater) | Real screenshot of `ExportWorkstation.tsx` + Storage & Cache telemetry panel | Animated numeric bar/meter reveals (no fake FPS benchmarks!) | H2 + honest status badges + reference hardware callout (`i7-4770`, `15.89 GB RAM`) | Compact stacked cards | Negligible |
| **11** | **Free vs 30-Min Trial vs Pro & System Requirements** | Polished comparison matrix + transparent `v0.1.0 Internal Preview — Access by Approval` banner + 6-step WhatsApp manual fulfillment flow + System Requirements table | Clean SVG checkmarks, zero fake prices (`TBA`) | Subtle card lift on hover | Scannable table + bold WhatsApp conversion band | Scrollable horizontal matrix or card-per-tier toggle | Negligible |
| **12** | **Final Conversion, FAQ & Early Access** | Dramatic closing CTA band (`Ready to Edit With AI Under Your Control?`) + WhatsApp Sales/Demo buttons + accessible FAQ accordion + FormSubmit Early Access form + Privacy/Terms links | Subtle ambient teal-cobalt CSS radial glow | Calm fade-in (no distracting motion near form inputs!) | Strong H2 + dual CTAs + form | Full-width stacked touch targets (`>= 46px`) | Negligible |

---

## 3. Sticky-Header & Section Navigation Enhancement

Because a 12-chapter cinematic page is long (`~7,000–9,500px` desktop height), add a **thin sub-navigation anchor bar** (only on `/products/motion-forge/`, appearing smoothly once scrolled past the hero) with 5–6 quick jumps:
`Overview` • `AI Workflow` • `Timeline` • `Effects & Audio` • `Plans` • `Early Access` + a crisp scroll progress hairline matching VeriStock Pro's existing `#scroll-progress-bar`.

---

## 4. Accessibility & Strict Reduced-Motion Compliance

- Every scroll-triggered reveal must default to **visible** if JS fails or `prefers-reduced-motion: reduce` is active (progressive enhancement pattern: add `.mf-js-anim` class via JS rather than hiding content unconditionally in CSS).
- Strictly respect `@media (prefers-reduced-motion: reduce)` — disable parallax, auto-pan, animated waveform bars, and smooth scroll transforms; preserve instant clean opacity state.
- Ensure every interactive element (chapter tabs, workflow stepper, before/after slider, lightbox, FAQ, Early Access form) supports **full keyboard navigation** and `focus-visible` teal rings.
- Maintain WCAG AA `>= 4.5:1` contrast (watch muted slate text `#64748B` on `#0A0C10` — keep body/caption text `#CBD5E1` / `#94A3B8` or lighter!).

---

## 5. Missing Real Assets Required Before Phase 02 Implementation

The current repo has only **4** PNG screenshots (1 empty workspace + 1 AI queue + 2 auth modals). For Phase 02 cinematic storytelling, the Founder/engineering team should capture **fresh, populated real Windows desktop screenshots** using a visually rich sample project (e.g., a multi-track documentary or Pulse reel with real waveforms, thumbnails, color grade, and text overlays):
1. `studio-workspace-populated.png` (Hero + Workspace tour — 16:9 / `1360×840` or `1920×1080` WebP)
2. `timeline-multitrack-closeup.png` (Populated V1/V2/FX/A1/A2 tracks with waveforms & markers)
3. `ai-agent-connect-mcp.png` (Real `AiAgentConnectModal` showing Antigravity/Claude/Cursor MCP JSON + Bridge Active badge)
4. `audio-mixer-panel.png` (Real 6-bus `AudioMixerPanel` / DSP controls)
5. `effects-transitions-titles.png` (Real Effects/Transitions/Titles tab + Color Grade / HTML overlay preview)
6. `export-workstation.png` (Real `ExportWorkstation` modal showing resolution/watermark tier gating & codec options)
7. `revision-intelligence-panel.png` (Optional — Taste Memory / Transaction History / Capabilities Atlas)
8. Optional short 15–30s real screen recording (`workflow-demo.webm` + `.mp4` fallback + poster image, `< 4 MB` muted loop) showing an AI agent connecting and populating/proposing edits on Motion Forge.
