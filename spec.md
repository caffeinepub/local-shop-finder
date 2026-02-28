# Specification

## Summary
**Goal:** Build a Local Shop Finder app with a Motoko backend storing shop data and a React frontend featuring a Google Maps view, category filtering, and a shop listing panel.

**Planned changes:**
- Create a Motoko actor with a list of shop entries (id, name, category, address, latitude, longitude, phone, optional website), pre-populated with at least 3 entries per category (Grocery, Tuition Center, Book Store, Pharmacy), exposing query functions to get all shops or filter by category.
- Build a React frontend with a category filter bar (All, Grocery, Tuition Center, Book Store, Pharmacy) that filters both the map markers and shop list in real time, with the active category visually highlighted.
- Embed a Google Maps view (Maps Embed API / JavaScript API iframe) displaying color/icon-differentiated markers per category; clicking a marker highlights the corresponding shop card.
- Display a scrollable shop listing panel with cards showing shop name, category badge, address, and a Contact button (tel: link).
- Apply a clean, modern two-column layout (map left, list right) on desktop and stacked on mobile, with warm neutral backgrounds and distinct accent colors per category (green = Grocery, blue = Tuition Center, amber = Book Store, red = Pharmacy).
- Show the app logo in the header, loaded from `frontend/public/assets/generated/`.

**User-visible outcome:** Users can browse local shops across four categories on an interactive Google Map with a side panel of shop cards, filter by category, and tap a Contact button to call a shop directly.
