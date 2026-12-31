# Keval Automobiles — Next.js App Router Website

Production-ready, frontend-only website for **Keval Automobiles**, an automobile spare parts wholesale supplier at **Shop-118, First Floor, Atul Commercial Complex, Gondal Road, Opp. Bombay Hotel, Vijay Plot, Bhakti Nagar, Rajkot - 360 002.**

Migrated from React + Vite + React Router to **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Lucide React**, preserving the exact existing UI/UX while upgrading SEO, Core Web Vitals, Google Analytics 4 consent tracking, Google Search Console readiness, and HTTP security headers.

Live production URL: **https://keval-automobiles.vercel.app**

---

## Project Structure

```text
keval-automobiles/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout, next/font, Metadata API, Org/WebSite JSON-LD, GA4 & Cookie Banner
│   │   ├── page.tsx                # Home (SSG Server Component + AutoPartsStore/LocalBusiness JSON-LD)
│   │   ├── about/page.tsx          # About Us (SSG + BreadcrumbList)
│   │   ├── products/
│   │   │   ├── page.tsx            # Catalogue (SSG wrapper + Suspense client filtering)
│   │   │   └── [productId]/page.tsx# Product Detail (generateStaticParams + generateMetadata)
│   │   ├── brands/page.tsx         # Verified Brands (UNO MINDA, ROKI)
│   │   ├── contact/page.tsx        # Contact, Hours, Map, WhatsApp Enquiry Form
│   │   ├── privacy-policy/page.tsx # Privacy Policy + Cookie Consent Controls
│   │   ├── sitemap.ts              # Dynamic XML sitemap (/sitemap.xml)
│   │   ├── robots.ts               # Dynamic robots.txt (/robots.txt)
│   │   ├── not-found.tsx           # Custom 404 page
│   │   └── icon.svg                # KA monogram App Router icon
│   ├── assets/                     # 10 studio spare parts images (optimized via next/image)
│   ├── components/                 # Server Components by default + minimal Client Components
│   ├── data/                       # Verified business info, brands, categories, sample products
│   ├── hooks/                      # Client-side filtering/sorting hook
│   ├── lib/                        # seo.ts, analytics.ts, whatsapp.ts, format.ts
│   ├── styles/globals.css          # Tailwind v4 @theme tokens wired to next/font variables
│   └── types/index.ts              # TypeScript interfaces
├── .env.example                    # Template for public env variables (never commit .env.local)
├── .gitignore
├── next.config.ts                  # HTTP security headers (CSP, HSTS, X-Frame-Options, etc.) & image formats
├── postcss.config.mjs              # @tailwindcss/postcss
├── package.json
└── tsconfig.json
```

---

## Environment Variables

Copy `.env.example` to `.env.local` for local testing (never commit `.env.local`):

```bash
NEXT_PUBLIC_SITE_URL=https://keval-automobiles.vercel.app
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-verification-token
```

On **Vercel**, add the same keys under **Project → Settings → Environment Variables** and redeploy.

---

## Google Analytics 4 Setup

1. Create a GA4 property at https://analytics.google.com and create a **Web** data stream for `https://keval-automobiles.vercel.app`.
2. Copy the **Measurement ID** (`G-XXXXXXXXXX`).
3. Add `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in Vercel Environment Variables and redeploy.
4. **How tracking behaves:**
   - Uses Google **Consent Mode v2** — `analytics_storage` defaults to `denied` until the visitor clicks **Accept Analytics** on the cookie banner.
   - `ad_storage`, `ad_user_data`, and `ad_personalization` remain `denied`.
   - Tracks `page_view` (deduplicated during App Router navigation), `whatsapp_click`, `phone_click`, `product_enquiry`, and `contact_enquiry_prepared`.
   - Visitors can withdraw or reset their choice anytime on `/privacy-policy`.
   - If `NEXT_PUBLIC_GA_MEASUREMENT_ID` is empty, **zero** GA scripts or cookie banners are loaded.

---

## Google Search Console Verification & Sitemap Submission

1. Sign in to https://search.google.com/search-console.
2. Click **Add property → URL prefix** and enter `https://keval-automobiles.vercel.app` (or your custom domain once added).
3. Choose the **HTML tag** verification method and copy only the token value inside `content="..."`.
4. Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` in **Vercel → Settings → Environment Variables** and redeploy.
5. Click **Verify** in Google Search Console.
6. Go to **Indexing → Sitemaps**, enter `sitemap.xml`, and click **Submit**.
   - Confirm `https://keval-automobiles.vercel.app/sitemap.xml` and `https://keval-automobiles.vercel.app/robots.txt` return HTTP `200`.
7. Use **URL Inspection** on `/`, `/products`, `/about`, `/brands`, and `/contact` and click **Request Indexing**.

---

## Security Headers

Configured in `next.config.ts`:
- **Content-Security-Policy (CSP):** Restricts scripts, frames, images, fonts, and network connections strictly to `'self'`, Google Analytics 4 endpoints, and Google Maps embeds. (`'unsafe-eval'` is added only in development for Fast Refresh; never in production. `'unsafe-inline'` in `script-src` preserves full SSG and Vercel CDN caching — switch to middleware nonces only if dynamic rendering is preferred over static CDN caching.)
- **Strict-Transport-Security (HSTS):** `max-age=63072000; includeSubDomains; preload`
- **X-Content-Type-Options:** `nosniff`
- **Referrer-Policy:** `strict-origin-when-cross-origin`
- **X-Frame-Options:** `DENY` (plus CSP `frame-ancestors 'none'`)
- **Permissions-Policy:** Disables camera, microphone, and geolocation.
- **`poweredByHeader: false`** to hide framework header fingerprinting.

---

## Local Development & Verification

```bash
npm install
npm run dev      # Starts Next.js dev server at http://localhost:3000
npm run typecheck
npm run build    # Produces optimized static/production build in .next/
npm start        # Serves the production build locally
npm audit        # Check dependency vulnerabilities
```

*(On Windows PowerShell where `npm.ps1` is blocked, use `npm.cmd` instead of `npm`.)*

---

## Updating Content & Deploying

All content lives in `src/data/`:
- `src/data/business.ts` — verified visiting card & Google Business Profile details
- `src/data/brands.ts` — verified brands (`UNO MINDA`, `ROKI`)
- `src/data/categories.ts` — 9 spare parts categories
- `src/data/products.ts` — sample catalogue entries (replace with live inventory as available)

Push updates to the `main` branch on GitHub (`parth-0710/keval-automobiles`) — Vercel automatically detects Next.js, builds, and deploys to production.
