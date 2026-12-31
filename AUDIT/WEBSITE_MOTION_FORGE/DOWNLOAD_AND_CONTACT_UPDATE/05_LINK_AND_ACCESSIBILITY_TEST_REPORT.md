# 05 — Link & Accessibility Test Report

All interactive links and attributes verified directly in headless Google Chrome (`qa_results.json`):

| Control ID | Exact `href` | `target` / `rel` | Status |
| --- | --- | --- | :---: |
| `#mf-download-win-btn` | `https://drive.google.com/uc?export=download&id=1d2a7XWNjSws7iQG6a5NCdu27e0uqP9Oa` | `_blank` / `noopener noreferrer` | **PASS** |
| `#mf-download-sales-btn` | `#team` | same-page anchor | **PASS** |
| `#mf-download-drive-view` | `https://drive.google.com/file/d/1d2a7XWNjSws7iQG6a5NCdu27e0uqP9Oa/view?usp=sharing` | `_blank` / `noopener noreferrer` | **PASS** |
| `#btn-call-founder` | `tel:+919925811505` | — | **PASS** |
| `#btn-wa-founder` | `https://wa.me/919925811505` | `_blank` / `noopener noreferrer` | **PASS** |
| `#btn-email-founder` | `mailto:hasnainrazamemon9@gmail.com` | — | **PASS** |
| `#btn-call-pm` | `tel:+919824069400` | — | **PASS** |
| `#btn-wa-pm` | `https://wa.me/919824069400` | `_blank` / `noopener noreferrer` | **PASS** |
| `#btn-office-maps` | `https://www.google.com/maps/search/?api=1&query=Murlidhar+Complex+G-2+Mahendra+Shah+Bhalej+Road+Anand+Gujarat+India` | `_blank` / `noopener noreferrer` | **PASS** |
| Homepage `.map-placeholder a` | same Google Maps search URL | `_blank` / `noopener noreferrer` | **PASS** |

## Hygiene Checks
- `blankWithoutNoop`: `[]` (every `target="_blank"` link includes `rel="noopener noreferrer"`).
- `pmHasEmail`: `false` (no email invented for Harun Pathan).
- JSON-LD `Organization`: `hasnainrazamemon9@gmail.com`, `+91-99258-11505`, `Anand, Gujarat, IN`.
- CSP violations: `0` • Console errors: `0` • Uncaught exceptions: `0` • Zero inline JS/styles • Zero new dependencies.
