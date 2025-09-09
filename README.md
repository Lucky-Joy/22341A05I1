
# URL Shortener — React (Material UI) — Client‑Side Only

A state‑of‑the‑art, single‑page React app that lets users create short URLs (with optional custom shortcodes and validity in minutes), handles client‑side redirection at `/:code`, and shows rich statistics for every short link — all **within the browser** (localStorage).

## Highlights
- React + React Router v6 + Material UI (MUI).
- Custom logging middleware (context) used throughout.
- Client‑side validation (URL, shortcode, validity).
- Unique shortcodes (auto‑generated or user‑provided).
- Default validity **30 minutes** when not provided.
- Redirection handled by the SPA at `http://localhost:3000/:code`.
- Stats: total clicks, time, referrer, IP, geolocation (via `ipapi.co`), browser, OS, device.
- Error handling for invalid/expired links.
- Runs strictly on `http://localhost:3000`.

> Note: IP/Geo are fetched from public endpoints only when a short link is visited. If offline, the app still works and records other metadata.

## Quick Start
```bash
# 1) Ensure Node 18+ is installed
# 2) Install deps
npm install
# 3) Run (port fixed to 3000 via .env)
npm start
```

Open `http://localhost:3000`

## Project Structure
```
src/
  components/
    ClickDetailsDialog.jsx
    TopBar.jsx
    UrlInputRow.jsx
    UrlList.jsx
  lib/
    analytics.js
    logger.js
    shortcode.js
    storage.js
    validators.js
  pages/
    ShortenerPage.jsx
    StatsPage.jsx
  routes/
    Redirector.jsx
  theme.js
  App.js
  index.js
```

## Testing Redirection
1. Create a short link on the Shortener page.
2. Click the short URL (e.g., `http://localhost:3000/abc123`).  
   The app records a click and redirects to the long URL.

## Notes
- This is a client‑only app. In a production system, analytics + redirection would be on the server.
- Logging middleware persists to `localStorage` and mirrors to console.
