/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  MOTION FORGE STUDIO — Centralized Commercial & Release Configuration
  Single Source of Truth across Home, Features, and Pricing & Download
  Pure Vanilla ES6 • Zero Secrets • Strict CSP Safe
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

(function () {
  'use strict';

  /**
   * IMPORTANT GOVERNANCE NOTE:
   * - Never invent unverified SHA-256 hashes or unapproved commercial commitments.
   * - `installer.filename`, `installer.reportedSize`, and `installer.sha256` are
   *   cryptographically verified directly against the live Google Drive binary
   *   (`id=123dc-XDjc4FaSWsCBO4LO8sY5T4CqodK`, 45,578,036 bytes, MZ PE executable).
   * - `proOffer.termsVerified` remains `false` until Founder confirms exact license
   *   duration, GST treatment, and formal refund policy.
   */
  const MF_STUDIO_CONFIG = Object.freeze({
    productName: 'Motion Forge Studio',
    publisher: 'SM Technologies',
    version: '0.1.0',
    platform: 'Windows 10 / 11 (64-bit)',
    releaseStage: 'Unsigned Preview Build (v0.1.0)',
    releaseBadge: 'Preview v0.1.0 • Windows 64-bit',
    mcpToolsCount: '107',
    mcpResourcesCount: '6',
    ffmpegBuild: 'FFmpeg 7.1.6 (Shared LGPLv3)',

    installer: Object.freeze({
      filename: 'MotionForge Studio_0.1.0_x64-setup.exe',
      reportedSize: '43.47 MB (45,578,036 bytes)',
      architecture: 'x86_64 Per-User NSIS (%LOCALAPPDATA%\\MotionForge Studio)',
      codeSigned: false,
      signingStatusText: 'Unsigned Preview — Windows SmartScreen confirmation expected',
      sha256: 'b37f5fc36306d2361102a2695fb78404f5a961a6e13e63006beedd01e0d495f8',
      sha256PendingText:
        'Pending publication — verify publisher source and run Get-FileHash locally after download',
      directDownloadUrl:
        'https://drive.google.com/uc?export=download&id=123dc-XDjc4FaSWsCBO4LO8sY5T4CqodK',
      driveViewUrl:
        'https://drive.google.com/file/d/123dc-XDjc4FaSWsCBO4LO8sY5T4CqodK/view?usp=drive_link'
    }),

    freeEdition: Object.freeze({
      name: 'Free Starter',
      priceDisplay: 'Free',
      subtitle: 'Direct Windows download • Ongoing local editing',
      exportCap: 'Up to 720p (1280×720), watermarked output'
    }),

    trialEdition: Object.freeze({
      name: '30-Minute Pro Trial',
      priceDisplay: 'Included',
      subtitle: 'One-time 30-min (1,800s) 4K evaluation per verified account'
    }),

    proOffer: Object.freeze({
      termsVerified: false,
      confirmedPriceDisplay: '',
      pendingPriceDisplay: 'Early Bird Inquiry',
      pendingSublabel: 'Assisted commercial offer via SM Technologies (₹1,000 promotional tier subject to term & GST confirmation)',
      salesChannelLabel: 'Assisted Direct Sales via Official WhatsApp (+91 99258 11505)',
      whatsappNumberDisplay: '+91 99258 11505',
      claimOfferUrl:
        'https://wa.me/919925811505?text=Hello%20SM%20Technologies%2C%20I%20would%20like%20to%20enquire%20about%20the%20Motion%20Forge%20Studio%20Pro%20Early%20Bird%20offer%2C%20confirm%20official%20terms%20(price%2C%20license%20duration%2C%20GST%2C%20and%20refund%20policy)%2C%20and%20request%20assisted%20order%20verification.',
      demoRequestUrl:
        'https://wa.me/919925811505?text=Hello%20SM%20Technologies%2C%20I%20would%20like%20to%20request%20a%20live%20walkthrough%20or%20demo%20of%20Motion%20Forge%20Studio.',
      supportWhatsappUrl:
        'https://wa.me/919925811505?text=Hello%20SM%20Technologies%2C%20I%20need%20technical%20or%20installation%20assistance%20with%20Motion%20Forge%20Studio%20for%20Windows.'
    }),

    contacts: Object.freeze({
      founderName: 'Hasnain Raza Memon',
      founderPhone: '+91 99258 11505',
      founderTelHref: 'tel:+919925811505',
      founderEmail: 'hasnainrazamemon9@gmail.com',
      pmName: 'Harun Pathan',
      pmPhone: '+91 98240 69400',
      pmTelHref: 'tel:+919824069400',
      pmWhatsappUrl:
        'https://wa.me/919824069400?text=Hello%20Harun%20Pathan%2C%20I%20would%20like%20to%20discuss%20Motion%20Forge%20Studio%20commercial%20or%20reseller%20enquiries.',
      officeAddress: 'Murlidhar Complex, G-2, Mahendra Shah, Bhalej Road, Anand, Gujarat, India',
      officeMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Murlidhar+Complex+G-2+Mahendra+Shah+Bhalej+Road+Anand+Gujarat+India',
      formSubmitAjaxUrl: 'https://formsubmit.co/ajax/smtechie7@gmail.com'
    })
  });

  window.MF_STUDIO_CONFIG = MF_STUDIO_CONFIG;
})();
