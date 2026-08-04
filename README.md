# Blinkit Smart Discovery — Prototype

A standalone, single-flow prototype of a new Blinkit feature: **AI-powered category
discovery**. It demonstrates how a grocery app could surface a personalized category
on the homepage, explain *why* it was recommended, summarize products with AI, and
rank them for first-time buyers.

This is **not** a real integration with Blinkit's backend. There is no server, no
real auth, no real payments, and no live AI calls — all "AI" copy (summaries,
recommendation reasons) is static text seeded in [`src/data/mockData.js`](src/data/mockData.js).

## What this demonstrates

A single end-to-end flow:

1. **Homepage** — alongside two ordinary "reorder" carousels (each product now has
   a working Add-to-Cart control), a visually distinct **Smart Discovery** card
   recommends a new category ("Pet Care Essentials") based on the user's mock
   purchase history, with a one-line explanation.
2. **Category Discovery Hub** — explains in more detail *why* the category was
   recommended, then lists 5 products ranked for first-time buyers, each with a
   short AI summary and a quick Add-to-Cart control.
3. **Product Page** — full product detail plus a **"Buy with Confidence"** section:
   rating/bestseller/repurchase badges, a highlighted AI summary, a checklist of
   AI-derived tags, and an expandable "Why this product?" explanation. Adding to
   cart updates a live cart counter in the header with a toast confirmation.
4. **Cart view** — tapping the cart icon from any page opens a bottom-sheet cart
   showing every added item (image placeholder, name, price, quantity stepper),
   a running subtotal, and a "Continue Shopping" action. No real checkout.

An **"Where is AI used here?"** link in the footer opens a panel listing the four AI
capabilities the prototype simulates: Personalized Category Recommendation,
Explainability, AI Product Summary, and Product Ranking.

## Tech stack

- **React 18** + **Vite** — app shell and build tooling
- **React Router v6** — client-side routing across the 3 pages
- **Tailwind CSS** — styling, tuned to Blinkit's visual identity (yellow accent,
  white rounded cards, bold sans-serif type)
- **React Context** (`CartContext`) — global cart state (add/remove/adjust quantity,
  live count and subtotal, cart drawer visibility), no backend
- All data is local and static — see `src/data/mockData.js`

No backend, no database, no external API calls.

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to `http://localhost:5173`). The layout is
mobile-first (max width ~420px, centered like a phone) — resize your browser or use
device emulation to see it as intended.

## Building for production / deploying to Vercel

```bash
npm run build
```

This outputs a static site to `dist/`, ready for Vercel (or any static host). A
`vercel.json` is included with an SPA rewrite rule so client-side routes
(e.g. `/product/kong-classic-dog-toy`) resolve correctly on direct load/refresh. No
environment variables or server-side code are required — just import the repo into
Vercel and deploy.

## Project structure

```
src/
  data/mockData.js        Seed data: user, recommended category, products, AI copy
  context/CartContext.jsx Global cart state (items, count, subtotal, add/remove/
                           adjust quantity, cart drawer + toast visibility)
  components/             Header, ProductCard, MiniCard, CartDrawer, StarRating,
                           Toast, AI info modal, etc.
  pages/
    Homepage.jsx           /
    DiscoveryHub.jsx        /discover/pet-care-essentials
    ProductPage.jsx          /product/:id
  App.jsx                  Route definitions + globally-mounted CartDrawer/Toast
```
