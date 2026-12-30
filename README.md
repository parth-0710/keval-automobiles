 Keval Automobiles — Frontend Website

Modern, responsive, frontend-only website for **Keval Automobiles**, an automobile spare parts wholesale supplier at **Shop-118, First Floor, Atul Commercial Complex, Gondal Road, Opp. Bombay Hotel, Vijay Plot, Bhakti Nagar, Rajkot - 360 002.**

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router DOM + Lucide React**. No backend, database, or server-side API is required.

---

## Verified Business Information Used

- **Business Name:** Keval Automobiles
- **Tagline:** Wholesaler For All Car's Spare Parts *(Google Profile: Wholesaler For All Car Mechanical Spare Parts)*
- **Contacts:**
  - Keval Trivedi — `+91 72280 72281` / `+91 98985 58644`
  - Jitendra Trivedi — `+91 76980 04124`
- **Address:** Shop-118, First Floor, Atul Commercial Complex, Gondal Road, Opp. Bombay Hotel, Vijay Plot, Bhakti Nagar, Rajkot - 360 002
- **Coordinates:** `22.2848417, 70.799437`
- **Google Business Listing:** https://share.google/Q7MNQIHdjFHF9tYfX
- **Business Hours (from Google):** Monday – Saturday: 9:00 AM – 7:00 PM *(Sunday listed on Google as 9:00 AM – 1:00 AM; website includes a note to call and confirm Sunday hours)*
- **Google Review:** 5.0 / 5 (1 review — Parag Vaghela: *"Excellent service"*)
- **Brands Visible in Owner-Uploaded Google Profile Photos:** `UNO MINDA` and `ROKI` (OEM Air & Cabin Air Filters)

> **Important Note:** The Google Business Profile currently has no phone number or website URL filled in. Adding your verified phone numbers and live website URL on Google Business Profile is strongly recommended for local SEO.

---

## Project Structure

```text
src/
├── assets/          # Studio spare parts hero & category images bundled by Vite
├── components/      # Reusable UI components (Navbar, Footer, BrandLogo, Cards, FloatingWhatsApp, PageMeta)
├── data/            # Centralized static data (business.ts, brands.ts, categories.ts, products.ts)
├── hooks/           # Custom hooks (useProductFilter.ts)
├── layouts/         # Shared page layout (MainLayout.tsx)
├── pages/           # Home, Catalogue, Product Detail, About, Brands, Contact, 404
├── styles/          # Tailwind v4 design tokens and utility styles (index.css)
├── types/           # TypeScript interfaces
├── utils/           # Formatting and WhatsApp deep-link builders
├── App.tsx          # Route configuration
└── main.tsx         # Application entry point
```

---

## Updating Content (No Backend Needed)

All data is centralized inside `src/data/`:

1. **Business details, phone numbers, hours, reviews:** Edit `src/data/business.ts`
2. **Confirmed brands:** Add or remove confirmed entries in `src/data/brands.ts`
3. **Categories:** Edit `src/data/categories.ts`
4. **Products / replace sample catalogue items with real inventory:** Edit `src/data/products.ts` (and set `isSampleData` to `false` or adjust the badge text in `ProductCard.tsx` and `ProductDetailPage.tsx`).

---

## Local Development

```bash
npm install
npm run dev
```

To build for production and verify TypeScript:

```bash
npm run build
npm run preview
```

*(Note: On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.)*

---

## Free Deployment Guide (GitHub + Vercel)

This project includes `vercel.json` so React Router client-side routes (`/products`, `/about`, `/brands`, `/contact`) work seamlessly without 404 errors on refresh.

### 1. Create a GitHub Repository
1. Sign in to [github.com](https://github.com) and click **New repository**.
2. Name it `keval-automobiles` (Public or Private).
3. Do **not** initialize with README/gitignore since they already exist locally.

### 2. Push the Source Code
```bash
git init
git add .
git commit -m "Initial Keval Automobiles frontend website"
git branch -M main
git remote add origin https://github.com/<your-username>/keval-automobiles.git
git push -u origin main
```

### 3. Connect GitHub to Vercel & Deploy
1. Sign in to [vercel.com](https://vercel.com) using your GitHub account.
2. Click **Add New → Project** and import your `keval-automobiles` repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Your site will be live on a free `*.vercel.app` HTTPS domain in under a minute.

### 4. Automatic Deployments
Every time you push changes to the `main` branch on GitHub, Vercel automatically rebuilds and redeploys the live website.

### 5. Setting Up a Custom Domain Later
1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Enter your custom domain (e.g., `kevalautomobiles.com` or `kevalautomobiles.in`).
3. Update the DNS `A` / `CNAME` records shown by Vercel at your domain registrar. SSL is provisioned automatically for free.
4. Once live, update the sitemap URL inside `public/robots.txt` and `public/sitemap.xml` to match your live domain.

### 6. Updating the Website After Deployment
Edit any file in `src/data/` or `src/pages/`, then commit and push:
```bash
git add .
git commit -m "Update catalogue and confirmed brands"
git push
```
Vercel automatically publishes the updated version.
