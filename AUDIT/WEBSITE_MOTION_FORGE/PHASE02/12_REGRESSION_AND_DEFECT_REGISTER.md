# 12 — Regression & Defect Register (Updated — Phase 02.1)

## 1. Defects Fixed During Phase 02 + Phase 02.1

| ID | Phase | Severity | Area | Description | Resolution & Re-Verification |
| --- | --- | --- | --- | --- | --- |
| **P2-F01** | 02 | High | Motion Forge Hero | macOS traffic-light dots + `"Debug Build Capture"` shown for Windows app | Replaced with Windows-native chrome (`— □ ×`) + `"Actual Windows Desktop Capture"` badge |
| **P2-F02** | 02 | High | FFmpeg Consistency | Section 3 said `IN DEVELOPMENT` while Section 5C said `FFmpeg 7.1.6 (LGPLv3)` | Unified across Chapters 10, 11, Requirements table & FAQ #5 as `IMPLEMENTED` with legal-review note |
| **P2-F03** | 02 | High | Hero CTA Drift | Hero led with `"Buy Motion Forge"` while pricing is `TBA` / unsigned preview | Aligned CTAs to `See AI Workflow ↓` / `Request Early Access / Demo` / `Request Commercial Offer` |
| **P2-F04** | 02 | Medium | Image Intrinsic Size | HTML declared `1280×720` while captures are `1360×840` | Fixed all `<img>` tags to exact intrinsic dims (`CLS 0.004` desktop, `0` mobile) |
| **P2-F05** | 02 | Medium | Homepage `375px` Badge | `NEW UPDATE` pill wrapped into a tall oval circle | Added `white-space: nowrap; flex-shrink: 0;` in `style.css` |
| **P2-F06** | 02 | Medium | CSP Meta Drift | `products/index.html` omitted `cloudflareinsights.com`; `motion-forge/index.html` lacked meta CSP | Reconciled both pages with `_headers` (`0` CSP violations) |
| **P2-F07** | 02 | Medium | Reduced Motion | `motion-forge.css` had zero `prefers-reduced-motion` rules | Added to both `motion-forge.css` & `motion-forge-cinematic.css` (`animationName: "none"`) |
| **P2-F08** | 02 | Low | Bento Status Pill | `.mf-status` stretched full width inside `.mfc-bento-card` | Added `align-self: flex-start;` |
| **P2-F09** | 02 | Low | Mobile Hero Eyebrow | Wrapped onto 2 uneven lines at `375px` | Shortened to `MOTION FORGE STUDIO v0.1.0` + `<480px` sizing |
| **P2-F10** | 02 | Low | Duplicated Plan Word | Free plan showed `"Free"` heading above `"Free"` price | Renamed heading to **`Starter`** |
| **P2-F11** | 02 | Low | Manifest Drift | `manifest.webmanifest` stated `"16 business types"` | Updated to `"18 business types"` |
| **P2.1-F01** | **02.1** | **High** | **Real UI Evidence** | Chapters 07–10 lacked real Motion Forge UI screenshots | Captured & sanitized 6 real UI views via isolated `desktop-bridge.mjs` + `motionforge.exe`: `effects-panel.webp`, `transitions-panel.webp`, `titles-panel.webp`, `audio-mixer-panel.webp`, `revisions-panel.webp`, `export-workstation.webp` (all `41–81 KB`, zero PII/₹500/private paths) |
| **P2.1-F02** | **02.1** | **High** | **Free-Tier MCP Copy** | Comparison matrix listed Free tier MCP as `"Included locally"` | Live `motionforge.exe` returned `ENTITLEMENT_REQUIRED` on `ai.propose`; corrected matrix to **`Read-only inspection (editing requires Trial/Pro)`** |
| **P2.1-F03** | **02.1** | **Medium** | **WhatsApp FAB Overlap (`375×812`)** | Bottom-right FAB overlapped the right edge of hero Windows title bar at `y=0` | Tightened `<480px` hero spacing + `footer { padding-bottom: 78px }`; verified clean clearance in `mf-hero-mobile-375.png` |
| **P2.1-F04** | **02.1** | **Medium** | **Homepage `375px` Hero Top Offset** | `.section { padding-top: var(--space-12); }` overrode `.hero-section { padding-top: 140px; }` at `<=768px`, tucking `"Run Your Business."` behind fixed header | Added `.hero-section { padding-top: 148px; }` inside `@media (max-width: 768px)` in `style.css`; verified clean clearance in `home-mobile-375.png` |
| **P2.1-F05** | **02.1** | **Medium** | **Lighthouse Accessibility (`91 → 100`)** | 3 Lighthouse failures: `aria-required-children` (`role="tablist"` on workspace tour), footer `color-contrast`, `heading-order` (`h4` skipping `h3`) | Fixed `role="group"`, `.mf-cinematic footer .footer-compliance span { color: #CBD5E1; }`, and `h4 → h3` in contrast box & footer; **re-verified Accessibility = `100` on Desktop & Mobile!** |

## 2. Remaining / Security-Gated Non-Blocking Items

| ID | Severity | Area | Reason Still Open |
| --- | --- | --- | --- |
| **P2-R01** | Medium | Populated Timeline & Native `AiAgentConnectModal` | `motionforge.exe serve-ipc` intentionally blocks asserting `Human DesktopUi` (`AUTHORIZATION_REQUIRED`), `ai.propose` enforces `ENTITLEMENT_REQUIRED` without an active Pro/Trial license, and `AiAgentConnectModal` checks `isTauri()`. Security boundaries were **NOT** bypassed; these two captures require an authenticated native Windows desktop session with a sample project opened manually |
| **P2-R02** | Low | Optional Real MCP Demo Video | Genuine 30–60s Antigravity↔MotionForge clip not yet recorded; no fake video substituted |
| **P2-R03** | Info | Post-Deploy Live Checks | Live FormSubmit inbox delivery, Cloudflare `_headers` response headers, `www.`→apex redirect, and WhatsApp OG preview pending Founder deployment |
