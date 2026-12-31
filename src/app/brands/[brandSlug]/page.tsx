import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { brands, getBrandBySlug } from '@/data/brands';
import { getProductsByBrand } from '@/data/products';
import { businessInfo } from '@/data/business';
import { BrandLogoBadge } from '@/components/brands/BrandLogoBadge';
import { ProductGrid } from '@/components/products/ProductGrid';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getBrandEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ brandSlug: string }>;
}

export async function generateStaticParams() {
  return brands.map((brand) => ({ brandSlug: brand.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brandSlug } = await params;
  const brand = getBrandBySlug(brandSlug);
  if (!brand) {
    return { title: 'Brand Not Found', robots: { index: false, follow: true } };
  }
  return createPageMetadata({
    title: `${brand.name} — ${brand.shortTagline}`,
    description: `${brand.description} Enquire with Keval Automobiles in Rajkot for wholesale pricing and availability.`,
    path: `/brands/${brand.slug}`,
    keywords: [
      `${brand.name} spare parts Rajkot`,
      `${brand.name} ${brand.shortTagline}`,
      `${brand.name} wholesale supplier`,
      'Keval Automobiles Rajkot',
    ],
  });
}

export default async function BrandDetailPage({ params }: PageProps) {
  const { brandSlug } = await params;
  const brand = getBrandBySlug(brandSlug);
  if (!brand) {
    notFound();
  }

  const brandProducts = getProductsByBrand(brand.id);
  const whatsappUrl = buildWhatsAppUrl(getBrandEnquiryMessage(brand.name));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Brands', path: '/brands' },
          { name: brand.name, path: `/brands/${brand.slug}` },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/brands" className="hover:text-white transition-colors">
              Brands
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">{brand.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
            <BrandLogoBadge brand={brand} size="lg" className="bg-white shadow-lg" />

            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-2">
                <span className="inline-block w-5 h-0.5 bg-accent-400" />
                {brand.shortTagline}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {brand.name} Spare Parts
              </h1>
              <p className="mt-3 text-slate-300 leading-relaxed">{brand.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <TrackedLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tracking={{ kind: 'whatsapp', location: 'brand_detail_hero', label: brand.name }}
                  className="inline-flex items-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire for {brand.name}</span>
                </TrackedLink>
                <TrackedLink
                  href={formatTelHref(businessInfo.primaryPhone)}
                  tracking={{
                    kind: 'phone',
                    location: 'brand_detail_hero',
                    phoneNumber: businessInfo.primaryPhone,
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-navy-950 px-5 py-3 text-sm font-bold transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-accent-600" />
                  <span>Call {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}</span>
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas dark:bg-[#080E1D] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">
                {brand.name} Product Range ({brandProducts.length})
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Showing only the four-wheeler product categories associated with {brand.name}.
              </p>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Brands</span>
            </Link>
          </div>

          <ProductGrid products={brandProducts} source={`brand_page_${brand.slug}`} />
        </div>
      </section>
    </>
  );
}
