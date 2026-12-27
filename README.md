# Scrap Buyer Dammam (`مشتري الخردة بالدمام`)

A production-ready, bilingual (**English LTR** & **Arabic RTL**) corporate website for **Scrap Buyer Dammam**, a scrap metal buying business based in Dammam, Saudi Arabia serving **Dammam**, **Jubail**, and **Al Ahsa**.

Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

---

## Key Features

- **Full Bilingual Internationalization (`/en` & `/ar`)**
  - Dedicated English (`lang="en" dir="ltr"`) and Saudi-appropriate Arabic (`lang="ar" dir="rtl"`) routes with automatic locale persistence (`SBD_LOCALE` cookie) and route-preserving language switching.
  - Logical CSS properties (`ps-*`, `pe-*`, `start-*`, `end-*`), RTL-mirrored icons/hero composition, and LTR-locked phone numbers (`+966 55 612 8390`) inside Arabic layouts.
- **Complete Page Architecture (22 Statically Generated Bilingual Pages + SEO Routes)**
  - Home (`/en`, `/ar`)
  - About Us (`/en/about`, `/ar/about`)
  - What We Buy (`/en/what-we-buy`, `/ar/what-we-buy`)
  - Dedicated Material Detail Pages for all 6 core metals (`iron-scrap`, `copper-scrap`, `aluminum-scrap`, `steel-scrap`, `stainless-steel-scrap`, `brass-scrap`) in both English and Arabic
  - Service Areas (`/en/service-areas`, `/ar/service-areas`)
  - Contact Us (`/en/contact`, `/ar/contact`)
  - Branded 404 Not Found page, dynamic `/sitemap.xml` (with `hreflang`), and `/robots.txt`
- **Conversion-Focused Direct Inquiry Flows**
  - Interactive **WhatsApp Quote Form** with client-side validation, structured English/Arabic message formatting, omission of empty optional fields, and clear disclosure that WhatsApp opens for the user to attach photos and send.
  - Pre-filled WhatsApp inquiry links per scrap category and per service city (Dammam, Jubail, Al Ahsa).
  - Fixed mobile bottom action bar (`Call Now` & `WhatsApp`) with safe-area padding, plus scroll-aware desktop floating WhatsApp button that hides over the footer.
- **Technical Local SEO & Accessibility**
  - Unique per-page `<title>`, `<meta name="description">`, canonical URLs, `hreflang` (`en` / `ar` / `x-default`), Open Graph tags, and factual `LocalBusiness` & `BreadcrumbList` JSON-LD structured data.
  - Keyboard-accessible mobile navigation drawer (focus trap + Escape + scroll lock), FAQ accordion, and material gallery lightbox (keyboard arrows + Escape + touch swipe).
  - Self-hosted `Manrope` (English) and `Tajawal` (Arabic) via `next/font/google`, Next.js AVIF/WebP image optimization, and `prefers-reduced-motion` support.

---

## Installation & Local Development

### Prerequisites

- **Node.js** 20+ (tested on Node.js 24.18)
- **pnpm** (recommended) or **npm**

### 1. Install Dependencies

```bash
pnpm install
# or
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and set your production domain when deploying:

```bash
cp .env.example .env.local
```

```env
# Production website URL without trailing slash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Run Development Server

```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the middleware automatically routes to `/en` or `/ar`.

### 4. Lint, Type-Check & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Deployment

### Cloudflare Workers (Recommended — Configured with `vinext` + `cf`)

This project is pre-configured for **Cloudflare Workers** via [cloudflare.config.ts](cloudflare.config.ts) and [vite.config.ts](vite.config.ts) with Workers Logs & Traces enabled:

```bash
# Build the Cloudflare Worker bundle
pnpm run build:vinext

# Preview locally in Cloudflare workerd
pnpm run start:vinext

# Deploy to Cloudflare Workers
pnpm run deploy:vinext
```

You can also connect the GitHub repository (`keramot-it/scrap-buyer-dammam`) directly to **Cloudflare Workers Builds** with:
- **Build command:** `pnpm run build:vinext`
- **Deploy command:** `npx cf deploy`
- **Environment variable:** `NEXT_PUBLIC_SITE_URL=https://scrap-buyer-dammam.keramot-it.workers.dev` (or your custom domain)

### Vercel or Compatible Node.js Hosting

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into [Vercel](https://vercel.com) (Next.js App Router is auto-detected).
3. In **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = your live HTTPS domain (for example `https://yourdomain.com`, without a trailing slash). This automatically updates canonical URLs, `hreflang`, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD structured data.
4. Deploy. All primary pages and material detail pages are pre-rendered statically at build time (`SSG`) for fast global CDN delivery.

---

## Updating Business Information & Content

All core business details are centralized in a single configuration file so you never have to hunt across components:

- **Business name, phone number, WhatsApp number, service areas, and scrap categories:**
  Edit [`src/config/business.ts`](src/config/business.ts).
  - Update `phoneNumber`, `displayPhoneNumber`, `telHref`, `whatsappNumber`, `whatsappBaseUrl`, and `facebookUrl` in `BUSINESS_CONFIG`.
  - Add or edit cities in `serviceAreas` or metals in `scrapCategories`.
- **English and Arabic copy (headings, descriptions, FAQs, form labels, metadata):**
  - English: [`src/i18n/dictionaries/en.ts`](src/i18n/dictionaries/en.ts)
  - Arabic: [`src/i18n/dictionaries/ar.ts`](src/i18n/dictionaries/ar.ts)
- **Brand Logo & Favicon:**
  - Editable standalone SVG files live in `public/brand/` (`logo-dark.svg`, `logo-light.svg`, `logo-mark.svg`) and `src/app/icon.svg`.
  - The React header/footer lockup component is in [`src/components/Logo.tsx`](src/components/Logo.tsx) and can easily be swapped for a final client vector asset at any time.

---

## Asset Sources & Licensing Notes

- **Original Client Website Audit:** The client's existing Google Site (`sites.google.com/view/scrap-buyers-dammam`) was inspected during discovery. Because existing site imagery contained third-party stock watermarks (`vecteezy`, `dreamstime`, `alamy`) and the existing logo was a low-resolution flyer collage, none of those watermarked graphics were reused.
- **Bespoke Industrial Photography (`public/images/*.jpg`):** All 10 industrial scrap metal photographs (`hero-scrap-yard.jpg`, `about-industrial-metals.jpg`, `cta-metal-texture.jpg`, and the 7 category visuals `material-*.jpg`) were custom-generated for this website using AI image generation with consistent art direction and zero watermarks. They are stored locally and optimized automatically to AVIF/WebP by Next.js Image Optimization. Throughout the site they are transparently labeled as **Material Examples** (never falsely represented as the client's actual warehouse, fleet, or personnel).
- **Icons:** UI line icons are provided by [Lucide React](https://lucide.dev/) (ISC License).
- **Brand Emblem & Eastern Province Schematic:** Original custom SVGs authored specifically for Scrap Buyer Dammam with full rights for client use and editing.
- **Typography:** `Manrope` and `Tajawal` via Google Fonts (SIL Open Font License), self-hosted at build time by `next/font/google`.
