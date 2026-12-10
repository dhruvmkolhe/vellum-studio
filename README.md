# The Design Playground — Studio Peek

An interactive web design showcase and agency platform featuring 50 live, hand-built website design styles, 15 industry guides, a Style Combination Builder, and a project inquiry workflow.

Every style in the catalog is a working React and CSS implementation rendered inside an isolated responsive preview frame rather than a static screenshot.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom `@theme` tokens
- **Routing:** React Router 7 (`BrowserRouter` with route-level code splitting)
- **Motion & Icons:** Framer Motion (`LazyMotion` + `domAnimation`), Lucide React
- **Backend / Deployment:** Vercel static hosting with a serverless inquiry endpoint (`api/inquiry.js`)

---

## Features

- **50 Live Design Styles:** Lazy-loaded interactive demonstrations across 9 visual categories, each with desktop, tablet, and mobile preview modes, interaction highlighting, color swatch copy, and typography specimens.
- **Industry Explorer:** Sector challenges, suitable digital solutions, and recommended styles across 15 industries.
- **Style Combination Builder:** Blends 2 or 3 styles into a unified visual direction with typography pairings, palette role assignment, WCAG contrast checks, design tension notes, and browser-saved presets.
- **Project Inquiry Drawer:** Validated intake form with honeypot spam protection, loading/error/success states, and optional webhook forwarding via `/api/inquiry`.
- **Consent-Gated Analytics & Privacy:** Optional GA4 and Plausible event tracking (page views, 404 tracking, CTA clicks, inquiry outcomes) gated behind explicit user consent, plus a dedicated `/privacy` policy page.
- **Pre-rendered SEO Architecture:** Build-time static HTML pre-rendering across 121 routes, dynamic and static Schema.org JSON-LD (`ProfessionalService`, `WebSite` with `SearchAction`, `CollectionPage`, `ItemList`, `CreativeWork`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`), XML image sitemap, `robots.txt`, `llms.txt`, and bespoke `1200x630` Open Graph PNG cards.

---

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/` | `DesignPlaygroundLanding` | Hero, live featured style switcher, style index, industry teaser, FAQ, and combination teaser |
| `/styles` | `StyleExplorer` | Searchable, filterable, sortable directory of all 50 styles (grid and list views) |
| `/styles/:slug` | `StyleDetailPage` | Interactive responsive preview frame, color palette, typography, and design specification |
| `/industries` | `IndustryExplorer` | Sector overview and challenges across 15 industries |
| `/industries/:id` | `IndustryExplorer` | Industry-specific design challenges, solutions, and style recommendations |
| `/combine` | `StyleCombinationBuilder` | Interactive 2–3 style direction blender with contrast and tension analysis |
| `/privacy` | `PrivacyPolicy` | Inquiry data handling, `localStorage` usage, and analytics consent policy |
| `/frame/:slug` | `DemoFrame` | Isolated demo route (`noindex, nofollow`) embedded in preview iframes |
| `*` | `NotFound` | Custom 404 page (`noindex, follow`, backed by `404.html`) |

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node v24)
- npm

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` (or configure variables in your Vercel project settings):

```env
# Canonical site URL (no trailing slash)
VITE_SITE_URL=https://studiopeek.com

# Optional analytics (loaded only after cookie consent)
VITE_GA_MEASUREMENT_ID=
VITE_PLAUSIBLE_DOMAIN=

# Serverless inquiry webhook (configured in Vercel Environment Variables)
# INQUIRY_WEBHOOK_URL=https://hooks.example.com/your-webhook
```

### Development

```bash
npm run dev
```

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server (with local JSX source-location tags enabled in dev only) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run build` | Type-check (`tsc -b`), generate SEO files (`sitemap.xml`, `robots.txt`, `llms.txt`), build with Vite, and pre-render static HTML routes into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `node scripts/verify-seo.mjs` | Verify all pre-rendered HTML files, canonicals, meta descriptions, `<h1>` counts, JSON-LD, OG images, and absence of production source maps |

---

## Project Structure

```text
.
├── api/
│   └── inquiry.js                 # Vercel serverless function for POST /api/inquiry
├── public/
│   ├── img/                       # Local photography assets used across style demos
│   ├── og/                        # 50 per-style 1200x630 Open Graph PNG images
│   ├── favicon.svg                # Studio Peek monogram favicon
│   ├── og-image.png               # Default 1200x630 Open Graph share image
│   ├── robots.txt                 # Generated crawler directives
│   ├── sitemap.xml                # Generated XML sitemap with image entries
│   └── llms.txt                   # Generated AI crawler index
├── scripts/
│   ├── seo-data.mjs               # Shared catalog parser and meta description helper
│   ├── generate-seo-files.mjs     # Generates sitemap.xml, robots.txt, and llms.txt
│   ├── prerender-seo.mjs          # Generates 121 static HTML route shells and 404.html in dist/
│   └── verify-seo.mjs             # Automated SEO and build output verification
├── src/
│   ├── components/                # Shared navigation, footer, inquiry modal, preview frame, consent, breadcrumbs
│   ├── data/                      # Style catalog (50 entries), industries (15 entries), and TypeScript types
│   ├── demos/                     # 50 standalone interactive style demo components
│   ├── lib/                       # SEO, analytics, combination engine, font loader, inquiry context, site config
│   ├── pages/                     # Route page components
│   ├── App.tsx                    # Router and lazy-loaded route definitions
│   ├── index.css                  # Tailwind v4 theme tokens and demo keyframes
│   └── main.tsx                   # Application entry point
├── .env.example                   # Environment variable template
├── index.html                     # Base HTML shell with static SEO/OG/JSON-LD defaults
├── package.json
├── vercel.json                    # Clean URLs, security headers, and asset cache headers
└── vite.config.ts                 # Vite build configuration (no production source maps, vendor chunking)
```

---

## Deployment (Vercel)

1. Push the repository to your Git provider and import it into Vercel.
2. Set `VITE_SITE_URL` to your production domain, and optionally configure `VITE_GA_MEASUREMENT_ID`, `VITE_PLAUSIBLE_DOMAIN`, and `INQUIRY_WEBHOOK_URL` in Vercel Environment Variables.
3. Update the fallback contact and privacy email addresses in `src/lib/site.ts` and fallback URLs in `index.html`.
4. Vercel runs `npm run build`, which generates the sitemap/crawler files, bundles the app without production source maps, and pre-renders static HTML routes plus `404.html` into `dist/`.
