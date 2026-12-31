import type { Metadata } from 'next';
import Link from 'next/link';
import { Car, Info, MessageCircle } from 'lucide-react';
import { brands, vehicleManufacturersCovered } from '@/data/brands';
import { products } from '@/data/products';
import { businessInfo } from '@/data/business';
import { SectionHeading } from '@/components/SectionHeading';
import { BrandGrid } from '@/components/brands/BrandGrid';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Brands We Deal In — 12 Automotive Spare Parts Manufacturers',
  description:
    'Browse all 12 automotive spare parts brands supplied by Keval Automobiles in Rajkot: Monroe, QH Suspension, Uno Minda, Continental, Valeo, Gates, FAG, Spark Minda, NGK, Champion, KBX, and Rane.',
  path: '/brands',
  keywords: [
    'Monroe shock absorbers Rajkot',
    'Uno Minda spare parts wholesale',
    'NGK spark plugs Rajkot',
    'Valeo clutch sets dealer',
    'Continental belts Gates water pumps',
    'FAG wheel bearings Rane steering',
  ],
});

export default function BrandsPage() {
  const productCounts = brands.reduce<Record<string, number>>((acc, brand) => {
    acc[brand.id] = products.filter((p) => p.brandId === brand.id).length;
    return acc;
  }, {});

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Brands', path: '/brands' },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Brands</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <span className="inline-block w-5 h-0.5 bg-accent-400" />
            Our Brand Portfolio
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Brands We Deal In
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            {businessInfo.name} supplies four-wheeler (car) spare parts from 12 leading
            automotive manufacturers. Select any brand below to view its exact product range and
            enquire directly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-canvas dark:bg-[#080E1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Browse by Manufacturer"
            title="Select a Brand to Explore Its Products"
            description="Every brand page lists only the exact product categories supplied by Keval Automobiles for that manufacturer."
          />

          <div className="mt-10">
            <BrandGrid brands={brands} productCounts={productCounts} />
          </div>

          {/* Four-Wheeler Vehicle Segment Coverage (Honest Disclaimer) */}
          <div className="mt-16 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-500/15 text-royal-700 dark:text-brand-300 border border-brand-100 dark:border-brand-500/25">
                <Car className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-extrabold text-navy-900 dark:text-white">
                  Four-Wheeler Manufacturers in Wholesale Trade
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  We handle wholesale spare part enquiries across multiple passenger car
                  manufacturers and vehicle segments.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {vehicleManufacturersCovered.map((maker) => (
                <span
                  key={maker}
                  className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-navy-900 dark:text-slate-200"
                >
                  {maker}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-lg bg-accent-50 dark:bg-accent-500/10 border border-accent-100 dark:border-accent-500/25 px-4 py-3 flex items-start gap-2.5 text-xs text-navy-900 dark:text-slate-200">
              <Info className="h-4 w-4 text-accent-600 dark:text-accent-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Listing a car manufacturer above does not guarantee every brand or product fits
                every model. Always share your car make, model, year, and fuel variant to confirm
                exact compatibility before ordering.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl bg-navy-900 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Need Wholesale Rates for Multiple Brands?</h3>
              <p className="mt-1 text-sm text-slate-300">
                Send your requirement list on WhatsApp for quick availability and wholesale pricing.
              </p>
            </div>
            <TrackedLink
              href={buildWhatsAppUrl(getGeneralEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              tracking={{ kind: 'whatsapp', location: 'brands_bottom_banner' }}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
