# Recommerce — Premium Device Recommerce Platform

A production-ready Next.js 16 frontend for an India-first device recommerce
business: instant valuations for phones, laptops, tablets and watches, free
doorstep pickup, and on-the-spot UPI payment. Visual design is a 1:1 port of
the "Recommerce Elite" Stitch export (Material Design 3 tokens, Montserrat +
Merriweather type system, deep-crimson brand color).

## Stack

| Concern    | Package                    |
| ---------- | --------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack) |
| UI         | React 19, TypeScript 5 (strict) |
| Styling    | Tailwind CSS v4 (`@theme` token mapping) |
| Fonts      | `next/font/google` — Montserrat, Merriweather |
| Icons      | Material Symbols Outlined |
| Data       | Mock service layer (`src/lib/services`) — swap for a real DB without touching pages/components |

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Scripts

```bash
npm run dev      # start dev server (Turbopack)
npm run build    # production build
npm run start    # run the production build
npm run lint     # ESLint
```

## Project structure

```
src/
  app/                 # App Router routes (see below)
  components/
    layout/             Header, Footer, MobileNavigation, Container
    ui/                  Button, Badge, Input, Rating, Breadcrumbs, Icon
    home/                Hero, Categories, TrendingModels, Brands, HowItWorks, CTA, FAQ
    ecommerce/           QuoteCalculator
  config/               theme.ts, site.ts, navigation.ts — single source of truth for tokens/nav/metadata
  lib/
    data/                Mock devices/categories/brands
    services/            device.service.ts — swap internals for a real DB/API
    utils/               format.ts (currency/date), seo.ts (metadata + JSON-LD builders)
  types/                Shared TypeScript interfaces
public/images/          Local SVG device illustrations + logo (no external hotlinks)
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage (Hero, Categories, Trending, Brands, How It Works, CTA, FAQ) |
| `/sell` | All sell categories |
| `/sell/[category]` | Devices within a category |
| `/sell/[category]/[slug]` | Device detail + interactive quote calculator |
| `/buy` | Certified refurbished listing |
| `/brands/[brand]` | Devices filtered by brand |
| `/about`, `/contact`, `/faq`, `/privacy-policy`, `/terms-of-service` | Content pages |
| `/search?q=` | Search results (noindex) |
| `/account` | Auth-ready stub (noindex) |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Auto-generated |

## SEO implementation

This build focuses heavily on **technical, on-page SEO** — the part that's
actually controllable in code. Ranking #1 also depends on backlinks, content
depth/freshness, and competition, which live outside the codebase; nothing
here can guarantee a ranking position, but nothing here should hold you back
either.

- **Metadata**: per-page `generateMetadata`/`metadata` exports with unique
  titles, descriptions, canonical URLs, Open Graph + Twitter cards
  (`src/lib/utils/seo.ts` → `buildMetadata`)
- **Structured data (JSON-LD)**: `Organization` + `WebSite` (root layout),
  `Product` (device pages), `FAQPage` (FAQ sections), `BreadcrumbList`
  (every page via `<Breadcrumbs>`)
- **Sitemap & robots**: `src/app/sitemap.ts` enumerates every static,
  category, device, and brand route; `src/app/robots.ts` disallows
  account/cart/api paths
- **Semantic HTML**: one `<h1>` per page, `<nav>`/`<address>`/`<details>`
  where appropriate, descriptive `alt` text on every image, skip-to-content
  link, visible focus states
- **Performance**: static generation via `generateStaticParams` + `force-static`
  on the homepage, `next/font` (self-hosted, no render-blocking Google Fonts
  request), local SVG illustrations instead of hotlinked images, long-cache
  headers on static assets — all feed into Core Web Vitals, a confirmed
  Google ranking signal
- **Indexing hygiene**: `noindex` on `/search` and `/account` so thin/duplicate
  pages don't dilute crawl budget or compete with canonical pages

### Before you go live
1. Set `NEXT_PUBLIC_SITE_URL` / `siteConfig.url` to your real domain.
2. Replace the placeholder `verification.google` token in `src/app/layout.tsx`
   with your real Google Search Console verification code, then submit
   `/sitemap.xml` there.
3. Add a real 1200×630 Open Graph image at `public/images/og-cover.jpg`
   (referenced in `src/config/site.ts`).
4. Write real, unique long-form content for `/about`, category pages, and
   consider adding an `/articles` blog — content depth is one of the biggest
   non-code ranking levers.
5. Get high-quality backlinks (press, comparison sites, local business
   directories) — this matters more than any on-page tweak.

## Swapping in a real backend

Every data access goes through `src/lib/services/device.service.ts` and the
files in `src/lib/data/`. Replace the array-based logic in these two places
with Prisma/REST calls and every page continues to work unchanged.

## Design tokens

All colors, spacing, radii, and typography are defined once in
`src/app/globals.css` (`:root` + Tailwind v4 `@theme inline` block) and in
`src/config/theme.ts` for use in TS. Change a token in one place and it
propagates everywhere.
