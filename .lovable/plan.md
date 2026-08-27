# SIP VID BITE — Premium Restaurant Website

A single-page premium-modern marketing website for **SIP VID BITE**, a casual affordable
restaurant in Gurdaspur offering dine-in, drive-through, and delivery (pizza, burgers,
wraps, fries, pasta). Conversion is driven by **WhatsApp ordering** (primary) with
Call / Directions / View Menu as secondary CTAs.

## Brand & design direction

- **Style:** Premium modern — refined, airy, high-end restaurant feel.
- **Palette (semantic tokens in `src/styles.css`, oklch):**
  - Background: warm paper/cream `oklch(0.98 0.008 80)`
  - Foreground (ink): espresso charcoal `oklch(0.22 0.02 60)`
  - Primary accent: deep saffron/ember `oklch(0.66 0.16 55)` (warm, food-forward, Indian-appropriate)
  - Secondary muted: warm stone
  - A single deep-green tertiary for the "quality/ambience" accent
- **Typography:** A refined serif display for headings (e.g. `Instrument Serif` / `Fraunces`) + a clean sans body (`Inter`/`Figtree`), loaded via `<link>` in `src/routes/__root.tsx`.
- **Motion (Motion for React):** restrained — subtle hero fade/zoom, menu-card hover lift + image zoom, sticky CTA bar slide-in. No fade-on-everything.
- No backend needed (no auth/db). WhatsApp + `tel:` + Google Maps links only.

## Inputs I need from you before/during build

1. **Full menu** (you said you'll paste it) — item names + prices, ideally grouped by category.
2. **WhatsApp / phone number** (with country code, e.g. +91…) for the WhatsApp deep link + tap-to-call.
3. **Full address** in Gurdaspur (for the map + Get Directions).
4. **Logo** — upload if you have one; otherwise I'll design a wordmark "SIP VID BITE" lockup.
5. **Photos** — use your own, or I generate premium food/ambience images for featured items, hero, and gallery.

If any aren't ready, I'll build with clearly-marked placeholders (a single config object at the top of the route) so swapping them in is a one-line change.

## Page structure (single-page, `/`)

Sticky top nav: wordmark logo · anchor links (Menu, About, Gallery, Reviews, Visit) · "Order on WhatsApp" button.

1. **Hero** — brand name, tagline, rating chip (4.7★ · 47 reviews), price range (₹400–600/person), service-mode badges (Dine-in · Drive-through · Delivery). Primary CTA "Order on WhatsApp" + secondary Call / Get Directions / View Menu. Large hero food image.
2. **Why SIP VID BITE** — 3 USP cards: Food Quality, Ambience, Three ways to enjoy (dine-in/drive-through/delivery).
3. **Menu** — category filter (Pizza · Burgers · Wraps · Fries · Pasta · Beverages). Item cards: name, price, short descriptor, photo for featured items. Hover: card lift + image zoom. Known featured items to highlight: **Very Cheesy** (pizza), **Salted Fries**, **Cheese & Saucy Wraps**, **Makhni Pasta**. Full menu populated from your paste.
4. **About / Story** — short brand story + ambience tone, with a supporting image.
5. **Gallery** — masonry grid of food + restaurant ambience shots.
6. **Reviews** — 4.7/5 headline, 47 reviews, 3 testimonial cards.
7. **Visit Us** — Google Maps embed + address, hours, Call + WhatsApp + Get Directions buttons.
8. **Footer** — name, address, contact, quick anchors, social (optional).
9. **Sticky mobile order bar** (bottom, mobile only): WhatsApp + Call buttons.

## Tech

- TanStack Start route at `src/routes/index.tsx` (rewrites the placeholder).
- Tailwind v4 tokens in `src/styles.css`; fonts via `<link>` in `__root.tsx` head.
- Motion for React for the restrained animations.
- Generated images for hero + featured menu items + gallery (saved under `src/assets/`).
- SEO: unique `<head>` on the index route (title, description, og:title/description, og:type, twitter:card) — not the default "Lovable App".
- One config object at the top of `index.tsx` holding phone, WhatsApp number, address, map link, menu data — so real values drop in trivially.

## Build order

1. Tokens + fonts + `__root.tsx` head/SEO.
2. Config object (contact + menu data) with known featured items.
3. Sections 1–9 as components within the index route.
4. Generate hero/featured/gallery images; wire them in.
5. Verify build + preview (Playwright screenshot of desktop + mobile).

## Out of scope

No online ordering system, no Zomato/Swiggy integration, no auth, no database. Pure marketing + WhatsApp/Call conversion.
