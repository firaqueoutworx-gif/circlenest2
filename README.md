# CircleNest Public Website

A modern, frontend-only public website for **CircleNest** — a mobile-first community management and points-based participation platform.

> **Important:** This project is a 100% static React frontend. It contains no backend, no database, no server-side authentication, no payment gateway, and no external API integrations.

## Tech Stack

- **React 19** + **Vite 6** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Framer Motion** (respects `prefers-reduced-motion`)
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The production static bundle is output to `dist/`.

## Routes Included

- `/` — Home (Hero, Value Strip, Introduction, Feature Bento Grid, How It Works, Interactive App Showcase, Benefits, FAQ Preview, Final CTA)
- `/features` — Detailed features with alternating app mockup sections
- `/how-it-works` — Interactive Administrator and Member journey tabs
- `/about` — Mission, vision, and core values
- `/pricing` — Configurable plans (`Pricing coming soon`), comparison table, pricing FAQ
- `/faq` — Searchable and category-filterable accordion FAQ
- `/contact` — Client-side validated message preparation (mailto when configured, copy-to-clipboard fallback)
- `/download` — Configurable Google Play listing status and mobile highlights
- `/privacy-policy` — Draft Privacy Policy distinguishing website vs. separate mobile app
- `/terms` — Draft Terms and Conditions
- `*` — Custom 404 page

## Configuration Guide

All central brand settings live in `src/data/siteConfig.js`:

- **Google Play URL:** Set `googlePlayUrl` and change `appAvailable` to `true` once the official Play Store listing is live.
- **Support Email:** Set `supportEmail` to enable the prefilled `mailto:` button on the Contact page and legal pages.
- **Website URL (Canonical SEO):** Set `websiteUrl` (e.g., `https://your-domain.com`) and update `public/sitemap.xml` and `public/robots.txt`.
- **Social Links:** Populate `socialLinks` URLs to show them automatically in the footer. Empty values remain hidden.
- **Legal Entity Name & Date:** Update `legalEntityName` and `legalLastUpdated` after legal review.

## Replacing App Screenshots

1. Place your real CircleNest mobile screenshots inside `public/assets/screenshots/` using the filenames listed in `src/data/screenshots.js` (e.g., `home-dashboard.png`, `points-wallet.png`, `community-room.png`, `member-management.png`, `number-pulse.png`, `number-selection.png`).
2. Open `src/data/screenshots.js` and change `available: false` to `available: true` for each provided image.
3. If an image is unavailable or fails to load, the website automatically falls back to the built-in illustrative React mockup.

## Updating Logo & Colors

- **Logo SVGs:** Located in `public/assets/logos/`, `public/favicon.svg`, and `src/components/common/Logo.jsx`.
- **Design Tokens / Brand Colors:** Defined in `src/styles/design-tokens.css` and `src/styles/globals.css`.

## Updating Pricing

Edit `src/data/pricing.js` to update plan names, pricing labels, feature lists, comparison rows, and pricing FAQs.

## Static Hosting Deployment

This site supports SPA route fallback out of the box:

- **Vercel:** Configured via `vercel.json`.
- **Netlify / Cloudflare Pages:** Configured via `public/_redirects`.
- **Other Static Hosts:** Configure your server to serve `index.html` for unknown paths so routes like `/features` and `/faq` work directly on refresh.

> **SEO Note:** Because this is a client-rendered static SPA, consider enabling static pre-rendering if you require social crawlers or search engines that do not execute JavaScript to see per-route Open Graph previews.
