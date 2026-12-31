# 07 — AI Workflow Demonstration Concept (Website Interactive Experience)

**Purpose:** Design a **jaw-dropping, crystal-clear, 100% honest** interactive browser demonstration on `/products/motion-forge/` showing how an external AI agent collaborates with Motion Forge Studio.  
**Labeling Requirement (Strict):** Must prominently display a badge: **`Interactive Workflow Simulation • Mirrors Real MCP + Approval Queue Architecture`** — never misrepresented as a live connection from the browser to a local PC.

---

## 1. The Scenario Visitors Experience

Using the Founder's exact Hinglish/natural-language creator prompt as the anchor (with clean English translation toggle):

> **Prompt:** *"Motion Forge mein saare raw clips ko analyze karo, unhe scenes ke according organize karo, aur sabhi tracks automatically arrange karo."*  
> **English:** *"Analyze all raw clips in Motion Forge, organize them by scene, and arrange all tracks automatically."*

---

## 2. Interactive 7-Step Storyboard (Zero-Framework DOM + CSS State Machine)

Visitors can either **click `Play Walkthrough`**, **click any step (`1`–`7`)**, or **scroll naturally** through the pinned panel:

| Step | Label | What Appears in the Browser Simulation | Real Motion Forge Counterpart Mapped |
| --- | --- | --- | --- |
| **01** | **Creator Instruction** | User prompt types smoothly into a compact **External AI Agent (MCP Client)** card (e.g., Antigravity / Claude / Cursor icon pill) | External MCP client connected via `motionforge.exe mcp` |
| **02** | **Inspect Project & Media** | Agent log streams crisp monospace read-only calls (`inspect.media`, `inspect.timeline`, `media.verify`) returning 6 sample raw clips (`intro_01.mp4`, `broll_drone.mp4`, `interview_a.mp4`, `product_shot.mp4`, `voiceover_hi.wav`, `bg_music.wav`) with resolution/duration/fps tags | **Real:** `inspect.media`, `media.verify`, `motionforge://project/current` |
| **03** | **Analyze & Group Scenes** | Clips visibly glide/sort into semantic scene buckets (`Intro Hook`, `Main Story`, `B-Roll Cutaways`, `Audio & Music`) with metadata tags (duration, sample rate, silence/beat cues) | **Hybrid:** External agent analysis + **Real** `audio.analyse_quality` / `audio.detect_beats` / optional Whisper transcript |
| **04** | **Build Multi-Track Plan** | A preview blueprint highlights proposed tracks: `V1 Main Story`, `V2 B-Roll`, `FX Titles/Overlays`, `A1 Voiceover`, `A2 Music (Auto-Duck)` — *marked `PENDING APPROVAL`, NOT applied yet!* | **Real:** `batch.plan` / `project.import_timeline` / `ai.propose` |
| **05** | **Human Approval Gate (FDR-05)** | Interactive **Approval Card** mirrors Motion Forge's real `AiProposalQueue`! Shows: `Proposing Actor: external_ai:mcp`, `Expected Revision: rev 1`, `SHA-256 Params Hash`, `Diff Summary`, and **clickable `Approve & Execute` / `Reject` buttons**! | **Real:** `AiProposalQueue.tsx`, `command_bus.rs`, `ai.approve` |
| **06** | **Timeline Updates Live** | On clicking **Approve & Execute**, clips smoothly animate into their assigned tracks (`V1`, `V2`, `FX`, `A1`, `A2`) with crisp waveforms, fades, ducking envelope, and a simulated playhead sweep + SSE event log toast (`GET /events → mutation`) | **Real:** `ai.execute` → `timeline.create_track` / `add_clip` / `audio.apply_auto_ducking` + `GET /events` SSE |
| **07** | **Human Fine-Tuning & Taste Memory** | Visitor can optionally click **"Adjust Music -4 dB"** or **"Move B-Roll"** → triggers subtle toast: *"Human override logged → Saved to AI Taste Memory (`collab.sync_summary`)"* + button to view the real `ai-approval-queue.png` capture! | **Real:** `collab.sync_summary`, `collab.teach_rule`, undo/redo history |

---

## 3. Why This Concept Converts Creators Better Than Any Marketing Text

1. **Instant "Aha!" Moment in 15 Seconds:** Creators immediately *see* the difference between "AI deleting my edit" vs "AI preparing 80% of the boring track assembly and waiting for my click."
2. **Real Interactive Control (Zero Heavy Libraries):** Letting the visitor actually click **`Approve & Execute`** or **`Reject`** (if they click Reject, timeline stays untouched and displays *"Project Protected — Shadow Recovery Isolated!"*) makes Motion Forge's safety thesis unforgettable.
3. **Echoes VeriStock Pro's Existing Pattern:** The homepage already proves SM Technologies excels at pure Vanilla JS interactive demos (`app-simulator.js` phone mockup!). Applying that same craft to a **compact dark NLE mini-demo** matches brand DNA while respecting `AGENTS.md` zero-framework rules.
4. **Honest Technical Credibility:** Side-by-side or right beneath the demo, link to the **real desktop captures** (`ai-approval-queue.png` and new `ai-agent-connect-mcp.png`) so technical buyers verify it's backed by genuine Rust/MCP engineering.

---

## 4. Technical Implementation Blueprint (For Phase 02)

- **File:** New standalone `assets/js/motion-forge-demo.js` (deferred, ~10–14 KB uncompressed, zero dependencies, pure DOM API — zero `innerHTML` with untrusted strings!).
- **Styling:** Scoped `.mfd-*` rules inside `assets/css/motion-forge-cinematic.css` (zero inline `style=""` attributes so strict CSP `style-src 'self'` passes 100%!).
  - *CSP Tip:* Use CSS data-attribute states (`data-step="1"`..`data-step="7"`, `data-approved="true|false"`, `data-clip-state="raw|grouped|placed"`) to trigger smooth GPU `transform` & `opacity` transitions cleanly without touching `element.style`!
- **Accessibility:**
  - Full keyboard tab order + `aria-live="polite"` step announcements.
  - Works smoothly with `prefers-reduced-motion: reduce` (instant state transitions, no auto-typing loops).
  - Compact vertical layout on mobile (`375px`): clips stack vertically with clean step tabs (`1..7`).

---

## 5. Companion Real Video Option (Highest Trust)

Once Phase 02 captures real desktop footage, embed a **muted, optional click-to-play 30–60s screen recording** (`assets/media/motion-forge/mcp-workflow-real.mp4` + `.webm` + poster) right alongside the interactive demo:
- Shows **actual Antigravity** (or Claude Desktop) issuing MCP commands to **actual Motion Forge Studio v0.1.0**.
- Proves beyond a shadow of a doubt that the interactive browser simulation faithfully represents real shipping software.
