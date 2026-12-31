/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  VERISTOCK PRO — Motion Forge Interactive AI Workflow Simulation
  Pure Vanilla ES6 JS • Zero Dependencies • Zero innerHTML • Zero Inline Style
  Strictly a browser-side conceptual simulation (never connects to localhost)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

(function () {
  'use strict';

  const STEP_DATA = {
    1: {
      title: 'Step 1 — User Instruction',
      note: 'A creator sends a natural-language editing request inside an MCP-compatible AI agent (such as Antigravity, Claude Desktop, or Cursor).',
      logs: [
        { tone: 'teal', text: '[agent] Prompt received in external MCP client.' },
        { tone: '', text: '[mode] Read-only inspection queued before any proposal.' },
        { tone: 'amber', text: '[safety] Browser simulation active — no real local connection.' }
      ],
      groupClips: false
    },
    2: {
      title: 'Step 2 — MCP Inspection',
      note: 'The external agent reads project structure, media metadata, and available capabilities through Motion Forge\'s bundled MCP stdio server (107 tools, 6 resources).',
      logs: [
        { tone: 'teal', text: '-> resources/read motionforge://project/current' },
        { tone: 'teal', text: '-> tools/call inspect.media ({})' },
        { tone: 'teal', text: '-> tools/call media.verify ({})' },
        { tone: 'green', text: '<- 6 media items verified (metadata & durations loaded).' }
      ],
      groupClips: false
    },
    3: {
      title: 'Step 3 — Media Organization',
      note: 'Clips are grouped using available metadata, filenames, transcripts, and shot manifests. Note: automated visual scene classification requires an external vision capability — not native Rust CV.',
      logs: [
        { tone: '', text: '[group] intro_01.mp4 + interview_a.mp4 -> Main Story' },
        { tone: '', text: '[group] broll_drone.mp4 + product_shot.mp4 -> Supporting Footage' },
        { tone: '', text: '[group] title_lowerthird.html -> Titles / Overlays' },
        { tone: 'green', text: '[group] voiceover_hi.wav + bg_music.wav -> Audio Stems' }
      ],
      groupClips: true
    },
    4: {
      title: 'Step 4 — Proposed Timeline (Pending Approval)',
      note: 'The agent prepares a structured multi-track plan (V1, V2, V3, A1, A2). Nothing is applied yet — dashed ghost clips show the proposed layout.',
      logs: [
        { tone: 'amber', text: '-> tools/call batch.plan (dry-run preview)' },
        { tone: 'amber', text: '-> ai.propose: timeline arrangement (rev 1, SHA-256 bound)' },
        { tone: '', text: '[status] Waiting for explicit human decision in Step 5.' }
      ],
      groupClips: true
    },
    5: {
      title: 'Step 5 — Human Approval Gate (FDR-05)',
      note: 'Before mutating the project, Motion Forge\'s Unified Command Bus requires explicit approval bound to the expected revision and SHA-256 parameter hash. Click Approve & Execute or Reject below.',
      logs: [
        { tone: 'amber', text: '[FDR-05] Direct unapproved live mutation blocked.' },
        { tone: 'amber', text: '[queue] Proposal prop_demo_001 awaiting human review...' },
        { tone: '', text: '[action] Choose Approve & Execute OR Reject.' }
      ],
      groupClips: true
    },
    6: {
      title: 'Step 6 — Execution Feedback',
      noteApproved: 'Simulated execution complete! Clips slide into V1–A2 and a simulated SSE event notification updates connected listeners (mirroring Live Bridge GET /events).',
      noteRejected: 'Proposal rejected! Zero timeline mutations were executed and the project remains untouched (mirroring shadow recovery isolation).',
      logsApproved: [
        { tone: 'green', text: '[FDR-05] Human approved prop_demo_001 (rev 1 hash matched).' },
        { tone: 'teal', text: '-> ai.execute: timeline.create_track + timeline.add_clip' },
        { tone: 'teal', text: '<- SSE GET /events: {"event":"mutation","rev":2}' },
        { tone: 'green', text: '[done] Multi-track arrangement applied cleanly.' }
      ],
      logsRejected: [
        { tone: 'red', text: '[FDR-05] Proposal prop_demo_001 REJECTED by human editor.' },
        { tone: 'green', text: '[safe] 0 mutations executed. Project revision stays rev 1.' },
        { tone: '', text: '[hint] Click Replay Simulation to test Approve & Execute.' }
      ],
      groupClips: true
    },
    7: {
      title: 'Step 7 — Human Refinement & Taste Memory',
      noteApproved: 'The human editor reviews and fine-tunes the edit. Overrides are tracked so AI learns preferences (mirroring collab.sync_summary and collab.teach_rule).',
      noteRejected: 'No AI changes were applied. The editor keeps full manual control over every clip, track, and audio bus.',
      logsApproved: [
        { tone: 'teal', text: '[human] Timeline review active — full undo/redo available.' },
        { tone: 'green', text: '[collab] Human overrides logged for AI Taste Memory.' },
        { tone: '', text: '[try] Click "Simulate -4 dB Music Trim" below.' }
      ],
      logsRejected: [
        { tone: 'green', text: '[human] Original project preserved without AI edits.' },
        { tone: '', text: '[hint] Click Reset & Replay to explore the approval path.' }
      ],
      groupClips: true
    }
  };

  function setLogLines(logEl, lines) {
    while (logEl.firstChild) logEl.removeChild(logEl.firstChild);
    lines.forEach(function (entry) {
      const span = document.createElement('span');
      span.className = 'mfd-log-line';
      if (entry.tone) span.setAttribute('data-tone', entry.tone);
      span.textContent = entry.text;
      logEl.appendChild(span);
    });
  }

  function initWorkflowDemo() {
    const shell = document.getElementById('mfd-demo');
    if (!shell) return;

    const tabs = Array.from(shell.querySelectorAll('.mfd-step-tab'));
    const clips = Array.from(shell.querySelectorAll('.mfd-clip-chip'));
    const titleEl = document.getElementById('mfd-step-title');
    const noteEl = document.getElementById('mfd-step-note');
    const logEl = document.getElementById('mfd-log');
    const approvalBox = document.getElementById('mfd-approval-box');
    const approvalStatus = document.getElementById('mfd-approval-status');
    const approveBtn = document.getElementById('mfd-approve-btn');
    const rejectBtn = document.getElementById('mfd-reject-btn');
    const refineBtn = document.getElementById('mfd-refine-btn');
    const prevBtn = document.getElementById('mfd-prev-btn');
    const nextBtn = document.getElementById('mfd-next-btn');
    const playBtn = document.getElementById('mfd-play-btn');
    const resetBtn = document.getElementById('mfd-reset-btn');
    const liveAnnounce = document.getElementById('mfd-announce');

    let step = 1;
    let decision = 'pending'; // 'pending' | 'approved' | 'rejected'
    let refined = false;
    let playTimer = null;

    function stopAutoPlay() {
      if (playTimer !== null) {
        window.clearInterval(playTimer);
        playTimer = null;
      }
      if (playBtn) playBtn.textContent = 'Play Walkthrough';
    }

    function render() {
      const info = STEP_DATA[step];
      shell.setAttribute('data-step', String(step));
      shell.setAttribute('data-decision', decision);
      shell.setAttribute('data-refined', refined ? 'true' : 'false');

      tabs.forEach(function (tab, idx) {
        const s = idx + 1;
        let state = 'idle';
        if (s === step) state = 'active';
        else if (decision === 'rejected' && s >= 5) state = 'rejected';
        else if (s < step) state = 'done';
        tab.setAttribute('data-state', state);
        tab.setAttribute('aria-selected', s === step ? 'true' : 'false');
      });

      clips.forEach(function (chip) {
        if (info.groupClips) {
          chip.setAttribute('data-group', chip.getAttribute('data-scene') || 'main');
        } else {
          chip.removeAttribute('data-group');
        }
      });

      if (titleEl) titleEl.textContent = info.title;

      if (noteEl) {
        if (step === 6) {
          noteEl.textContent = decision === 'rejected' ? info.noteRejected : info.noteApproved;
        } else if (step === 7) {
          noteEl.textContent = decision === 'rejected' ? info.noteRejected : info.noteApproved;
        } else {
          noteEl.textContent = info.note;
        }
      }

      if (logEl) {
        if (step === 6) {
          setLogLines(logEl, decision === 'rejected' ? info.logsRejected : info.logsApproved);
        } else if (step === 7) {
          const lines = (decision === 'rejected' ? info.logsRejected : info.logsApproved).slice();
          if (refined && decision === 'approved') {
            lines.push({
              tone: 'green',
              text: '[taste-memory] Saved rule: "Keep A2 score bed -4 dB under voiceover."'
            });
          }
          setLogLines(logEl, lines);
        } else {
          setLogLines(logEl, info.logs);
        }
      }

      if (approvalBox) {
        approvalBox.setAttribute('data-status', decision);
        if (step >= 5) {
          approvalBox.classList.remove('mfd-hidden');
        } else {
          approvalBox.classList.add('mfd-hidden');
        }
      }

      if (approvalStatus) {
        if (decision === 'approved') approvalStatus.textContent = 'STATUS: APPROVED & EXECUTED (SIMULATED)';
        else if (decision === 'rejected') approvalStatus.textContent = 'STATUS: REJECTED — ZERO CHANGES EXECUTED';
        else approvalStatus.textContent = 'STATUS: PENDING HUMAN REVIEW';
      }

      if (approveBtn) approveBtn.disabled = decision !== 'pending';
      if (rejectBtn) rejectBtn.disabled = decision !== 'pending';

      if (refineBtn) {
        if (step === 7 && decision === 'approved') {
          refineBtn.classList.remove('mfd-hidden');
          refineBtn.disabled = refined;
          refineBtn.textContent = refined ? 'Taste Rule Saved' : 'Simulate -4 dB Music Trim';
        } else {
          refineBtn.classList.add('mfd-hidden');
        }
      }

      if (prevBtn) prevBtn.disabled = step <= 1;
      if (nextBtn) nextBtn.disabled = step >= 7 || (step === 5 && decision === 'pending');

      if (liveAnnounce) liveAnnounce.textContent = info.title;
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        stopAutoPlay();
        const target = idx + 1;
        if (target >= 6 && decision === 'pending') {
          step = 5;
        } else {
          step = target;
        }
        render();
      });
    });

    if (approveBtn) {
      approveBtn.addEventListener('click', function () {
        stopAutoPlay();
        decision = 'approved';
        step = 6;
        render();
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener('click', function () {
        stopAutoPlay();
        decision = 'rejected';
        step = 6;
        render();
      });
    }

    if (refineBtn) {
      refineBtn.addEventListener('click', function () {
        refined = true;
        render();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        stopAutoPlay();
        if (step > 1) {
          step -= 1;
          render();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        stopAutoPlay();
        if (step < 7) {
          if (step === 5 && decision === 'pending') return;
          step += 1;
          render();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopAutoPlay();
        step = 1;
        decision = 'pending';
        refined = false;
        render();
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (playTimer !== null) {
          stopAutoPlay();
          return;
        }
        if (step >= 5 && decision === 'pending') {
          return;
        }
        if (step === 7) {
          step = 1;
          decision = 'pending';
          refined = false;
          render();
        }
        const prefersReduced =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const delayMs = prefersReduced ? 600 : 1800;

        playBtn.textContent = 'Pause';
        playTimer = window.setInterval(function () {
          if (step < 5) {
            step += 1;
            render();
            if (step === 5 && decision === 'pending') {
              stopAutoPlay();
            }
          } else {
            stopAutoPlay();
          }
        }, delayMs);
      });
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', initWorkflowDemo);
})();
