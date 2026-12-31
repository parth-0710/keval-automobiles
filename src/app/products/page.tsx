import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { CatalogueClient } from '@/components/CatalogueClient';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Spare Parts Catalogue — 12 Brands, 7 Categories',
  description:
    'Browse Keval Automobiles wholesale four-wheeler spare parts catalogue featuring Monroe, QH Suspension, Uno Minda, Continental, Valeo, Gates, FAG, Spark Minda, NGK, Champion, KBX, and Rane.',
  path: '/products',
  keywords: [
    'four-wheeler spare parts catalogue Rajkot',
    'wholesale automobile parts',
    'Monroe Uno Minda Valeo NGK Gates FAG',
    'car spare parts wholesaler Gujarat',
  ],
});

function CatalogueFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="h-16 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="h-80 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Spare Parts Catalogue', path: '/products' },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Catalogue</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <span className="inline-block w-5 h-0.5 bg-accent-400" />
            Actual Wholesale Product Range
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Spare Parts Catalogue
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            Search and filter our four-wheeler spare parts range across 12 leading automotive
            brands and 7 product categories. Send a pre-filled WhatsApp enquiry for wholesale
            pricing and availability.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-canvas dark:bg-[#080E1D] min-h-[60vh]">
        <Suspense fallback={<CatalogueFallback />}>
          <CatalogueClient />
        </Suspense>
      </section>
    </>
  );
}
