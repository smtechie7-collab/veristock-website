# 11 — Feature Claim & Source Verification Ledger

Every claim published on `products/motion-forge/index.html` and `index.html` was checked read-only against `C:\Users\sm\Desktop\MotionForge`:

| Website Claim | Source Evidence Verified | Status Label |
| --- | --- | --- |
| Tauri v2 + React 19 + 7-crate Rust engine | `frontend/package.json`, `crates/` (`app`, `audio`, `cli`, `compositor`, `media`, `time`, `timeline`) | `IMPLEMENTED` |
| **FFmpeg 7.1.6 shared LGPLv3** | `tools/ffmpeg/bin/ffmpeg.exe -version` (`--enable-version3 --enable-shared --disable-gpl --disable-nonfree`), `LICENSE.txt` (`COPYING.LGPLv3`), commit `00627db` | **`IMPLEMENTED`** (formal external legal review noted as pending) |
| Export encoders (`h264_qsv`, `h264_mf`, `hevc_mf`, `mpeg4`, `prores_ks`, `ffv1`) | `frontend/src/components/ExportWorkstation.tsx` L68–75 | `IMPLEMENTED` |
| Bundled MCP stdio server (`motionforge.exe mcp`, `2024-11-05`) | `crates/motionforge_cli/src/mcp_server.rs`, `frontend/src-tauri/tauri.conf.json` | `IMPLEMENTED` |
| 107 structured AI tools + 6 MCP resources | `crates/motionforge_app/src/ai/tools.rs` (exact count: 107), `mcp_server.rs` (`resources/list`: 6) | `IMPLEMENTED` |
| Antigravity / Claude Desktop / Cursor connection UI | `frontend/src/components/AiAgentConnectModal.tsx` L111–113 | `IMPLEMENTED` |
| Loopback Live Bridge (`127.0.0.1`, 256-bit `X-MF-Token`, `icacls` ACL, SSE `GET /events`) | `frontend/src-tauri/src/live_bridge.rs` | `IMPLEMENTED` |
| FDR-05 approval queue (`ai.propose → approve → execute`, SHA-256 hash, rev binding, shadow recovery) | `crates/motionforge_app/src/command_bus.rs`, `workflow.rs`, `aiProposalUtils.ts`, `ai-approval-*.webp` | `IMPLEMENTED` |
| 6-bus audio DSP (`B1_DIALOGUE`–`B6_FOLEY_IMPACT`), 5 mastering profiles, 6 SFX synth kinds, REAPER `.RPP` | `frontend/src/components/AudioMixerPanel.tsx` L14–43, `capabilities.rs` | `IMPLEMENTED` |
| 10 native A/B transitions, 10 visual transitions, 6 light leaks | `frontend/src/components/bin/TransitionsTab.tsx` | `IMPLEMENTED` |
| 10 color looks + 3D `.cube` LUT + Photo Montage + Hyperlapse 47° Mirror Reveal + Sandboxed HTML VFX | `frontend/src/components/bin/EffectsTab.tsx`, `capabilities.rs` | `IMPLEMENTED` |
| Taste Memory (`collab.sync_summary`, `collab.teach_rule`) & AI Features Atlas | `frontend/src/components/CapabilitiesHubPanel.tsx`, `tools.rs` | `IMPLEMENTED` |
| Offline Whisper STT | `capabilities.rs` (`cap.stt.whisper_offline` — `MissingRuntime` unless external binary/model added) | Optional Runtime |
| Built-in LLM provider / Native visual scene-cut detection | `crates/motionforge_app/src/ai/provider.rs` (`NullOfflineProvider`) | `IN DEVELOPMENT` / Not Native |
| 60 FPS Full HD GPU zero-readback preview | Prior verified audit + release status notes | `IN DEVELOPMENT` |
| Online checkout & Authenticode-signed installer/updater | `products/motion-forge/terms.html` & Founder Decision | `PLANNED` |
| Free 720p watermarked / 30-min 4K trial / Pro 1 seat, 0s cooldown, 1-day offline lease, Ed25519 `mf-prod-k1`, DPAPI, `MFREV1` | `account-license-modal.webp`, `register-offline-token.webp`, `privacy.html`, `terms.html` | `IMPLEMENTED` |
