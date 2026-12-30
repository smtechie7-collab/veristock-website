# Phase 01A — Report 04: Security & Configuration Audit

**Website Root:** `C:\Users\sm\Desktop\veristock-website`  
**Audit Date:** 2026-12-30

## 1. Environment Variables & Secrets Scan
- **`.env*` files found:** **0**
- **API keys, private keys, Firebase admin credentials, payment secrets found:** **0**
- **Public identifiers present:** Support email (`smtechie7@gmail.com`), WhatsApp business number (`+91-99258-11505`), CA Portal URL (`https://veristock-ad58d.web.app`), Play Store ID (`com.veristock.pro`).

## 2. Findings Table

| Finding ID | Severity | File Path | Evidence | Impact | Recommended Solution | Dependencies | Verification Method |
|---|---|---|---|---|---|---|---|
| `SEC-01` | P1 | `veristock-website` root | No `_headers` file (Cloudflare Pages) and no `Content-Security-Policy` `<meta>` tags on HTML pages | Missing clickjacking protection (`X-Frame-Options` / `frame-ancestors`), MIME sniffing (`X-Content-Type-Options: nosniff`), and referrer controls | Add Cloudflare `_headers` proposal + CSP `<meta>` on new `/products/motion-forge/` page (allowing only self, Google Fonts, `formsubmit.co` if used) | Hosting confirmation | Inspect headers / CSP meta |
| `SEC-02` | P1 | `assets/js/main.js:284-291`, `339-344` | `fetch()` failure branches display success-like alerts (`"Request noted!"` / `"Account deletion request recorded."`) | Users may assume an account deletion or support inquiry was delivered when it silently failed | Return explicit error message + retry + `mailto:` / WhatsApp link on non-2xx or catch | Founder approval | Simulate offline submit |
| `SEC-03` | P2 | `index.html:2942`, `account-deletion/index.html:142` | `<input type="hidden" name="_captcha" value="false">` relies solely on hidden `_honey` field | Automated bots can spam FormSubmit inbox | Enable FormSubmit captcha or migrate Early Access to rate-limited backend Cloud Function in Phase 01B/02 | Backend choice (Option A vs B) | Manual submission test |
| `SEC-04` | P2 | `assets/js/main.js:434, 470-525` | Uses `.innerHTML` with template literals populated from static `verticals-data.js` | Safe today (static developer data), but dangerous if reused for user-submitted or API data | Keep `assets/js/motion-forge.js` strictly using `textContent` / DOM creation APIs — **zero** `innerHTML` with dynamic input | None | Static code review |
| `SEC-05` | P2 | `pages/ca-portal/index.html:8-10` | Client-side meta-refresh + `window.location.replace("https://veristock-ad58d.web.app")` | Acceptable for redirect stub; ensure no sensitive query tokens ever get forwarded blindly | Leave untouched unless CA Portal domain moves | None | Verify redirect target |
| `SEC-06` | P3 | `index.html` & `pages/*` | Google Fonts & Play Store badge loaded externally without SRI | Minor third-party availability dependency | Add `preconnect` + `crossorigin` and `referrerpolicy="no-referrer"` where appropriate; avoid third-party JS CDNs | None | Network & console check |

## 3. Compliance Preservation Requirement
Per `veristock-website/AGENTS.md` Section 3 & 5, the following URLs MUST remain intact and functional:
- `/privacy.html`
- `/terms.html`
- `/account-deletion/`
- `/pages/wakt-privacy/`
