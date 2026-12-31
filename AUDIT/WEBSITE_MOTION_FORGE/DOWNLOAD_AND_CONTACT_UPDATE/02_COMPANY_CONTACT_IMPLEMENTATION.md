# 02 — Company Contact Implementation

## 1. Official Identity Added
- **Company / Office:** `SM Technologies`
- **Founder & Developer:** `Hasnain Raza Memon` (`FOUNDER & DEVELOPER`)
- **Phone / WhatsApp:** `+91 99258 11505` (`tel:+919925811505` / `https://wa.me/919925811505`)
- **Primary Email:** `hasnainrazamemon9@gmail.com` (`mailto:hasnainrazamemon9@gmail.com`)
- **Office Address:** `Murlidhar Complex, G-2, Mahendra Shah, Bhalej Road, Anand, Gujarat, India.`
- **Google Maps Link (Search Query Only — No Invented Pin/Coordinates):** `https://www.google.com/maps/search/?api=1&query=Murlidhar+Complex+G-2+Mahendra+Shah+Bhalej+Road+Anand+Gujarat+India`

## 2. Locations Updated
- `products/motion-forge/index.html`:
  - JSON-LD `SoftwareApplication.author` (`email`, `telephone`, `PostalAddress`).
  - `#team` Founder profile card (`Call Founder`, `WhatsApp Founder`, `Email Founder`).
  - `#office` Office Location card (`Open in Google Maps →`).
  - FAQ #12 & Footer `Company` column updated to `hasnainrazamemon9@gmail.com`.
- `assets/js/motion-forge.js`: Error fallback `mailto:` updated to `hasnainrazamemon9@gmail.com`.
- `products/motion-forge/privacy.html` & `terms.html`: Contact emails updated to `hasnainrazamemon9@gmail.com`.
- `index.html`: `#contact` address updated with Google Maps search link; Footer `Company` email updated to `hasnainrazamemon9@gmail.com`.

## 3. Preserved Relay Note (Intentional Safeguard)
- The **FormSubmit AJAX endpoint** (`https://formsubmit.co/ajax/smtechie7@gmail.com`) and the ERP general support inbox disclosure on `index.html` were **intentionally preserved** because FormSubmit requires one-time domain/email activation on the destination address. Once `hasnainrazamemon9@gmail.com` is activated on FormSubmit, the relay URL can be switched safely without breaking lead delivery.
