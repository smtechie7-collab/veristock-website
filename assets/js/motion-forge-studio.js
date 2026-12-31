/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  MOTION FORGE STUDIO — Multi-Page Interactive Controller v2.0
  Pure Vanilla ES6 • Zero innerHTML • Zero Inline Styles • Strict CSP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

(function () {
  'use strict';

  /* ── 0. Default Dark Studio Theme (Sync Before First Paint) ────────── */
  function applyInitialTheme() {
    if (!document.body.classList.contains('mfs-body')) return;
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

  function enableProgressiveMotion() {
    if (document.body.classList.contains('mfs-body')) {
      document.body.classList.add('mfs-js');
    }
  }

  /* ── 0B. Legacy Single-Page Hash Compatibility Router ──────────────── */
  function handleLegacyIncomingHashes() {
    const path = window.location.pathname || '';
    const isMfHome =
      path.endsWith('/products/motion-forge/') ||
      path.endsWith('/products/motion-forge/index.html');
    if (!isMfHome) return;

    const hash = (window.location.hash || '').toLowerCase();
    const pricingHashes = {
      '#download': 'pricing/#download',
      '#delivery': 'pricing/#download',
      '#requirements': 'pricing/#requirements',
      '#plans': 'pricing/#plans',
      '#early-access': 'pricing/#updates-form',
      '#team': 'pricing/#contact-team',
      '#office': 'pricing/#contact-team'
    };
    const featureHashes = {
      '#timeline-control': 'features/#timeline-engine',
      '#media-org': 'features/#media-intelligence',
      '#vfx-titles': 'features/#effects-transitions',
      '#audio-dsp': 'features/#audio-dsp',
      '#revision-intelligence': 'features/#ai-mcp-architecture',
      '#architecture': 'features/#export-engine'
    };

    if (Object.prototype.hasOwnProperty.call(pricingHashes, hash)) {
      window.location.replace(pricingHashes[hash]);
    } else if (Object.prototype.hasOwnProperty.call(featureHashes, hash)) {
      window.location.replace(featureHashes[hash]);
    }
  }

  applyInitialTheme();
  enableProgressiveMotion();
  handleLegacyIncomingHashes();

  document.addEventListener('DOMContentLoaded', function () {
    bindCommercialConfig();
    initThemeToggle();
    initMobileDrawer();
    initPlayheadBar();
    initScrollReveals();
    initShowcaseTabs();
    initLightbox();
    initFaqAccordion();
    initCopyButtons();
    initUpdatesForm();
  });

  /* ── 1. Bind Centralized Commercial & Release Config ───────────────── */
  function bindCommercialConfig() {
    const cfg = window.MF_STUDIO_CONFIG;
    if (!cfg) return;

    const textMap = {
      'product-name': cfg.productName,
      'version': cfg.version,
      'platform': cfg.platform,
      'release-stage': cfg.releaseStage,
      'release-badge': cfg.releaseBadge,
      'mcp-tools': cfg.mcpToolsCount,
      'mcp-resources': cfg.mcpResourcesCount,
      'ffmpeg-build': cfg.ffmpegBuild,
      'installer-filename': cfg.installer.filename,
      'installer-size': cfg.installer.reportedSize,
      'installer-arch': cfg.installer.architecture,
      'installer-signing': cfg.installer.signingStatusText,
      'installer-sha256': cfg.installer.sha256
        ? cfg.installer.sha256
        : cfg.installer.sha256PendingText,
      'pro-price': cfg.proOffer.termsVerified
        ? cfg.proOffer.confirmedPriceDisplay
        : cfg.proOffer.pendingPriceDisplay,
      'pro-sublabel': cfg.proOffer.pendingSublabel,
      'sales-channel': cfg.proOffer.salesChannelLabel
    };

    document.querySelectorAll('[data-mf-text]').forEach(function (el) {
      const key = el.getAttribute('data-mf-text');
      if (key && Object.prototype.hasOwnProperty.call(textMap, key) && textMap[key]) {
        el.textContent = textMap[key];
      }
    });

    const hrefMap = {
      'direct-download': cfg.installer.directDownloadUrl,
      'drive-view': cfg.installer.driveViewUrl,
      'claim-pro': cfg.proOffer.claimOfferUrl,
      'request-demo': cfg.proOffer.demoRequestUrl,
      'support-wa': cfg.proOffer.supportWhatsappUrl,
      'pm-wa': cfg.contacts.pmWhatsappUrl,
      'office-maps': cfg.contacts.officeMapsUrl
    };

    document.querySelectorAll('[data-mf-href]').forEach(function (el) {
      const key = el.getAttribute('data-mf-href');
      if (key && Object.prototype.hasOwnProperty.call(hrefMap, key) && hrefMap[key]) {
        el.setAttribute('href', hrefMap[key]);
      }
    });
  }

  /* ── 2. Light / Dark Theme Controller ──────────────────────────────── */
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    btn.addEventListener('click', function () {
      const isDark = document.body.classList.toggle('dark');
      try {
        window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch (_) {
        /* localStorage blocked */
      }
    });
  }

  /* ── 3. Accessible Mobile Navigation Drawer ────────────────────────── */
  function initMobileDrawer() {
    const btn = document.getElementById('mfs-menu-toggle');
    const nav = document.getElementById('mfs-nav');
    if (!btn || !nav) return;

    function closeMenu() {
      document.body.classList.remove('mfs-nav-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
      const open = document.body.classList.toggle('mfs-nav-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && document.body.classList.contains('mfs-nav-open')) {
        closeMenu();
        btn.focus();
      }
    });
  }

  /* ── 4. Scroll Progress Playhead Fallback (Zero Inline Styles) ─────── */
  function initPlayheadBar() {
    const bar = document.getElementById('mfs-playhead');
    if (!bar) return;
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
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* ── 5. Progressive Scroll Reveal ──────────────────────────────────── */
  function initScrollReveals() {
    const items = Array.from(document.querySelectorAll('.mfs-reveal'));
    if (!items.length) return;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ── 6. Accessible Interactive Product Showcase Tabs ───────────────── */
  function initShowcaseTabs() {
    const tablists = Array.from(document.querySelectorAll('[role="tablist"][data-mfs-tabs]'));
    if (!tablists.length) return;

    tablists.forEach(function (list) {
      const groupName = list.getAttribute('data-mfs-tabs');
      const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
      const panes = Array.from(
        document.querySelectorAll('[data-mfs-pane-group="' + groupName + '"]')
      );
      if (!tabs.length || !panes.length) return;

      function activateTab(nextTab, shouldFocus) {
        const targetId = nextTab.getAttribute('data-tab-target');
        tabs.forEach(function (t) {
          const active = t === nextTab;
          t.setAttribute('aria-selected', String(active));
          t.setAttribute('tabindex', active ? '0' : '-1');
        });
        panes.forEach(function (pane) {
          const match = pane.id === targetId;
          pane.classList.toggle('is-active', match);
          pane.hidden = !match;
        });
        if (shouldFocus) {
          nextTab.focus();
          if (typeof nextTab.scrollIntoView === 'function') {
            nextTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        }
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () {
          activateTab(tab, false);
        });

        tab.addEventListener('keydown', function (event) {
          let nextIdx = null;
          if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') nextIdx = 0;
          else if (event.key === 'End') nextIdx = tabs.length - 1;

          if (nextIdx !== null) {
            event.preventDefault();
            activateTab(tabs[nextIdx], true);
          }
        });
      });
    });
  }

  /* ── 7. Accessible Screenshot Lightbox ─────────────────────────────── */
  function initLightbox() {
    const lightbox = document.getElementById('mfs-lightbox');
    const imgEl = document.getElementById('mfs-lightbox-img');
    const titleEl = document.getElementById('mfs-lightbox-title');
    const captionEl = document.getElementById('mfs-lightbox-caption');
    const closeBtn = document.getElementById('mfs-lightbox-close');
    const prevBtn = document.getElementById('mfs-lightbox-prev');
    const nextBtn = document.getElementById('mfs-lightbox-next');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));

    if (!lightbox || !imgEl || !triggers.length) return;

    let currentIndex = 0;
    let openerEl = null;

    function showSlide(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const btn = triggers[currentIndex];
      const src = btn.getAttribute('data-lightbox-src') || '';
      const title = btn.getAttribute('data-lightbox-title') || 'Motion Forge Studio Capture';
      const caption = btn.getAttribute('data-lightbox-caption') || '';
      const alt = btn.getAttribute('data-lightbox-alt') || title;

      imgEl.setAttribute('src', src);
      imgEl.setAttribute('alt', alt);
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;
    }

    function openAt(index, opener) {
      openerEl = opener || document.activeElement;
      showSlide(index);
      lightbox.hidden = false;
      document.body.classList.add('mfs-no-scroll');
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.classList.remove('mfs-no-scroll');
      if (openerEl && typeof openerEl.focus === 'function') {
        openerEl.focus();
      }
    }

    triggers.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        openAt(idx, btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { showSlide(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showSlide(currentIndex + 1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) close();
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowLeft') showSlide(currentIndex - 1);
      else if (event.key === 'ArrowRight') showSlide(currentIndex + 1);
    });
  }

  /* ── 8. Accessible FAQ Accordion ───────────────────────────────────── */
  function initFaqAccordion() {
    const buttons = Array.from(document.querySelectorAll('.mfs-faq-btn'));
    buttons.forEach(function (btn) {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      btn.addEventListener('click', function () {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  /* ── 9. Copy Command / Copy Link Buttons ───────────────────────────── */
  function initCopyButtons() {
    const buttons = Array.from(document.querySelectorAll('[data-copy-text]'));
    buttons.forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const text = btn.getAttribute('data-copy-text') || '';
        const feedbackId = btn.getAttribute('data-copy-feedback');
        const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;
        if (!text) return;

        let message = 'Copied to clipboard.';
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(text);
          } else {
            message = text;
          }
        } catch (_) {
          message = text;
        }

        if (feedbackEl) {
          feedbackEl.textContent = message;
          window.setTimeout(function () {
            feedbackEl.textContent = '';
          }, 4200);
        }
      });
    });
  }

  /* ── 10. Honest Release & Commercial Updates Form (FormSubmit) ─────── */
  function renderAlert(alertEl, toneClass, message, includeFallbacks) {
    const cfg = window.MF_STUDIO_CONFIG;
    alertEl.className = 'mfs-alert ' + toneClass;
    while (alertEl.firstChild) {
      alertEl.removeChild(alertEl.firstChild);
    }
    alertEl.appendChild(document.createTextNode(message));

    if (includeFallbacks && cfg) {
      alertEl.appendChild(document.createTextNode(' '));
      const wa = document.createElement('a');
      wa.setAttribute('href', cfg.proOffer.supportWhatsappUrl);
      wa.setAttribute('target', '_blank');
      wa.setAttribute('rel', 'noopener noreferrer');
      wa.textContent = 'Message SM Technologies on WhatsApp (' + cfg.contacts.founderPhone + ')';
      alertEl.appendChild(wa);

      alertEl.appendChild(document.createTextNode(' or email '));
      const mail = document.createElement('a');
      mail.setAttribute('href', 'mailto:' + cfg.contacts.founderEmail);
      mail.textContent = cfg.contacts.founderEmail;
      alertEl.appendChild(mail);
      alertEl.appendChild(document.createTextNode('.'));
    }

    alertEl.hidden = false;
  }

  function initUpdatesForm() {
    const form = document.getElementById('mfs-updates-form');
    const alertEl = document.getElementById('mfs-form-alert');
    const submitBtn = document.getElementById('mfs-submit-btn');
    const cfg = window.MF_STUDIO_CONFIG;
    if (!form || !alertEl || !submitBtn || !cfg) return;

    const originalText = submitBtn.textContent;

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      alertEl.hidden = true;

      const honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value.trim() !== '') return;

      const name = (document.getElementById('mfs-name')?.value || '').trim();
      const email = (document.getElementById('mfs-email')?.value || '').trim();
      const whatsapp = (document.getElementById('mfs-whatsapp')?.value || '').trim();
      const topic = (document.getElementById('mfs-topic')?.value || '').trim();
      const consent = Boolean(document.getElementById('mfs-consent')?.checked);

      if (!name) {
        renderAlert(alertEl, 'mfs-alert-error', 'Please enter your full name.', false);
        document.getElementById('mfs-name')?.focus();
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        renderAlert(alertEl, 'mfs-alert-error', 'Please enter a valid email address.', false);
        document.getElementById('mfs-email')?.focus();
        return;
      }

      if (!consent) {
        renderAlert(
          alertEl,
          'mfs-alert-error',
          'Please confirm the privacy consent checkbox before submitting.',
          false
        );
        document.getElementById('mfs-consent')?.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      try {
        const res = await fetch(cfg.contacts.formSubmitAjaxUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            product: 'Motion Forge Studio Inquiry / Release Notification',
            name: name,
            email: email,
            whatsapp: whatsapp || 'Not provided',
            inquiry_topic: topic || 'Release & Commercial Updates',
            privacy_consent: 'ACCEPTED',
            source_url: window.location.href,
            _subject: 'Motion Forge Studio Website Inquiry: ' + name
          })
        });

        let data = null;
        try {
          data = await res.json();
        } catch (_) {
          data = null;
        }

        if (res.ok && data && (data.success === true || data.success === 'true')) {
          renderAlert(
            alertEl,
            'mfs-alert-success',
            'Thank you. Your inquiry has been sent to SM Technologies.',
            false
          );
          form.reset();
        } else {
          renderAlert(
            alertEl,
            'mfs-alert-error',
            'Could not complete submission (' + (res.ok ? 'unexpected relay response' : 'HTTP ' + res.status) + '). Your entries remain in the form.',
            true
          );
        }
      } catch (_) {
        renderAlert(
          alertEl,
          'mfs-alert-error',
          'Network error while contacting the email relay. Your request was NOT sent—please retry or contact us directly:',
          true
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
})();
