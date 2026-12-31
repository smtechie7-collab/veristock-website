# 03 — THREE-PAGE INFORMATION ARCHITECTURE EVALUATION (GATE 00-C)

- **Objective:** Deconstruct the current 1,731-line (`21,915 px` desktop / `33,702 px` mobile) single-page monolith into a focused, high-converting **Three-Page Commercial Software Architecture** while keeping `privacy.html`, `terms.html`, and the VeriStock Pro header Motion Forge gate intact.

---

## 1. Architectural Evaluation of the Proposed 3-Page Suite

Splitting Motion Forge into **Home**, **Features**, and **Pricing & Download** solves the three biggest UX failures discovered in Gate 00-B:
1. **Eliminates 40-Screen Mobile Scroll Fatigue:** Cuts each page to an intentional **4,500–6,500 px desktop scroll depth** (~5–7 viewports), matching flagship desktop creative software sites (DaVinci Resolve, Raycast, Linear, Cursor, Descript).
2. **Separates Emotional Conversion from Deep Engineering Specs:** First-time creators on **Home** grasp the product value, see real editing visuals, test the interactive AI approval demo, and click **Download for Windows** or **Buy Pro** within 15 seconds — while power users and MCP developers dive into **Features** for all 107 MCP tools, 6-bus DSP specs, and LGPL FFmpeg codecs.
3. **Unifies Commercial & Download Intent on One Dedicated Destination:** **Pricing & Download** eliminates the scattered CTA maze by putting tier comparison, official pricing, Windows `.exe` download + SHA-256 verification, payment/purchase flow, Ed25519 license activation, and installation instructions in one authoritative place.

### Proposed Clean URL & File Structure
To preserve 100% compatibility with Cloudflare Pages static routing, existing QR/social links (`/products/motion-forge/`), `_headers` (`/products/*`), and relative asset paths:

```text
products/motion-forge/
├── index.html          -> PAGE 01: HOME       (/products/motion-forge/)
├── features.html       -> PAGE 02: FEATURES   (/products/motion-forge/features.html  or /features/index.html)
├── pricing.html        -> PAGE 03: PRICING & DOWNLOAD (/products/motion-forge/pricing.html or /pricing/index.html)
├── privacy.html        -> LEGAL: PRIVACY      (/products/motion-forge/privacy.html — preserved)
└── terms.html          -> LEGAL: TERMS & EULA (/products/motion-forge/terms.html — preserved)
```
*(Recommendation: Clean directory routes `features/index.html` → `/products/motion-forge/features/` and `pricing/index.html` → `/products/motion-forge/pricing/` give extensionless canonical URLs matching `/products/motion-forge/`, while optionally adding `#download` anchor directly on `/products/motion-forge/pricing/#download`.)*

### Sub-Brand Header Navigation Evolution (Preserving Existing Access Gate)
- **Preserve:** Left brand group (`VERISTOCK PRO` link to `/` + vertical divider + `Motion Forge` access gate badge).
- **Upgrade Center Nav on `/products/motion-forge/*` Pages Only:** Replace the ERP-exit nav links (`About`, `Contact` pointing to ERP homepage anchors) with dedicated Motion Forge product navigation:
  - **`Overview`** (`/products/motion-forge/`)
  - **`Features`** (`/products/motion-forge/features/`)
  - **`Pricing & Download`** (`/products/motion-forge/pricing/`)
  - **`All Products`** (`/products/`)
  - **`Support`** (`/products/motion-forge/pricing/#support` or `/pages/support/`)
- **Upgrade Header Right Actions:** Theme toggle (or dedicated dark studio lock) + Secondary `Download` + Primary `Buy Pro` (or `Get Motion Forge`).

---

## 2. Page-by-Page Blueprint

### PAGE 01: HOME (`/products/motion-forge/`)
**Target Scroll Depth:** ~5,200 px desktop (6 focused sections)  
**Primary Goal:** Instant comprehension, visual desire, interactive proof of *"AI creates. Humans control."*, and high-intent routing to Download / Buy Pro.

| Section | Proposed Composition | Source Mapping & Upgrade Required |
| --- | --- | --- |
| **1.1 Cinematic Hero** | Compact eyebrow (`Windows 10/11 64-bit • v0.1.0`), Headline (`AI creates. Humans control.`), 1-sentence value prop, **Primary CTA: `Download for Windows`** (routes to `/products/motion-forge/pricing/#download`) + **Secondary CTA: `Buy Pro` / `View Pricing`**, tight viewport spacing so **>55% of the populated Studio Window is visible above the `1280×800` fold**. | Refactor current `#hero` (`L213-267`). Replace empty `studio-workspace.webp` with a **populated multi-track project capture**. Remove conflicting `TBA` vs `₹1,000` text. |
| **1.2 Product Positioning** | Concise visual contrast: *Manual NLEs* vs *Black-Box Cloud AI* vs *Motion Forge Local-First Human+AI Studio*. | Condense Ch 02 `#future-editing` (`L289-326`) by 45% (remove internal preview caveats from positioning copy). |
| **1.3 Primary Features Bento (4 Pillars)** | High-impact 2×2 visual bento grid:<br>1. Frame-Accurate Multi-Track Timeline<br>2. Approval-Gated MCP AI Co-Pilot<br>3. 6-Bus 48 kHz Broadcast Audio DSP<br>4. Native VFX, Sandboxed HTML & 4K Export<br>Includes `"Explore All 8 Feature Engines →"` link to **Page 02**. | New executive summary synthesizing Ch 04, 06, 07, 08 without drowning visitors in CLI flags. |
| **1.4 Real Application Showcase** | Interactive 4-zone Workspace Switcher (`Media Bin`, `Preview & Scopes`, `Multi-Track Timeline`, `Inspector & Cache`) using **populated desktop crops**. | Migrate Ch 03 `#workspace-tour` (`L337-402`) with upgraded populated screenshots. |
| **1.5 Interactive AI Demonstration** | Live browser 7-step MCP AI Approval Gate Walkthrough (`#mfd-demo`) showing `Instruction → Inspect → Plan → Human Approval (FDR-05) → Execute`. | Migrate Ch 05 `#mfd-demo` (`L472-581`); move the 3 forensic modal screenshots to **Page 02** to save vertical space. |
| **1.6 Trust, Privacy & Conversion Band** | Compact 3-pillar trust strip (*100% Local Media Processing*, *SHA-256 Approval Binding*, *Ed25519 + Windows DPAPI Security*) + dual conversion footer band (`Download Free Starter` / `Upgrade to Pro`) + compact SM Technologies team trust line. | Synthesize Ch 10 security proof + `#support` (`L1613-1626`). |

---

### PAGE 02: FEATURES (`/products/motion-forge/features/`)
**Target Scroll Depth:** ~6,800 px desktop (8 deep-dive technical sections + sticky left/top feature index)  
**Primary Goal:** Convince professional video editors, agencies, and AI/MCP power users of Motion Forge's real engineering depth.

| Section | Proposed Composition | Source Mapping & Upgrade Required |
| --- | --- | --- |
| **2.0 Features Hero & Quick Jump Bar** | Compact engineering header (`Built on Tauri v2, React 19 & a 7-Crate Rust Media Engine`) + sticky 8-pill jump bar. | Replaces the 12-pill subnav from current `index.html`. |
| **2.1 Professional Timeline** | `RationalTime` engine, trim/split/slip/slide/ripple-delete, J/L cuts, `timeline.replace_clip_asset`, freeze-frames, markers, 72 MiB LRU frame cache, D3D11 compositor. | Migrate & expand Ch 06 `#timeline-control` (`L654-688`) + populated timeline close-up. |
| **2.2 Media Management** | Local FFprobe inspection (`media.import`, `media.verify`), proxy generation, broken-link safety, synthetic color plates, batch manifest compilation (`director.compile`), optional external Whisper disclosure. | Migrate Ch 04 `#media-org` (`L413-451`). |
| **2.3 AI Agent / MCP Architecture** | Bundled `motionforge.exe mcp` (`MCP 2024-11-05`), 107 tools & 6 resources, loopback `127.0.0.1` + `X-MF-Token` + SSE `GET /events`, compatible clients (`Antigravity`, `Claude Desktop`, `Cursor`), plus the **3 real FDR-05 Approval Queue captures** (re-captured with creator-friendly labels). | Migrate Ch 05 real evidence gallery (`L584-642`) + Ch 10 MCP card (`L986-989`). |
| **2.4 Effects, Titles & Transitions** | 10 Native A/B transitions, 6 light leaks, Slide Swipe Photo Montage, 47° Hyperlapse Mirror-Wipe, sandboxed HTML/CSS/SVG & Arabic RTL title cards (`window.__MF_SEEK(t)`). Use **tight panel crops** instead of uncropped empty windows. | Migrate Ch 07 `#vfx-titles` (`L699-774`) with cropped high-DPI panel captures. |
| **2.5 Audio DSP & Synchronization** | 6 dedicated 48 kHz Rust buses (`B1_DIALOGUE`..`B6_FOLEY_IMPACT`), Biquad EQ, compression, IR convolution, Speech-Pause Auto-Duck, 5 LUFS mastering profiles (`-12` to `-23 LUFS`), pure-Rust SFX synth, 24-bit WAV stem & REAPER `.RPP` export. | Migrate Ch 08 `#audio-dsp` (`L802-878`) with tight crop of `AudioMixerPanel`. |
| **2.6 Color Grading** | 10 built-in color look presets (`Teal & Orange`, `Filmic Contrast`, `Classic Noir B&W`, `Warm Vintage 70s`, `Crisp Broadcast`) + `.cube` 3D LUT pipeline + **real video frame before/after split slider**. | Upgrade Ch 07 `#mfc-compare-stage` (`L776-793`) using real ungraded vs graded video frames instead of CSS gradients. |
| **2.7 Revision Intelligence** | Human vs AI Taste Memory (`collab.teach_rule`), Shadow Recovery isolation (`.mforge.json` protection), transaction groups (`tx.begin`/`tx.commit`), field-granular rollback, Capabilities Hub. | Migrate Ch 09 `#revision-intelligence` (`L889-943`) with tight crop of `Revisions` inspector. |
| **2.8 Export Engine & Roadmap Transparency** | Bundled FFmpeg 7.1.6 shared LGPLv3 pipeline, hardware/OS encoders (`h264_qsv`, `h264_mf`, `hevc_mf`, `prores_ks`, `ffv1`), `Export Studio` capture, plus a compact, honest **In Development / Planned** engineering strip (`60 FPS Zero-Readback GPU`, `Native Scene-Cut Helper`). | Migrate Ch 10 `#architecture` (`L954-1053`) — condense verbose compiler flags into a clean spec drawer. |

---

### PAGE 03: PRICING & DOWNLOAD (`/products/motion-forge/pricing/`)
**Target Scroll Depth:** ~5,500 px desktop (7 commercial & onboarding sections)  
**Primary Goal:** Frictionless Free download, transparent commercial Pro pricing & purchase, clear Ed25519 activation, and verified installation support.

| Section | Proposed Composition | Source Mapping & Upgrade Required |
| --- | --- | --- |
| **3.1 Commercial Pricing & Tier Cards** | Clear 3-tier comparison cards (`Free Starter — ₹0`, `30-Min Pro Trial — Included`, `Motion Forge Pro — Official Approved Price`) + unified Early Bird offer badge if authorized by Founder (eliminating all `TBA` vs `₹1,000` contradictions). | Refactor Ch 11 `#plans` (`L1064-1134`) + topbar offer (`L131-143`). Update Free/Trial card CTAs to jump directly to `#download`! |
| **3.2 Free vs Pro Feature Matrix** | Scannable 8-row comparison table (`720p Watermarked` vs `4K 2160p Clean`, `1 Active Seat`, `0s Deactivation Cooldown`, `1-Day Offline Lease`, `Full MCP Read/Write Approval`). | Migrate Ch 11 matrix table (`L1136-1182`). |
| **3.3 Direct Windows Download (`#download`)** | Dedicated Windows 10/11 (64-bit) download card displaying **exact filename** (`MotionForge Studio_0.1.0_x64-setup.exe`), **exact file size** (`43 MB`), **release status badge** (`v0.1.0 Early Access / Preview` until Authenticode-signed), **published SHA-256 checksum** with 1-click Copy button, and honest Publisher/SmartScreen notice. | Upgrade `#download` (`L1264-1297`); host on Cloudflare R2 / first-party CDN when authorized (or document Google Drive fallback cleanly). |
| **3.4 Secure Purchase & Payment Flow** | **Target State (once backend webhook is built):** Razorpay / PayU checkout trigger (UPI, Cards, NetBanking) bound to authenticated Motion Forge account email.<br>**Interim Truthful State (today):** Structured Assisted Commercial Purchase (WhatsApp / Official UPI + independent bank verification) — **never** a fake payment button. | Replaces repetitive Ch 11 WhatsApp banners (`L1071`, `L1249-1261`, `L1341-1376`) with one clean, trustworthy commercial checkout/order block. |
| **3.5 License Activation Walkthrough** | 3-step visual guide (`1. Sign in with Email/Google in Desktop App` → `2. Activate 30-Min Trial or Pro License` → `3. Encrypted Local DPAPI + Offline MFLIC1 Support`) paired with cropped Account/License UI visual. | Consolidate Ch 11 activation strip (`L1228-1246`) + cropped modal (`L1185-1225`). |
| **3.6 System Requirements & Installation Guide** | Verified Windows 10/11 64-bit specs table + step-by-step **Installation & Checksum Verification Guide** (`PowerShell Get-FileHash`, per-user `%LOCALAPPDATA%\MotionForge Studio` install path, WebView2 note, SmartScreen guidance without disabling antivirus). | Migrate & upgrade `#requirements` (`L1301-1338`) + FAQ #10 (`L1450-1458`). |
| **3.7 Commercial FAQ, Sales Contacts & Notify Form** | Top 8 buying/licensing/installation FAQs + Official SM Technologies Team (`Hasnain Raza Memon` & `Harun Pathan`) + Office Location (`Anand, Gujarat`) + compact Release Notification signup (demoting `"Early Access"` from blocking gate to optional release newsletter). | Consolidate Ch 12 `#faq` (commercial subset), `#team` (`L1557-1610`), and condensed `#early-access` (`L1482-1554`). |

---

## 3. Content Migration, Condensation & Archival Matrix

| Existing Content Block (`products/motion-forge/index.html`) | Action | Destination | Rationale |
| --- | :---: | --- | --- |
| `.mfc-offer-bar` (`₹1,000` topbar, `L131-143`) | **CONSOLIDATE** | Page 03 (Pricing Hero) + subtle non-wrapping promo pill if active | Stops `113px` 3-line mobile header bloat and resolves conflict with `TBA` copy. |
| `#hero` (`L213-267`) | **MIGRATE & TIGHTEN** | **Page 01: Home (§1.1)** | Reduce vertical height above window frame by ~140px so app UI shows above `1280×800` fold; switch primary CTA to Download/Pricing. |
| `.mfc-subnav` (12-chapter sticky bar, `L270-286`) | **REPLACE** | Global 3-Page MF Nav + Page 02 8-Engine Jump Bar | 3-page IA removes the need for a 12-chapter single-page scrollbar. |
| Ch 02 `#future-editing` (`L289-326`) | **CONDENSE (45%)** | **Page 01: Home (§1.2)** | Keep punchy editorial contrast; move release-status caveats to Page 03 `#download`. |
| Ch 03 `#workspace-tour` (`L337-402`) | **MIGRATE** | **Page 01: Home (§1.4)** | Strong interactive component; swap empty crops for populated project crops. |
| Ch 04 `#media-org` (`L413-451`) | **MOVE** | **Page 02: Features (§2.2)** | Detailed FFprobe/proxy/manifest mechanics belong on Features. |
| Ch 05 `#mfd-demo` simulator (`L472-581`) | **KEEP ON HOME** | **Page 01: Home (§1.5)** | Signature interactive differentiator proving human-in-the-loop AI safety. |
| Ch 05 3× FDR-05 Modal Screenshots (`L584-642`) | **MOVE** | **Page 02: Features (§2.3)** | Deep evidence belongs in MCP AI Architecture section on Page 02. |
| Ch 06 `#timeline-control` (`L654-688`) | **MOVE & EXPAND** | **Page 02: Features (§2.1)** | Core NLE timeline engineering showcase. |
| Ch 07 `#vfx-titles` & Color Slider (`L699-793`) | **MOVE & SPLIT** | **Page 02: Features (§2.4 & §2.6)** | Split into Effects/Transitions/Titles (§2.4) and dedicated Color Grading (§2.6) with real video frames. |
| Ch 08 `#audio-dsp` (`L802-878`) | **MOVE** | **Page 02: Features (§2.5)** | Full 6-bus Rust DSP + LUFS + REAPER stem showcase. |
| Ch 09 `#revision-intelligence` (`L889-943`) | **MOVE & DEDUPLICATE** | **Page 02: Features (§2.7)** | Remove duplicate `mf-flow-strip` already shown in MCP section. |
| Ch 10 `#architecture` (`L954-1053`) | **SPLIT & CONDENSE** | **Page 02 (§2.8 Export)** + **Tech Docs** | Move Export Studio & codec list to §2.8; move internal crate names (`app, audio, cli...`) and raw compiler flags (`--enable-version3 --disable-gpl`) to collapsible technical spec drawer / docs. |
| Ch 11 `#plans` + Matrix + Activation (`L1064-1246`) | **MOVE** | **Page 03: Pricing & Download (§3.1, §3.2, §3.5)** | Dedicated commercial comparison & activation hub. |
| Ch 11 `#download` + `#requirements` (`L1264-1338`) | **MOVE & ELEVATE** | **Page 03: Pricing & Download (§3.3, §3.6)** | Elevate from `scrollY: 16,271px` to immediate visibility on Page 03 with exact filename, size, SHA-256, and install steps. |
| Ch 11 Manual WhatsApp 6-Step Grid (`L1341-1376`) | **CONDENSE (60%)** | **Page 03: Pricing & Download (§3.4)** | Condense into a sleek 3-step Assisted Purchase card until Razorpay/PayU webhook checkout replaces it. |
| Ch 12 `#faq` (12 items, `L1381-1479`) | **SPLIT (4 + 8)** | **Page 02** (4 technical FAQs) + **Page 03** (8 commercial/install FAQs) | Answers questions in context right where technical vs buying objections occur. |
| `#early-access` Form (`L1482-1554`) | **REFRAME & CONDENSE** | **Page 03 (§3.7 Release Updates / Enterprise Demo Form)** | Removes `"Request Early Access"` gate mentality while keeping FormSubmit lead capture for release notes & agency demos. |
| `#team` & `#office` (`L1557-1610`) | **MOVE** | **Page 03 (§3.7 Sales & Reseller Contact)** + compact trust link on Page 01 | Places Founder & Product Manager reseller contact cards right next to commercial pricing & B2B enquiries. |
| Internal Media Gap Notes (`.mfc-pending-note` × 3) | **REMOVE FROM PUBLIC UI** | **Internal Audit / Release Docs Only** | Replace `"Pending Visual"` placeholder notes on the public website by capturing the real populated screenshots prior to launch. |
