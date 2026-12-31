# 06 — AI Agent Integration Feasibility Report

**Inspected Desktop Codebase:** `C:\Users\sm\Desktop\MotionForge` (Read-Only Forensic Audit)  
**Key Source Files Verified:**
- `frontend/src/components/AiAgentConnectModal.tsx` (lines 1–289)
- `frontend/src/components/aiProposalUtils.ts` (lines 1–154)
- `frontend/src/components/CapabilitiesHubPanel.tsx` (lines 1–200)
- `frontend/src-tauri/src/live_bridge.rs` (lines 1–300 + route/security scan of 1,943 lines)
- `frontend/src-tauri/tauri.conf.json` (lines 1–69)
- `crates/motionforge_cli/src/mcp_server.rs` (lines 1–250 of 453)
- `crates/motionforge_app/src/ai/tools.rs` (107 tool definitions verified)
- `crates/motionforge_app/src/ai/capabilities.rs` (lines 1–250 of 579)
- `crates/motionforge_app/src/ai/provider.rs` (lines 1–47)
- `crates/motionforge_app/src/ai/workflow.rs` (lines 1–120 of 127)
- `crates/motionforge_app/src/command_bus.rs` (lines 1–120 of 1,942)

---

## 1. Executive Verdict

**External AI agent control of Motion Forge IS ALREADY REAL AND IMPLEMENTED in the desktop application** — via a bundled, zero-dependency **Model Context Protocol (`MCP 2024-11-05`) stdio server** (`motionforge.exe mcp`) connected to a secured **localhost HTTP + Server-Sent Events (SSE) Live Bridge** inside Tauri v2.

However, **two critical boundaries** must NEVER be misrepresented on the website:
1. **Desktop Agent Control (REAL TODAY):** External MCP agents (such as **Antigravity**, **Claude Desktop**, or **Cursor**) CAN connect directly to a user's open Motion Forge Studio desktop app, inspect projects, call **107 structured tools**, propose edits through the **FDR-05 human approval queue**, and receive live mutation/playhead events via SSE.
2. **Public Website Control (NOT POSSIBLE / UNSAFE):** The public website (`https://veristockpro.com/products/motion-forge/`) **cannot and must not** directly send commands to a visitor's local `127.0.0.1` Live Bridge (blocked by HTTPS→HTTP mixed content, CORS, Private Network Access, and the 256-bit `X-MF-Token` + Windows current-user ACL). Website demonstrations MUST be clearly labeled as **conceptual/recorded demonstrations**.
3. **Founder's Exact Example Prompt ("saare raw clips analyze karo, scenes ke according organize karo, aur sabhi tracks automatically arrange karo"):** **PARTIALLY IMPLEMENTED / ORCHESTRATABLE TODAY** — the external AI agent can import, inspect, create tracks, place clips, apply beat detection/auto-ducking, and compile from a manifest, **but** native automated *computer-vision scene classification* and a built-in in-app LLM chat bar are **not built into Motion Forge's Rust core** (`NullOfflineProvider` is the default offline provider).

---

## 2. Verified Existing Architecture (Diagram)

```
┌──────────────────────────────────────────────────────────────────────┐
│  External AI Agent (Antigravity / Claude Desktop / Cursor / Custom)  │
└───────────────────────────────┬──────────────────────────────────────┘
                                │  JSON-RPC 2.0 over stdio (MCP 2024-11-05)
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  motionforge.exe mcp --scratch-dir <dir>                             │
│  (crates/motionforge_cli/src/mcp_server.rs — bundled in NSIS setup)  │
│  • initialize, ping, tools/list, tools/call, resources/list/read     │
│  • Forwards to live desktop via live_bridge.json discovery file      │
└───────────────────────────────┬──────────────────────────────────────┘
                                │  HTTP loopback 127.0.0.1:<ephemeral>
                                │  Header: X-MF-Token (256-bit secret)
                                │  ACL: Windows icacls current-user only
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  Motion Forge Tauri v2 Live Bridge (live_bridge.rs)                  │
│  • POST /ipc         (command dispatch with OriginInterface checks)  │
│  • GET  /events      (Real-time SSE event stream, max 12 subs)       │
│  • GET  /ui-state    (live snapshot: playhead, selection, rev_seq)   │
│  • GET  /health      (liveness)                                      │
│  • GET  /preview.png (preview frame probe ?t=...&w=...)              │
│  • POST /seek, /reload, /clear-overlay-cache                         │
└───────────────────────────────┬──────────────────────────────────────┘
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  Unified Command Bus (command_bus.rs)                                │
│  • Trusted ActorType: Human, InternalAi, ExternalAi, Cli, Mcp, Sys   │
│  • Optimistic Concurrency: expected_revision                         │
│  • Canonical JSON + SHA-256 params_hash binding                      │
│  • Risk gate: destructive/mutating commands blocked from direct      │
│    live execution → routed to AiProposalQueue (FDR-05 Mode 1)        │
└───────────────────────────────┬──────────────────────────────────────┘
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  Human Review (AiProposalQueue.tsx)                                  │
│  • Displays actor, command, rationale, expected rev, SHA-256 hash,   │
│    TTL countdown, parameter diff table (Before → After)              │
│  • Approve & Execute  |  Approve Only  |  Reject (with reason)       │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 3. Exact Feasibility Matrix for the Requested Capabilities

| Capability | Status | Evidence in `C:\Users\sm\Desktop\MotionForge` | Notes / Caveats |
| --- | --- | --- | --- |
| **External AI agent connects (Antigravity / Claude / Cursor)** | **EXISTS TODAY** | `AiAgentConnectModal.tsx` L111–113, `mcp_server.rs`, `tauri.conf.json` bundles `motionforge.exe` | One-click toggle (`Enable/Disable Bridge`) + Copy JSON config in desktop UI |
| **Read project, timeline, media, audio, video, capabilities** | **EXISTS TODAY** | `project.inspect`, `inspect.timeline`, `inspect.media`, `inspect.audio`, `inspect.video`, `capability.list`, `capability.guide`, `media.verify` + 6 MCP resources (`motionforge://project/current`, etc.) | Strictly `ReadOnly` tier |
| **Import raw media clips & generate proxies** | **EXISTS TODAY** | `media.import`, `media.generate_proxy`, `media.generate_color_plate` | FFprobe probes dimensions, codec, duration, existence |
| **Create & organize tracks, add/move/trim/split/replace clips** | **EXISTS TODAY** | `timeline.create_track`, `timeline.add_clip`, `timeline.move_clip`, `timeline.trim_clip`, `timeline.split_clip`, `timeline.ripple_delete`, `timeline.duplicate_clip`, `timeline.replace_clip_asset`, `timeline.upsert_marker`, `timeline.set_track_flags` | All undoable via `Unified Command Bus` |
| **Batch / manifest multi-track assembly** | **EXISTS TODAY** | `project.import_timeline` (imports shot-list JSON + shots dir + audio stems), `director.compile` (DirectorScriptSpec + Whisper transcript), `vfx.create_photo_montage`, `vfx.create_mirror_bg_reveal` | Requires structured manifest/spec generated by the external AI agent |
| **Audio analysis, beats, ducking, SFX synth** | **EXISTS TODAY** | `audio.analyse_quality` (LUFS, true peak, clipping, silence intervals), `audio.detect_beats`, `audio.apply_auto_ducking`, `audio.synthesize_sfx`, `audio.set_bus_config`, `audio.set_mastering_profile` | Pure Rust DSP + FFmpeg |
| **Semantic indexing & batch color/audio plans** | **EXISTS TODAY (Text/Metadata-Based)** | `semantic.index`, `semantic.match`, `batch.plan`, `batch.execute` | Matches feedback text to ranked scene/entity targets; dry-run before `BulkOperation` execution |
| **Human-in-the-loop approval & error reporting** | **EXISTS TODAY** | `command_bus.rs`, `workflow.rs`, `aiProposalUtils.ts`, `AiProposalQueue` modal | `ai.propose → ai.approve → ai.execute`, SHA-256 `params_hash`, `expected_revision`, TTL expiration, shadow recovery |
| **Live operation feedback / streaming events** | **EXISTS TODAY (SSE, not WebSocket)** | `LiveEventHub` (`GET /events` Server-Sent Events in `live_bridge.rs` L104–144, L1189) | Bounded 64-frame channels, max 12 subscribers; publishes `mutation` & `playhead` events. **No WebSocket server needed** unless bidirectional low-latency remote RPC is required later |
| **Human + AI Taste Memory** | **EXISTS TODAY** | `collab.sync_summary`, `collab.get_human_edits`, `collab.get_learned_preferences`, `collab.teach_rule`, `collab.apply_learned_style` | Learns from human overrides & explicit rules |
| **Offline speech-to-text (Whisper)** | **OPTIONAL RUNTIME (`MissingRuntime` if absent)** | `cap.stt.whisper_offline` in `capabilities.rs` L329–340 | Requires optional `tools/whisper/whisper-cli.exe` + GGML weights (not bundled in installer) |
| **Built-in in-app LLM prompt bar** | **REQUIRES NEW DEVELOPMENT** | `crates/motionforge_app/src/ai/provider.rs` uses `NullOfflineProvider` | App itself has no built-in LLM vendor key; intelligence runs in external MCP agent (BYOK/Antigravity/Claude/Cursor) |
| **Automatic visual scene detection / AI shot classification on raw unlabelled video files** | **REQUIRES NEW DEVELOPMENT** | No native CV/scene-cut detector crate found in `crates/` (external agent can sample frames or inspect filenames/transcripts, or call FFmpeg/vision model externally) | Recommend scoping as Phase 2/3 desktop feature (e.g., FFmpeg `scdet` shot-boundary detection + optional local/BYOK vision captioning) |
| **Website-to-Desktop live browser control** | **NOT RECOMMENDED (Security Boundary)** | `127.0.0.1` loopback + `X-MF-Token` + `icacls` current-user ACL intentionally block browser origins | Do not weaken ACL/CORS to allow arbitrary websites to control the editor! |

---

## 4. Security & Authorization Posture (Verified)

1. **Loopback Only:** `TcpListener::bind("127.0.0.1:0")` — never exposed to LAN or internet.
2. **256-bit Secret Header:** Every Live Bridge request requires `X-MF-Token` (HTTP 403 / unauthorized otherwise).
3. **Current-User OS ACL:** `restrict_file_acl_current_user` executes `icacls /inheritance:r /grant:r` on `live_bridge.json`.
4. **Connection Cap:** `MAX_CONCURRENT_BRIDGE_CONNS = 16`, SSE capped at `12` subscribers.
5. **Kill Switch:** User can click `Disable Bridge` in `AiAgentConnectModal` or set `MOTIONFORGE_DISABLE_LIVE_BRIDGE=1`.
6. **Approval Gate (FDR-05 Mode 1):** `is_direct_live_blocked()` delegates to `command_bus::classify_command(cmd).risk.requires_explicit_approval()`. Sensitive/destructive mutations cannot execute directly over `POST /ipc` — they must go through human review (`AiProposalQueue`), with single-use hash + revision checks.
7. **Origin Attribution:** `OriginInterface::McpStdio` / `live_bridge_http` is recorded separately from `Human` edits so Taste Memory and audit logs remain trustworthy.

---

## 5. Exact Guidance for Website Claims (Strict Honesty Rule)

- **SAFE TO SAY (Verified Implemented):**
  - *"Connect Antigravity, Claude Desktop, Cursor, or any MCP-compatible AI agent to your local Motion Forge Studio."*
  - *"107 structured editing, audio, media, VFX, QA, and collaboration tools exposed over local MCP (`motionforge.exe mcp`)."*
  - *"Localhost security with 256-bit token auth, Windows current-user ACL, and real-time SSE timeline updates."*
  - *"Every sensitive AI action is approval-gated with parameter SHA-256 hashes, revision binding, and before/after diffs."*
- **MUST LABEL CLEARLY AS `CONCEPTUAL DEMO` / `EXTERNAL AGENT WORKFLOW`:**
  - Any interactive website animation showing raw clips sorting themselves into scenes and populating tracks in real time.
- **MUST NOT CLAIM AS BUILT-IN TODAY:**
  - Do **not** claim Motion Forge has an integrated cloud LLM chat box inside the installer.
  - Do **not** claim Motion Forge natively performs zero-dependency visual object/scene recognition inside its Rust engine without an external AI agent or optional runtime.
  - Do **not** imply the marketing website directly controls a user's installed editor.
