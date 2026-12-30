# Phase 01A — Report 03: Backend, Database & Integration Audit

**Website Root:** `C:\Users\sm\Desktop\veristock-website`  
**Audit Date:** 2026-12-30

## 1. Confirmed Backend & Database Status
- **Server / API Backend:** **NONE** in `veristock-website`.
- **Database / Schemas:** **NONE** in `veristock-website`.
- **Authentication:** **NONE** in `veristock-website`.
- **Payment Gateways (Razorpay / PayU / Stripe):** **NONE** integrated in `veristock-website` (0 references found).

## 2. Existing External Integrations Verified
| Integration | Verified Endpoint / Identifier | Usage in Site | Status |
|---|---|---|---|
| **WhatsApp Support** | `https://wa.me/919925811505?text=...` (`+91-99258-11505`) | Floating button, footer, pricing, contact, vertical pages | **VERIFIED LIVE CONFIG** |
| **Support Email** | `smtechie7@gmail.com` | `mailto:` links, Schema.org, FormSubmit target | **VERIFIED LIVE CONFIG** |
| **FormSubmit** | `https://formsubmit.co/ajax/smtechie7@gmail.com` | Contact inquiry (`index.html`) & account deletion (`account-deletion/index.html`) | **EXISTS** (third-party relay; no database persistence) |
| **CA Web Portal** | `https://veristock-ad58d.web.app` | External redirect (`pages/ca-portal/index.html`) & navbar link | **EXTERNAL** |
| **Google Play** | `com.veristock.pro` | Android app store badge/CTA | **EXTERNAL** |
| **AdSense / App Ads** | `app-ads.txt` (59 bytes) | Google Play AdMob verification | **EXISTS** |

## 3. Existing Motion Forge Licensing Backend (Read-Only Reference — DO NOT REBUILD)
Confirmed from `c:\Users\sm\Desktop\MotionForge`:
- **Firebase Project:** `motionforge-studio-prod` (`744763237953`), region `asia-south1`.
- **Auth:** Email/Password + Google Sign-In (`motionforge-studio-prod` OAuth Client `744763237953-plct2...`, loopback `48921..48923` live-verified).
- **Entitle / Trial:** 30-minute (`1800s`) `trial_pro` (email verification required, non-resetting), 1-day (`86400s`) offline lease, 1 active device seat, 0-second deactivation cooldown, 24h refresh interval.
- **Cryptography:** Server-side Ed25519 (`mf-prod-k1`, Secret Manager `v3 ENABLED`), desktop verify-only (`MFLIC1` + `MFREV1`), Windows DPAPI persistence.

## 4. Future Payment & License Activation Design (NOT Implemented in Phase 01)
When authorized in **Wave 2D**, integrate **Razorpay** (UPI / QR / Cards / Payment Links):
```text
Motion Forge Website / Desktop
  -> Backend Cloud Function: POST /v1/orders/create (authenticated UID, plan ID)
  -> Razorpay Order created server-side (amount/currency from server catalog, never client)
  -> Customer pays via Razorpay Checkout / UPI / QR
  -> Razorpay Webhook (HMAC-SHA256 signature verified with webhook secret in Secret Manager)
  -> Idempotent Firestore transaction (payment_events/{eventId} dedup + orders/{orderId} = paid)
  -> Server mints/updates authoritative licenses/{licenseId}
  -> Desktop app refreshes -> receives Ed25519-signed MFLIC1 + MFREV1
```
**Strict Prohibition:** Never activate a license from a screenshot, browser success redirect, client response, or customer-submitted UTR/transaction ID.

## 5. Future Admin Dashboard Architecture (NOT Implemented in Phase 01)
Recommended role-gated admin SPA (`admin` custom claim + MFA, reading via Cloud Functions Admin SDK, **never** public Firestore reads):
- Modules: Leads, Early Access Requests, Customers, Orders, Payments, Licenses (grant/revoke/test_grant), Support Requests, Product Announcements, Download Versions, Analytics.

## 6. Findings Table

| Finding ID | Severity | File Path | Evidence | Impact | Recommended Solution | Dependencies | Verification Method |
|---|---|---|---|---|---|---|---|
| `INT-01` | P1 | `veristock-website` (site-wide) | No backend database for Early Access leads; only FormSubmit email relay exists | Leads cannot be queried, deduplicated, exported, or linked to future checkout without email scraping | Phase 01B: choose Option A (FormSubmit w/ honest error handling + consent) or Option B (Cloud Function + Firestore `early_access_leads` with rate limiting & CORS allowlist) | Founder decision | Submit test lead & verify receipt |
| `INT-02` | P2 | `veristock-website` (site-wide) | No Razorpay/PayU integration exists yet | Cannot accept verified online payments today | Keep Phase 01 Early Access + WhatsApp only; implement Razorpay webhook architecture in Wave 2D | Merchant KYC + Wave 2D auth | Architecture review only in Phase 01 |
| `INT-03` | P2 | `index.html:3005`, `pages/other-products/index.html` | Official WhatsApp (`+91 99258 11505`) and email (`smtechie7@gmail.com`) exist, but no official Instagram or YouTube URLs are configured in the repo | Cannot link real Instagram/YouTube profiles yet | Do **not** invent social URLs; confirm real handles with Founder before adding social icons | Founder input | Check zero placeholder links |
| `INT-04` | P3 | `index.html:34` | References `twitter:site` `@veristockpro` | Verify whether `@veristockpro` is actually owned by SM Technologies before reusing on Motion Forge page | Confirm handle or omit `twitter:site` on Motion Forge page until verified | Founder confirmation | Meta tag inspection |
