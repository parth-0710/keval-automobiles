import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { CatalogueClient } from '@/components/CatalogueClient';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Spare Parts Catalogue',
  description:
    'Search and filter wholesale car spare parts categories including engine, brakes, clutch, suspension, electrical, filters, cooling, body parts, and accessories at Keval Automobiles, Rajkot.',
  path: '/products',
  keywords: [
    'car spare parts catalogue Rajkot',
    'wholesale automobile parts',
    'brake pads clutch kit engine parts Rajkot',
    'car filters and suspension supplier',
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
            Wholesale Spare Parts
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Spare Parts Catalogue
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            Browse representative car spare parts across 9 core automotive categories. Click any
            item to view details or send a pre-filled WhatsApp enquiry for wholesale pricing and
            current stock confirmation.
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
