# Craftric Interior Solutions — React + Framer Motion

This is the React rebuild of the Craftric website using **React**, **React Router**, and **Framer Motion** for Housemood-style scroll animations.

## Setup

```bash
cd app
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`. Deploy `dist/` to any static host (Vercel, Netlify, etc.); ensure the server is configured for SPA fallback (serve `index.html` for all routes).

## Logo

Place `logo.png` in `app/public/` so it is available at `/logo.png`. You can copy it from the parent folder:

```bash
cp ../logo.png public/logo.png
```

## Routes

- `/` — Home
- `/kitchen-accessories` — Kitchen Accessories
- `/kitchen-appliances` — Kitchen Appliances
- `/wardrobe-accessories` — Wardrobe Accessories
- `/kitchen-sink` — Kitchen Sink & Faucets
- `/home-office-furniture` — Home & Office Furniture
- `/locking-system` — Locking & Hardware
- `/fabrication` — Fabrication

Hash links (`/#contact`, `/#products`, `/#about`) scroll to the corresponding sections on the home page.
