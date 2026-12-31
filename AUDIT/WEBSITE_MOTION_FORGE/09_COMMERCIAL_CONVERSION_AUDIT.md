# 09 — Commercial Conversion Audit

**Target Page:** `products/motion-forge/index.html`  
**Sales Model:** WhatsApp-first manual sales & independent payment verification (`+91 99258 11505`) — **NO automated checkout active; NO public installer download enabled.**  
**Audit Date:** 2026-12-31

---

## 1. Current Commercial Funnel Mapping

| Funnel Stage | Current Implementation | Friction / Opportunity |
| --- | --- | --- |
| **1. Awareness / Discovery** | Small `.mf-brand-gate` pill on homepage header + `Products` nav link + footer link | **High Drop-Off:** No mid-page spotlight on VeriStock Pro homepage; visitors scrolling homepage miss Motion Forge completely |
| **2. First Impression (Hero)** | `"Buy Motion Forge"` (green WhatsApp button) placed FIRST before `"Explore Features"`, right next to an **empty project screenshot** (`Debug Build Capture`) | **High Friction:** Asking a visitor to *"Buy"* above the fold when pricing is `TBA`, installer is unsigned internal preview, and screenshot shows an empty timeline hurts trust & clicks! |
| **3. Value Understanding** | 4 concept cards + 13 text-only status cards + 4 captures (2 are login modals) | **Medium–High Friction:** Creators don't *feel* how fast multi-track editing, audio, color, VFX, or AI MCP agents actually are |
| **4. Plan & Pricing Clarity** | 3-tier cards (`Free`: 720p watermarked; `30-Min Trial`: 4K watermark-free once per verified account; `Pro`: **`TBA`**) + amber manual-sales notice | **Good Honesty, Room to Polish:** Clear distinction on `30 minutes (not 30 days)` prevents refund disputes. Missing a compact side-by-side feature matrix table |
| **5. Objection Handling (FAQ)** | 8 solid accordion Q&As (AI permission, offline lease, trial reset, Free vs Pro, device seat, Ed25519, downloads, support) | **Missing Key Creator FAQs:** *"Which AI agents work?"* (Antigravity, Claude, Cursor), *"Does it support Hindi/regional video workflows & SRT?"*, *"What formats/codecs can I export?"*, *"Is there a refund/upgrade policy once pricing launches?"*, *"Will I get smartscreen warning on Windows?"* |
| **6. Conversion Actions** | 6 pre-filled WhatsApp topic links + FormSubmit Early Access form (with consent + honeypot + honest error state) + Copy Link button | **Strong Foundation:** Zero fake checkout, zero broken forms; however, WhatsApp button copy `"Buy Motion Forge"` contradicts the `"Internal Preview — Access by Approval / Pricing TBA"` notice further down the page! |
| **7. Post-Enquiry Delivery** | 6-step manual verification process clearly laid out (Enquire → Offer/UPI → Bank Verify → Order Logged → Ed25519 Provision → Installer + SHA-256 Guide) | **Very Strong Compliance:** Protects Founder against fake payment screenshots and premature public distribution |

---

## 2. Critical Messaging Contradiction Found

Compare Hero vs Release Section in `products/motion-forge/index.html`:
- **Hero CTA (L156):** `Buy Motion Forge` (`"interested in purchasing Motion Forge"`)
- **Pricing Card (L485):** `Pro — TBA (Pricing to be announced)`
- **Delivery Section (L601–602):** `Internal Preview — Access by Approval (v0.1.0) — Direct Public Download Disabled — Not commercially approved`

**Recommendation for Phase 02:**
Align CTA hierarchy to match the **actual release stage** cleanly without reducing conversion:
- **While in Internal Preview (`v0.1.0`):**
  - Primary Hero CTA: **`Explore Features & AI Demo`** (or **`See How It Works ↓`**)
  - Secondary Hero CTA: **`Request Early Access`** (scrolls to form OR opens WhatsApp pre-filled *"request approved access / demo"*)
  - Commercial Band CTA: Keep **`Ask Pricing & Early Offer on WhatsApp`**, **`Request Live Demo`**, **`Technical Support`** (swap `"Buy Motion Forge"` to `"Request Commercial Offer"` until final pricing & signed commercial installer are formally approved!).
- **When Commercial Launch Gate Passes (Future Wave):** Switch primary purchase CTA back to `Buy Pro License via WhatsApp` with approved INR/USD pricing, signed installer delivery notes, and formal EULA/Refund links.

---

## 3. Recommended Conversion Improvements (Zero Automated Checkout)

1. **Compact Feature Matrix Table (`Free` vs `30-Min Trial` vs `Pro`):** Add clear rows for Export Max Resolution (`720p` vs `4K`), Watermark (`Yes` vs `No`), Device Seat (`1`), Offline Lease (`1-day` authorized), AI MCP Agent Access & Approval Queue, Audio 6-Bus DSP, Sandboxed HTML VFX, License Verification (`Ed25519 + DPAPI`).
2. **Pre-Filled WhatsApp Contextual CTAs:** Include creator-relevant pre-filled text (e.g., asking for a walkthrough, Windows compatibility check, or Creator/Agency offer) — keep editable drafts so nothing sends automatically.
3. **Interactive Early Access Segment Field:** Upgrade the optional `Intended Usage` textarea to include quick-select role chips/dropdown (`YouTube Creator`, `Agency / Client Editor`, `Reel / Short-Form Editor`, `AI Developer / MCP User`, `VeriStock Merchant / Pulse Reels`) so Founder can prioritize high-value leads easily!
4. **Activation Preview Card:** Add a crisp 3-step visual summary of *How License Activation Works* (`1. Sign in via Email/Google` → `2. Receive Ed25519 License / 30-min Trial` → `3. Activate 1 Windows PC with DPAPI Offline Lease`).
5. **Expand FAQ from 8 → 12 Items:** Add MCP agents compatibility, FFmpeg LGPLv3/export formats, Windows SmartScreen/unsigned preview explanation, and Early Access notification timing.
6. **Hard Release Guardrails Preserved:**
   - Do **not** add Razorpay/Stripe/UPI automated checkout buttons.
   - Do **not** enable any public `.exe` or Google Drive download link without formal release authorization.
   - Do **not** fabricate testimonials, star ratings, download counts, or `"trusted by 10,000+ creators"` claims.
