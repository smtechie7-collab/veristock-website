# 01 — Download Link Validation

**File ID:** `1d2a7XWNjSws7iQG6a5NCdu27e0uqP9Oa`  
**Original Share URL:** `https://drive.google.com/file/d/1d2a7XWNjSws7iQG6a5NCdu27e0uqP9Oa/view?usp=sharing`  
**Direct Download URL:** `https://drive.google.com/uc?export=download&id=1d2a7XWNjSws7iQG6a5NCdu27e0uqP9Oa`  
**Validation Mode:** Logged-out HTTP/header probes only — **binary NOT downloaded, NOT mirrored, NOT modified**.

## 1. Observed Live HTTP Results (No Cookies / Logged Out)

| Endpoint | HTTP Status | Observed Response | Public Access Verdict |
| --- | :---: | --- | --- |
| Drive View URL (`/file/d/.../view?usp=sharing`) | `200 OK` | `Content-Type: text/html; charset=utf-8` • `<title>MotionForge_Setup.exe - Google Drive</title>` • `<meta property="og:title" content="MotionForge_Setup.exe">` • **Zero `"You need access"` / `"Request access"` gate** | **PUBLIC (Viewable without sign-in)** |
| Direct Download (`/uc?export=download&id=...`) | `303 See Other` | Redirects to `https://drive.usercontent.google.com/download?id=1d2a7XWNjSws7iQG6a5NCdu27e0uqP9Oa&export=download` | **Resolves cleanly** |
| Redirect Target (`drive.usercontent.google.com`) | `200 OK` | `<title>Google Drive - Virus scan warning</title>` (standard Google Drive confirmation page for `.exe` files) | **PUBLIC — requires clicking "Download anyway" in browser** |

## 2. Implementation Notes
- Both the direct download CTA (`DOWNLOAD FOR WINDOWS`) and the fallback link (`Open on Google Drive →`) are rendered in `#download` (`products/motion-forge/index.html`), both with `target="_blank" rel="noopener noreferrer"`.
- **Honest Status Preserved:** No invented file size, checksum, release date, or signing claim. Clearly marked `Unsigned Preview` / `Internal Preview / Early Access`, with the exact Founder-requested publisher & security notice.
