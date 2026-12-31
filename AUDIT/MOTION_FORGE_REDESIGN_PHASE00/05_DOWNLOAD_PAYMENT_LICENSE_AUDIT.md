# 05 — DOWNLOAD, PAYMENT GATEWAY & LICENSE INTEGRATION AUDIT (GATE 00-D DEEP-DIVE)

- **Repository:** `C:\Users\sm\Desktop\veristock-website` (100% Static Cloudflare Pages)
- **Existing Licensing Infrastructure:** Firebase Project `motionforge-studio-prod` (`asia-south1`, Ed25519 key `mf-prod-k1` in Google Secret Manager)
- **Strict Security Mandate:** Zero payment secrets in static HTML/JS; zero client-side payment verification; zero simulated payments or fake license minting.

---

## 1. Direct Windows Installer Download Forensic Audit

### 1.1 Observed Production Behavior (Live HTTP Trace — `2026-12-31`)
In `products/motion-forge/index.html:1277-1280` (updated in commit `f94eba48`), two Google Drive URLs are published:
1. **Primary Button (`#mf-download-win-btn`):**
   - URL: `https://drive.google.com/uc?export=download&id=1GzDwMLGQ7_o36Q-teBlHPPUZ8daRQ_3h`
   - HTTP Response: `303 See Other` → `https://drive.usercontent.google.com/download?id=1GzDwMLGQ7_o36Q-teBlHPPUZ8daRQ_3h&export=download`
   - Target Response: `200 OK` (`Content-Type: text/html; charset=utf-8`, `2,485 bytes`)
   - Rendered Page: `<title>Google Drive - Virus scan warning</title>` displaying **`MotionForge Studio_0.1.0_x64-setup.exe (43M)`** with a `"Download anyway"` form button.
2. **Fallback Link (`#mf-download-drive-view`):**
   - URL: `https://drive.google.com/file/d/1GzDwMLGQ7_o36Q-teBlHPPUZ8daRQ_3h/view?usp=drive_link`
   - HTTP Response: `200 OK` (`<title>MotionForge Studio_0.1.0_x64-setup.exe - Google Drive</title>`), publicly accessible without Google sign-in.

### 1.2 Four Specific Download Deficiencies Identified
1. **Displayed Filename Drift (`index.html:1272`):** Page badge displays `MotionForge_Setup.exe`, whereas the actual served file is **`MotionForge Studio_0.1.0_x64-setup.exe` (`43M`)** (and contains a space in `MotionForge Studio`).
2. **Missing Published SHA-256 Checksum:** `index.html:1320` and `L1456` instruct testers to run `Get-FileHash` against an official SHA-256 checksum, **but no SHA-256 string is published anywhere on the page**, leaving public downloaders unable to verify file authenticity.
3. **Google Drive Distribution Limitations:**
   - Mandatory 2-click `"Google Drive can't scan this file for viruses"` interstitial degrades conversion trust.
   - Google Drive enforces undocumented 24-hour per-file download bandwidth quotas on viral public links (which would throttle or 403-block downloads during a 50,000-user launch campaign).
   - Cannot attach `Content-Disposition` version headers or custom domain branding (`downloads.veristockpro.com`).
4. **Unsigned Binary SmartScreen Friction:** Because `v0.1.0` lacks an Authenticode certificate, Windows Edge/Chrome and Windows 10/11 Defender SmartScreen flag the executable as an unrecognized publisher (`More info -> Run anyway`).

### 1.3 Recommended First-Party Download Architecture
- **Hosting:** Upload versioned binaries (`MotionForge-Studio-0.1.0-x64-setup.exe`, hyphenated with zero spaces) to **Cloudflare R2** mapped to custom subdomain `https://downloads.veristockpro.com/motion-forge/v0.1.0/MotionForge-Studio-0.1.0-x64-setup.exe` (zero egress fees on Cloudflare R2, direct 1-click HTTPS stream, zero Google Drive virus-scan page, unlimited concurrency).
- **Integrity Manifest:** Publish the exact `SHA-256` hash, byte size, build date, and signing status directly inside the Page 03 Download Card alongside a 1-click `"Copy PowerShell Verify Command"` button:
  `Get-FileHash "$HOME\Downloads\MotionForge-Studio-0.1.0-x64-setup.exe" -Algorithm SHA256`
- **Commercial Release Gate:** Obtain an **OV or EV Windows Authenticode Code-Signing Certificate** (e.g., Azure Trusted Signing, DigiCert, or Sectigo hardware HSM token) for SM Technologies prior to removing the `Unsigned Preview` disclosure.

---

## 2. Razorpay vs PayU Integration Feasibility Assessment

### 2.1 Can Razorpay or PayU Be Integrated Into the Existing Pure-Static Website Alone?
**NO — NOT FOR AUTOMATED LICENSE ISSUANCE OR TRUSTED PAYMENT VERIFICATION.**

Why pure client-side integration is **architecturally impossible to do securely**:
1. **Secret Key Exposure:** Both Razorpay (`key_secret` + `webhook_secret`) and PayU (`Merchant Salt` used to compute SHA-512 request/response hashes) **must never exist in client-side HTML or JavaScript**. Anyone opening DevTools could forge a ₹1 order or spoof a paid callback.
2. **Untrusted Browser Callbacks:** A browser `handler(response)` callback in Razorpay Checkout or a browser `surl` redirect from PayU can be forged or dropped if the customer closes their browser tab immediately after UPI approval on their phone.
3. **Ed25519 Private Key Isolation:** Motion Forge licenses are signed using the server-side Ed25519 private key `mf-prod-k1` stored in Google Secret Manager inside `motionforge-studio-prod`. Static Cloudflare Pages has zero access (and must never have access) to `mf-prod-k1`.

### 2.2 How Razorpay or PayU CAN Be Integrated Cleanly Without Converting the Static Website
The static `veristock-website` repository **can remain 100% static Vanilla HTML/CSS/ES6** on Cloudflare Pages while delegating **only** the authenticated order creation and webhook verification to an existing serverless backend!

#### Architecture Comparison: Razorpay vs PayU for Motion Forge

| Dimension | **Razorpay (Recommended Primary)** | **PayU India (Viable Alternative)** |
| --- | --- | --- |
| **Indian Creator UX** | Native modal or hosted checkout supporting **UPI QR, UPI Intent (GPay/PhonePe/Paytm), Cards, NetBanking** without leaving page context. | Hosted redirect (`secure.payu.in/_payment`) or Bolt modal; requires server-generated SHA-512 form payload for every transaction. |
| **Order Price Integrity** | Server calls `POST https://api.razorpay.com/v1/orders` with authoritative server-side INR amount (`100000` paise = `₹1,000`) + `notes.uid` / `notes.email`. Client receives only public `key_id` + `order_id`. | Server computes `sha512(key|txnid|amount|productinfo|firstname|email|udf1..udf5||||||SALT)` where `udf1 = uid`. Tampering any field invalidates hash. |
| **Server-Side Verification** | Razorpay posts `order.paid` / `payment.captured` webhook to backend endpoint; backend verifies `X-Razorpay-Signature` via **HMAC-SHA256** using `RAZORPAY_WEBHOOK_SECRET` in Secret Manager. | PayU posts server-to-server webhook + reverse SHA-512 hash (`SALT|status||||||udf5..udf1|email|firstname|productinfo|amount|txnid|key`) + server Verify API (`verify_payment`) double-check. |
| **CSP Impact on `/products/*`** | Modal (`checkout.js`) requires updating CSP: `script-src https://checkout.razorpay.com`, `frame-src https://api.razorpay.com https://checkout.razorpay.com`, `connect-src https://api.razorpay.com https://lumberjack.razorpay.com`, plus checking inline style injection! *(Hosted Razorpay Payment Page redirect avoids adding `'unsafe-inline'` to `style-src`!)* | **PayU Hosted Checkout Redirect** (`form-action https://secure.payu.in` or backend `303` redirect) requires **zero third-party JS SDKs and zero `'unsafe-inline'` CSP weakening** on `veristockpro.com`! |

### 2.3 Recommended End-to-End Secure Purchase & Instant Activation Pipeline

Because `motionforge-studio-prod` (`asia-south1`) **already** runs Firebase Auth, Firestore (`users`, `licenses`, `license_devices`, `revocations`, `audit_logs`), and holds `mf-prod-k1` in Google Secret Manager, **zero second database should be invented**. Simply add two HTTPS Cloud Functions (2nd Gen, `asia-south1`) in `motionforge-studio-prod`:

```text
[Customer on veristockpro.com/products/motion-forge/pricing/]
   │
   ├─ 1. Enters Motion Forge account email (or signs in) & clicks "Buy Motion Forge Pro"
   │     Frontend sends: POST https://<asia-south1-api>/v1/checkout/create-order
   │     Payload: { email, plan_id: "mf_pro_earlybird_inr" } (Amount is NEVER accepted from client!)
   ▼
[Cloud Function: createCheckoutOrder (asia-south1)]
   │  - Enforces CORS allowlist (https://veristockpro.com, https://www.veristockpro.com) + IP rate limit
   │  - Looks up authoritative price from server catalog (e.g. ₹1,000)
   │  - Creates pending Firestore record: orders/{orderId} (status: "created", email_lower, plan_id)
   │  - Calls Razorpay Orders API (or generates PayU signed checkout session) using Secret Manager keys
   │  - Returns Hosted Checkout URL (or { key_id, razorpay_order_id })
   ▼
[Customer Completes UPI / Card Payment on Razorpay / PayU]
   │  - Browser redirect shows ONLY "Payment Processing — Verifying with Bank..." (NEVER grants license)
   ▼
[Cloud Function: paymentWebhook (asia-south1)]
   │  - Verifies raw-body HMAC-SHA256 (Razorpay) or Reverse SHA-512 + Verify API (PayU)
   │  - Runs idempotent Firestore transaction:
   │      1. Deduplicates payment_events/{gatewayEventId}
   │      2. Marks orders/{orderId}.status = "paid" + records GST/invoice metadata
   │      3. Creates/extends authoritative licenses/{licenseId} bound to user UID / verified email_lower
   │      4. Appends audit_logs/{logId}
   │      5. Sends transactional receipt + activation instructions email
   ▼
[Motion Forge Windows Desktop App]
   └─ Customer signs in with that same verified Email / Google account
      -> Desktop licensing API sees active licenses/{licenseId}
      -> Issues Ed25519-signed MFLIC1 token (mf-prod-k1) + MFREV1 snapshot
      -> Stores encrypted under %LOCALAPPDATA%\MotionForge\license\license_state.bin (Windows DPAPI)
      -> Unlocks 4K (2160p) Watermark-Free Export & Full MCP AI Propose/Approve/Execute immediately!
```

### 2.4 Critical Edge Case Handled by This Design: "Paid Before Creating Desktop Account"
- If a buyer purchases on the website using `creator@studio.com` *before* installing Motion Forge on Windows, `orders/{orderId}` and a `pending_entitlements/{email_sha256}` (or `licenses/{licenseId}` keyed to `claimed_by_uid: null, owner_email_verified: "creator@studio.com"`) sits safely in Firestore.
- The moment the buyer installs Motion Forge on Windows, creates/signs into `creator@studio.com`, **and verifies ownership of that email** (`email_verified == true` in Firebase Auth ID token), the existing desktop entitlement endpoint atomically binds `claimed_by_uid = auth.uid` and mints their `MFLIC1` Ed25519 license! *(Never bind by unverified email string alone, preventing pre-registration hijacking.)*

---

## 3. Mandatory Pre-Gateway Compliance Checklist (Razorpay & PayU India KYC)

Before either Razorpay or PayU will activate live production keys on `veristockpro.com/products/motion-forge/`, their automated and manual compliance reviewers verify the following 6 items on the public website:

| Gateway KYC Requirement | Current Status on `/products/motion-forge/` | Action Needed |
| --- | :---: | --- |
| 1. Legal Entity Name & Physical Address | **PASS** (`SM Technologies`, Bhalej Road, Anand, Gujarat — `index.html:1599-1607`) | Keep visible on Page 03 & Footer. |
| 2. Working Support Email & Phone | **PASS (Minor Email Drift)** (`+91 99258 11505`, `hasnainrazamemon9@gmail.com` vs `smtechie7@gmail.com`) | Standardize official support email across all pages. |
| 3. Clear Product Description & Delivery Mode | **PASS** (Windows 64-bit desktop digital software download + cloud license) | Keep explicit digital delivery timeline on Page 03. |
| 4. Fixed, Unambiguous INR Price | **FAIL (BLOCKER)** (`₹1,000` in topbar vs `TBA` in pricing card/table) | Must publish one consistent INR price (and state GST inclusive/exclusive + validity period: one-time/annual/lifetime). |
| 5. Privacy Policy & Terms of Service URLs | **PASS** (`privacy.html` & `terms.html` live) | Remove `"draft / manual WhatsApp only"` wording once online checkout launches. |
| 6. **Refund, Cancellation & Return Policy** | **FAIL (BLOCKER)** (Omitted; `terms.html:83` says Refund Policy pending legal review) | Must publish an explicit Refund & Cancellation Policy page or dedicated section in `terms.html` (e.g., eligibility rules given Free tier + 30-min 4K trial exist before purchase, duplicate-charge refund window of 5–7 business days, and automatic `MFREV1` license revocation upon refund). |
