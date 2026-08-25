# Recommerce — Production Ecommerce/Recommerce Website

## Background

Building a complete, production-ready frontend for an India-first device
**recommerce** business — sell your old phone/laptop/tablet/watch for
instant cash, plus a certified-refurbished buy side. Visual design is
sourced 1:1 from **Stitch Screen #7: "Recommerce Elite - Corporate Animated
Experience"** (the uploaded `code.html` + `DESIGN.md`).

---

## Design System Extracted from Stitch Screen #7

### Colors (Material Design 3 tokens)
- **Primary:** `#780026` (deep crimson — brand identity, CTAs)
- **Primary Container:** `#9f1239`
- **On Primary:** `#ffffff`
- **Secondary:** `#515f74` (blue-grey)
- **Tertiary:** `#004231` (dark green — labels, accents)
- **Surface:** `#f7f9fb` (near-white background)
- **Surface Container Lowest:** `#ffffff`
- **Surface Container:** `#eceef0`
- **Surface Container Low:** `#f2f4f6`
- **On Surface:** `#191c1e`
- **On Surface Variant:** `#594143`
- **Outline Variant:** `#e0bec1`
- **Background:** `#f7f9fb`

### Typography
- **Headlines/Labels:** Montserrat (600–700, tight letter-spacing)
- **Body:** Merriweather (400, relaxed line-height 1.8)
- **Display XL:** 64px/1.1/-0.03em, **Headline LG:** 40px, **Headline MD:** 30px, **Headline SM:** 24px
- **Body LG:** 18px/1.8, **Body MD:** 16px/1.6
- **Label MD:** 14px/0.05em uppercase, **Label SM:** 12px

### Spacing Scale
- Base: 4px, XS: 12px, SM: 16px, MD: 24px, LG: 48px, XL: 80px, 2XL: 120px
- Gutter: 24px, Container Max: 1280px
- Margin Desktop: 64px, Margin Mobile: 20px

### Border Radius
- DEFAULT: 0.25rem (4px), LG: 0.5rem, XL: 0.75rem, 2XL: 1rem, Full: 9999px, Input: 12px
- Cards: 24px (rounded-3xl), Pills: full

### Shadows
- Premium: `0 20px 40px -12px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03)`
- Premium Card: `0 10px 30px -10px rgba(0,0,0,0.05), 0 4px 6px -4px rgba(0,0,0,0.02)`
- Soft: `0 4px 12px 0 rgba(0,0,0,0.03)`

### Animations
- Reveal on scroll: `opacity 0 → 1, translateY(30px) → 0` over 0.8s cubic-bezier(0.5,0,0,1)
- Staggered delays: 100ms, 200ms, 300ms
- Hover lift: `-translate-y-2 / -translate-y-3`
- Pulse slow: 3s infinite (trust badge)
- Glass panel: `backdrop-filter: blur(12px)` with white/70 bg

### Key Design Patterns
- **Glassmorphism header**: `bg-white/70 backdrop-blur-xl` fixed top-0
- **Category bento cards**: `rounded-3xl, h-[320px]` with hover lift + glow
- **Trending device cards**: `rounded-3xl` horizontal-scroll carousel
- **Search bar**: `rounded-2xl py-5 pl-14` with inner CTA button
- **Category pills**: `rounded-full` pill buttons with icon + label
- **Primary CTA button**: `bg-on-surface text-surface-container-lowest rounded-full px-5`
- **Section structure**: `py-xl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto`
- **Connecting timeline**: horizontal line with circular icon nodes (3-step appraisal process)
- **FAQ accordion**: native `<details>`/`<summary>` with rotate-on-open icon

---

## Decisions Made

> [!IMPORTANT]
> Answered with reasonable defaults — no blockers to proceed.

1. **Business name**: "Recommerce" (matches the Stitch export exactly, not the generic "SwiftGadget" placeholder from an earlier draft)
2. **Business model**: Primarily **sell-side** (consumer sells device to us for cash) with a secondary **buy-side** (certified refurbished resale) — reflected in nav (`Sell Phone/Laptop/Tablet`, `Buy Devices`)
3. **Logo**: Generated placeholder SVG in the crimson primary color
4. **Product images**: Local SVG illustrations per category (smartphone/laptop/tablet/watch) — no hotlinked external images, better for performance and Core Web Vitals
5. **Payment provider**: Razorpay abstracted (documented in `.env.example`, no live keys wired)
6. **Database**: Mock data + service-layer abstraction (`src/lib/services`) for an easy swap to a real DB later

---

## Proposed Changes

### Phase 1: Project Foundation ✅
- `create-next-app` with TypeScript, Tailwind CSS v4, App Router, Turbopack
- `next.config.ts` — image formats, long-cache headers, compression
- `src/config/{theme,site,navigation}.ts` — centralized design tokens, SEO defaults, nav
- `src/app/globals.css` — full CSS custom property + Tailwind v4 `@theme` mapping, ported component utility classes (`glass-panel`, `premium-shadow`, `.reveal`)

### Phase 2: Data Layer ✅
- `src/types/{device,common}.ts` — Device, Category, Brand, Filters, FAQ, ProcessStep interfaces
- `src/lib/data/{devices,categories,brands}.ts` — 20 devices across 4 categories, 10 brands
- `src/lib/services/device.service.ts` — `listDevices`, `getDevice`, `calculateQuote` (condition/storage-aware pricing)
- `src/lib/utils/{format,seo}.ts` — INR formatting, `buildMetadata`/JSON-LD helpers

### Phase 3: Global Layout ✅
- `src/components/layout/Header` — glassmorphism sticky header, desktop nav, city selector, profile CTA
- `src/components/layout/MobileNavigation/MobileNavTrigger.tsx` — full-screen drawer (client component)
- `src/components/layout/Footer` — 6-column footer: brand, services, company, support, local hubs
- `src/components/layout/Container` — reusable max-width wrapper
- `src/app/layout.tsx` — root layout, fonts, full SEO metadata, Organization/WebSite JSON-LD

### Phase 4: UI Primitives ✅
- `Button` (primary/dark/ghost/outline variants + `LinkButton`), `Icon` (Material Symbols wrapper), `Badge`, `Input`, `Rating`, `Breadcrumbs` (with BreadcrumbList JSON-LD)

### Phase 5: Recommerce Components ✅
- `QuoteCalculator` — interactive storage + condition selector with live price recalculation (client component)
- Device/category/brand cards reused across `/sell`, `/buy`, `/brands/[brand]`, `/search`

### Phase 6: Homepage Sections ✅
- `Hero` — split layout, glassmorphism device card, search bar, category pills (matches Stitch exactly)
- `Categories` — 4-column bento grid
- `TrendingModels` — horizontal-scroll carousel
- `Brands` — brand strip (internal linking for crawl depth)
- `HowItWorks` — 3-step connecting-line stepper
- `CTA` — bottom promotional band
- `FAQ` — accordion with `FAQPage` JSON-LD

### Phase 7: SEO ✅
- `buildMetadata`, `productJsonLd`, `breadcrumbJsonLd`, `organizationJsonLd`, `websiteJsonLd` helpers
- Per-route `generateMetadata` on all dynamic routes
- `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`

### Phase 8: Pages ✅
- `/` (homepage), `/sell`, `/sell/[category]`, `/sell/[category]/[slug]`, `/buy`, `/brands/[brand]`, `/about`, `/contact` (+ client `ContactForm`), `/faq`, `/privacy-policy`, `/terms-of-service`, `/search`, `/account` (auth-ready stub), `/not-found`, `/error`, `/loading`

### Phase 9: State Management
- Not required for the current sell-quote flow (all state is local `useState` in `QuoteCalculator`/`ContactForm`/`MobileNavTrigger`)
- **Deferred**: `src/store/{cart,wishlist}.store.ts` (Zustand) — add if the buy-side grows into a full cart/checkout flow

### Phase 10: Infrastructure ✅
- `.env.example`, `README.md`, this `PLAN.md`

---

## Verification Plan

### Automated
```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
```

### Manual Browser Check
- Homepage (desktop + mobile) — hero, category grid, carousel, stepper, FAQ
- `/sell/mobile` category listing
- `/sell/mobile/apple-iphone-15-pro` — quote calculator interaction
- `/buy`, `/brands/apple`
- Mobile navigation drawer
- 404 page

### SEO Check
- All pages have unique `<title>` and `<meta description>`
- `Product`, `FAQPage`, `BreadcrumbList`, `Organization`, `WebSite` structured data present
- Sitemap accessible at `/sitemap.xml`, robots at `/robots.txt`
- Lighthouse SEO score audit post-deploy

---

## Technology Stack (Confirmed Versions)

| Concern | Package | Version |
|---|---|---|
| Framework | `next` | **16.3.2** |
| UI Library | `react` + `react-dom` | **19.2.8** |
| Language | TypeScript | **5.x strict** |
| Styling | `tailwindcss` | **v4** |
| Bundler | Turbopack | Built-in (Next.js 16) |
| Fonts | `next/font/google` | Built-in |
| Images | `next/image` | Built-in |
| SEO | Next.js Metadata API + JSON-LD | Built-in |
| Sitemap/Robots/Manifest | `app/sitemap.ts` / `robots.ts` / `manifest.ts` | Built-in |

## What's intentionally out of scope for this pass
- Real authentication (stubbed at `/account`)
- Real payment integration (Razorpay abstracted, env vars documented)
- Cart/checkout flow (this is a sell-first recommerce site, not a traditional store — the "buy" side currently links into the same detail page pattern; a dedicated PDP + cart is a follow-up phase if buy-side volume grows)
- CMS-backed `/articles` blog (structure is ready to add under `src/app/articles`)
