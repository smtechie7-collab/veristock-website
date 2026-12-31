# 02 — Stage 04: Media Capture & Asset Inventory

**Stage Status:** **PARTIAL (Verified Existing + Clean Acceptance Assets Optimized; Populated Editing Captures Pending Real Desktop Capture)**  
**Source Guarantee:** 100% genuine Motion Forge Windows pixels — **zero fabricated UI, zero macOS chrome, zero PII, zero `₹500` legacy pricing, zero private paths**.

## 1. Published Optimized WebP Assets (`assets/images/motion-forge/`)

| File | Dimensions | Size (Bytes) | Source | PII / Pricing Check | Target |
| --- | --- | ---: | --- | --- | --- |
| `studio-workspace.webp` | `1360×840` | **71,216** | `studio-workspace.png` (existing clean capture) | PASS (`Account / Free`, no path) | **< 100 KB LCP PASS** |
| `ai-approval-queue.webp` | `1360×840` | **35,528** | `ai-approval-queue.png` (existing clean capture) | PASS (pending FDR-05 queue) | < 120 KB PASS |
| `ai-approval-executed.webp` | `1360×840` | **42,524** | `MotionForge/.../03_ai_approval_queue_after_c01_executed.png` | PASS (`EXECUTED` + Audit Log, no path/₹500) | < 120 KB PASS |
| `ai-approval-rejected.webp` | `1360×840` | **51,664** | `MotionForge/.../04_ai_approval_queue_after_c02_rejected.png` | PASS (`REJECTED` state, no path/₹500) | < 120 KB PASS |
| `account-license-modal.webp` | `1360×840` | **27,346** | `account-license-modal.png` (existing clean capture) | PASS | < 120 KB PASS |
| `register-offline-token.webp` | `1360×840` | **30,852** | `register-offline-token.png` (existing clean capture) | PASS | < 120 KB PASS |
| `crop-media-bin.webp` | `495×380` | **12,204** | Exact pixel crop of `studio-workspace.png` `[0,38,495,380]` | PASS | < 120 KB PASS |
| `crop-preview-player.webp` | `545×380` | **9,438** | Exact pixel crop of `studio-workspace.png` `[495,38,545,380]` | PASS | < 120 KB PASS |
| `crop-inspector-cache.webp` | `320×770` | **26,346** | Exact pixel crop of `studio-workspace.png` `[1040,38,320,770]` | PASS | < 120 KB PASS |
| `crop-timeline-toolbar.webp` | `1040×396` | **15,888** | Exact pixel crop of `studio-workspace.png` `[0,412,1040,396]` | PASS | < 120 KB PASS |

*Note: Existing legacy `.png` files (`studio-workspace.png`, `motion-forge-og.png`, etc.) were intentionally preserved so OG social previews and any external links never break.*

## 2. Rejected Existing MotionForge Acceptance Captures (Hygiene Audit)
- `01_desktop_loaded_with_ai_badge.png` — **EXCLUDED** (shows legacy `Upgrade ₹500` button + private path `C:\Users\sm\...`).
- `07_ai_shadow_recovery_indicator.png` — **EXCLUDED** (shows legacy `Upgrade ₹500` button + private path `C:\Users\sm\...`).
- `08_approved_ai_project_save_complete.png` — **EXCLUDED** (shows private path `C:\Users\sm\Desktop\MotionForge\...`).

## 3. Pending Real Desktop Captures (Media Gap List)
Because launching the live desktop app and opening a populated sample project was not performed to avoid modifying user desktop state/licensing files, the following visuals remain **marked honestly as pending real capture**:
1. **Populated Studio Workspace** (with real multi-track clips, waveforms, thumbnails, and active preview frame).
2. **Zoomed Multi-Track Timeline Close-Up** (showing populated V1/V2/FX/A1/A2 lanes).
3. **`AiAgentConnectModal` Screenshot** (MCP config JSON & Bridge Active badge — without exposing secret tokens).
4. **`AudioMixerPanel` Screenshot** (live 6-bus DSP mixer).
5. **Effects, Transitions & Titles Tab Captures** + real Before/After Color Grade frame pair.
6. **`ExportWorkstation` Modal Screenshot** (resolution/watermark gating & encoder choices).
7. **`RevisionIntelligencePanel` / `CapabilitiesHubPanel` Screenshot**.
8. **Optional 30–60s Real Recording:** Antigravity controlling Motion Forge over MCP (`WebM`/`MP4`).
