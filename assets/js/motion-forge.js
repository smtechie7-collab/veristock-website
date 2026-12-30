/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  VERISTOCK PRO — Multi-Product Hub & Motion Forge Interactivity
  Pure Vanilla ES6 JS • Zero innerHTML with dynamic data • Honest errors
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

  // Run immediately once script executes (deferred, DOM parsed)
  applyDefaultDarkTheme();

  document.addEventListener('DOMContentLoaded', () => {
    // Re-confirm after main.js DOMContentLoaded listener runs
    window.setTimeout(applyDefaultDarkTheme, 0);
    initFaqAccordion();
    initLightbox();
    initEarlyAccessForm();
    initCopyLinkButton();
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
    // Safely clear existing nodes without innerHTML
    while (alertEl.firstChild) {
      alertEl.removeChild(alertEl.firstChild);
    }

    const msgNode = document.createTextNode(messageText);
    alertEl.appendChild(msgNode);

    if (includeFallbackLinks) {
      alertEl.appendChild(document.createTextNode(' '));
      const waLink = document.createElement('a');
      waLink.setAttribute('href', WHATSAPP_MF_URL);
      waLink.setAttribute('target', '_blank');
      waLink.setAttribute('rel', 'noopener');
      waLink.textContent = 'Message us on WhatsApp (+91 99258 11505)';
      alertEl.appendChild(waLink);

      alertEl.appendChild(document.createTextNode(' or email '));
      const mailLink = document.createElement('a');
      mailLink.setAttribute('href', 'mailto:smtechie7@gmail.com?subject=Motion%20Forge%20Early%20Access');
      mailLink.textContent = 'smtechie7@gmail.com';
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

      // Honeypot bot guard
      const honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value.trim() !== '') {
        return;
      }

      const name = (document.getElementById('mf-name')?.value || '').trim();
      const email = (document.getElementById('mf-email')?.value || '').trim();
      const whatsapp = (document.getElementById('mf-whatsapp')?.value || '').trim();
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

  /* ── 4. Copy Canonical URL (QR / Social Share Utility) ─────────────── */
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
})();
