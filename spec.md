# Specification

## Summary
**Goal:** Upgrade the Local Shop Finder app to a Progressive Web App (PWA) so users can install it from their mobile browser and use it offline.

**Planned changes:**
- Add a `manifest.json` file with app name, short name, standalone display mode, theme/background colors, and icon references for 192x192 and 512x512 PNG icons
- Add a service worker (`sw.js`) that caches the app shell for offline use and is registered from the app entry point
- Update `index.html` with a `<link rel="manifest">` tag and PWA-related meta tags (theme-color, apple-mobile-web-app-capable, apple-mobile-web-app-status-bar-style, apple-mobile-web-app-title)
- Add 192x192 and 512x512 PNG icon assets referenced in the manifest

**User-visible outcome:** Users can install Local Shop Finder from their mobile browser as a home screen app, and the app loads offline after the first visit.
