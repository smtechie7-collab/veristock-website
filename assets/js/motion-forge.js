/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  VERISTOCK PRO — Multi-Product Hub & Motion Forge Interactivity
  Pure Vanilla ES6 JS • Zero innerHTML • Zero Inline Styles • Strict CSP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

(function () {
  'use strict';

  const CANONICAL_MF_URL = 'https://veristockpro.com/products/motion-forge/';
  const WHATSAPP_MF_URL =
    'https://wa.me/919925811505?text=Hello%2C%20I%20am%20interested%20in%20Motion%20Forge.%20I%20visited%20the%20Veristock%20Pro%20website%20and%20would%20like%20to%20know%20more%20about%20the%20product.';

  // Default to dark studio theme on .mf-page unless user explicitly chose light
  function applyDefaultDarkTheme() {
    if (!document.body.classList.contains('mf-page')) return;
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved === 'light') {
        document.body.classList.remove('dark');
      } else {
        document.body.classList.add('dark');
      }
    } catch (_) {
      document.body.classList.add('dark');
    }
  }

  // Enable progressive-enhancement reveal class only when JS runs
  function enableMotionFlag() {
    if (document.body.classList.contains('mf-cinematic')) {
      document.body.classList.add('mfc-js');
    }
  }

  applyDefaultDarkTheme();
  enableMotionFlag();

  document.addEventListener('DOMContentLoaded', () => {
    window.setTimeout(applyDefaultDarkTheme, 0);
    initFaqAccordion();
    initLightbox();
    initEarlyAccessForm();
    initCopyLinkButton();
    initScrollReveals();
    initPlayheadProgress();
    initSubnavSpy();
    initWorkspaceTour();
    initCompareSlider();
    initRoleChips();
  });

  /* ── 1. Accessible FAQ Accordion ───────────────────────────────────── */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('.mf-faq-trigger'));
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });
    });
  }

  /* ── 2. Screenshot Lightbox Modal ──────────────────────────────────── */
  function initLightbox() {
    const lightbox = document.getElementById('mf-lightbox');
    const imgEl = document.getElementById('mf-lightbox-img');
    const titleEl = document.getElementById('mf-lightbox-title');
    const captionEl = document.getElementById('mf-lightbox-caption');
    const closeBtn = document.getElementById('mf-lightbox-close');
    const prevBtn = document.getElementById('mf-lightbox-prev');
    const nextBtn = document.getElementById('mf-lightbox-next');
    const triggers = Array.from(document.querySelectorAll('.mf-shot-trigger'));

    if (!lightbox || !imgEl || !triggers.length) return;

    let currentIndex = 0;
    let lastFocused = null;

    function showSlide(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const btn = triggers[currentIndex];
      const src = btn.getAttribute('data-full-src') || '';
      const title = btn.getAttribute('data-title') || 'Motion Forge Screenshot';
      const caption = btn.getAttribute('data-caption') || '';
      const alt = btn.getAttribute('data-alt') || title;

      imgEl.setAttribute('src', src);
      imgEl.setAttribute('alt', alt);
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;
    }

    function openLightbox(index, opener) {
      lastFocused = opener || document.activeElement;
      showSlide(index);
      lightbox.hidden = false;
      document.body.classList.add('mf-no-scroll');
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove('mf-no-scroll');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => openLightbox(idx, btn));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        showSlide(currentIndex + 1);
      }
    });
  }

  /* ── 3. Honest Early Access Form Handler ───────────────────────────── */
  function showFormAlert(alertEl, type, messageText, includeFallbackLinks) {
    alertEl.className = 'mf-alert ' + type;
    while (alertEl.firstChild) {
      alertEl.removeChild(alertEl.firstChild);
    }

    alertEl.appendChild(document.createTextNode(messageText));

    if (includeFallbackLinks) {
      alertEl.appendChild(document.createTextNode(' '));
      const waLink = document.createElement('a');
      waLink.setAttribute('href', WHATSAPP_MF_URL);
      waLink.setAttribute('target', '_blank');
      waLink.setAttribute('rel', 'noopener noreferrer');
      waLink.textContent = 'Message us on WhatsApp (+91 99258 11505)';
      alertEl.appendChild(waLink);

      alertEl.appendChild(document.createTextNode(' or email '));
      const mailLink = document.createElement('a');
      mailLink.setAttribute('href', 'mailto:hasnainrazamemon9@gmail.com?subject=Motion%20Forge%20Early%20Access');
      mailLink.textContent = 'hasnainrazamemon9@gmail.com';
      alertEl.appendChild(mailLink);
      alertEl.appendChild(document.createTextNode('.'));
    }

    alertEl.hidden = false;
    alertEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function initEarlyAccessForm() {
    const form = document.getElementById('mf-early-access-form');
    const alertEl = document.getElementById('mf-form-alert');
    const submitBtn = document.getElementById('mf-submit-btn');
    if (!form || !alertEl || !submitBtn) return;

    const defaultBtnLabel = submitBtn.textContent;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      alertEl.hidden = true;

      const honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value.trim() !== '') {
        return;
      }

      const name = (document.getElementById('mf-name')?.value || '').trim();
      const email = (document.getElementById('mf-email')?.value || '').trim();
      const whatsapp = (document.getElementById('mf-whatsapp')?.value || '').trim();
      const role = (document.getElementById('mf-role-input')?.value || '').trim();
      const usage = (document.getElementById('mf-usage')?.value || '').trim();
      const consent = Boolean(document.getElementById('mf-consent')?.checked);

      if (!name) {
        showFormAlert(alertEl, 'mf-alert-error', 'Please enter your full name.', false);
        document.getElementById('mf-name')?.focus();
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailPattern.test(email)) {
        showFormAlert(alertEl, 'mf-alert-error', 'Please enter a valid email address.', false);
        document.getElementById('mf-email')?.focus();
        return;
      }

      if (!consent) {
        showFormAlert(
          alertEl,
          'mf-alert-error',
          'Please confirm the privacy consent checkbox so we may contact you regarding Motion Forge early access.',
          false
        );
        document.getElementById('mf-consent')?.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/smtechie7@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            product: 'Motion Forge Early Access',
            name: name,
            email: email,
            whatsapp: whatsapp || 'Not provided',
            creator_role: role || 'Not specified',
            intended_usage: usage || 'Not provided',
            privacy_consent: 'ACCEPTED',
            source_url: CANONICAL_MF_URL,
            _subject: 'Motion Forge Early Access Registration: ' + name
          })
        });

        let payload = null;
        try {
          payload = await response.json();
        } catch (_) {
          payload = null;
        }

        const confirmed =
          response.ok &&
          payload !== null &&
          (payload.success === true || payload.success === 'true');

        if (confirmed) {
          showFormAlert(
            alertEl,
            'mf-alert-success',
            'Thank you. Your Motion Forge early access request has been submitted to SM Technologies. We will notify you when early access builds open.',
            false
          );
          form.reset();
          document.querySelectorAll('.mfc-role-chip').forEach((chip) => {
            chip.setAttribute('aria-pressed', 'false');
          });
        } else {
          const statusDetail = response.ok ? 'unexpected server response' : 'HTTP ' + response.status;
          showFormAlert(
            alertEl,
            'mf-alert-error',
            'We could not submit your request (' + statusDetail + '). Your details were kept in the form so you can retry.',
            true
          );
        }
      } catch (_) {
        showFormAlert(
          alertEl,
          'mf-alert-error',
          'Submission failed due to a network or connection error. Your request was NOT sent—please retry or reach us directly:',
          true
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnLabel;
      }
    });
  }

  /* ── 4. Copy Canonical URL ─────────────────────────────────────────── */
  function initCopyLinkButton() {
    const btn = document.getElementById('mf-copy-link-btn');
    const status = document.getElementById('mf-copy-status');
    if (!btn || !status) return;

    btn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(CANONICAL_MF_URL);
          status.textContent = 'Copied: ' + CANONICAL_MF_URL;
        } else {
          status.textContent = 'Link: ' + CANONICAL_MF_URL;
        }
      } catch (_) {
        status.textContent = 'Link: ' + CANONICAL_MF_URL;
      }
      window.setTimeout(() => {
        status.textContent = '';
      }, 4500);
    });
  }

  /* ── 5. Progressive-Enhancement Scroll Reveals ─────────────────────── */
  function initScrollReveals() {
    const els = Array.from(document.querySelectorAll('.mfc-reveal'));
    if (!els.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* ── 6. Timeline Playhead Scroll Progress (Zero Inline Styles) ─────── */
  function initPlayheadProgress() {
    const bar = document.getElementById('mfc-playhead-bar');
    if (!bar) return;

    // Skip JS fallback when native CSS scroll-driven animations are supported
    if (window.CSS && CSS.supports && CSS.supports('animation-timeline', 'scroll()')) {
      return;
    }

    let ticking = false;
    function update() {
      const top = window.scrollY || document.documentElement.scrollTop;
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, Math.round((top / total) * 20) * 5)) : 0;
      bar.setAttribute('data-pct', String(pct));
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* ── 7. Sticky Sub-Nav Active Chapter Highlight ────────────────────── */
  function initSubnavSpy() {
    const links = Array.from(document.querySelectorAll('.mfc-subnav-link'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    links.forEach((link) => {
      link.addEventListener('click', () => {
        links.forEach((l) => l.classList.remove('is-active'));
        link.classList.add('is-active');
      });
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        const target = document.getElementById(href.slice(1));
        if (target) map.set(target, link);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeLink = map.get(entry.target);
            if (!activeLink) return;
            links.forEach((l) => l.classList.remove('is-active'));
            activeLink.classList.add('is-active');
          }
        });
      },
      { threshold: 0.2, rootMargin: '-120px 0px -55% 0px' }
    );

    map.forEach((_, section) => observer.observe(section));
  }

  /* ── 8. Chapter 03 Sticky Workspace Tour Switcher ──────────────────── */
  function initWorkspaceTour() {
    const buttons = Array.from(document.querySelectorAll('.mfc-tour-step'));
    const panes = Array.from(document.querySelectorAll('.mfc-tour-pane'));
    if (!buttons.length || !panes.length) return;

    function activate(stepId) {
      buttons.forEach((btn) => {
        const match = btn.getAttribute('data-tour') === stepId;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-pressed', String(match));
      });
      panes.forEach((pane) => {
        const match = pane.getAttribute('data-tour-pane') === stepId;
        pane.classList.toggle('is-active', match);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tour');
        if (id) activate(id);
      });
    });
  }

  /* ── 9. Accessible Before/After Color Look Comparison Slider ───────── */
  function initCompareSlider() {
    const range = document.getElementById('mfc-compare-range');
    const stage = document.getElementById('mfc-compare-stage');
    const readout = document.getElementById('mfc-compare-readout');
    if (!range || !stage) return;

    range.addEventListener('input', () => {
      const snapped = Math.min(90, Math.max(10, Math.round(Number(range.value) / 10) * 10));
      stage.setAttribute('data-split', String(snapped));
      if (readout) {
        readout.textContent = 'Preview split: ' + snapped + '% graded';
      }
    });
  }

  /* ── 10. Early Access Creator Role Chips ───────────────────────────── */
  function initRoleChips() {
    const chips = Array.from(document.querySelectorAll('.mfc-role-chip'));
    const hiddenInput = document.getElementById('mf-role-input');
    if (!chips.length || !hiddenInput) return;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const isSelected = chip.getAttribute('aria-pressed') === 'true';
        chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
        if (isSelected) {
          hiddenInput.value = '';
        } else {
          chip.setAttribute('aria-pressed', 'true');
          hiddenInput.value = chip.getAttribute('data-role') || chip.textContent.trim();
        }
      });
    });
  }
})();
