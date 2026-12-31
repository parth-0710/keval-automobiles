import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, Car, Info, MessageCircle, Phone } from 'lucide-react';
import { getProductById, getRelatedProducts, products } from '@/data/products';
import { brandsById } from '@/data/brands';
import { categoriesById } from '@/data/categories';
import { businessInfo } from '@/data/business';
import { BrandLogoBadge } from '@/components/brands/BrandLogoBadge';
import { ProductCard } from '@/components/products/ProductCard';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getProductEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ productId: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ productId: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = getProductById(productId);
  if (!product) {
    return { title: 'Product Not Found', robots: { index: false, follow: true } };
  }
  const brand = brandsById[product.brandId];
  const category = categoriesById[product.category];
  return createPageMetadata({
    title: `${product.name} — ${category?.name ?? 'Spare Parts'}`,
    description: `${product.shortDescription} Supplied in wholesale by Keval Automobiles, Rajkot. Enquire directly for availability and wholesale pricing.`,
    path: `/products/${product.slug}`,
    keywords: [
      product.name,
      `${brand?.name ?? ''} spare parts Rajkot`.trim(),
      `${category?.name ?? ''} wholesale`,
      'Keval Automobiles Rajkot',
    ],
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { productId } = await params;
  const product = getProductById(productId);
  if (!product) {
    notFound();
  }

  const brand = brandsById[product.brandId];
  const category = categoriesById[product.category];
  const related = getRelatedProducts(product, 4);
  const whatsappUrl = buildWhatsAppUrl(getProductEnquiryMessage(product.name));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category?.name ?? product.category, path: `/categories/${product.category}` },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />

      <div className="bg-canvas dark:bg-[#080E1D] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-royal-700 dark:hover:text-brand-300 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-royal-700 dark:hover:text-brand-300 transition-colors">
              Catalogue
            </Link>
            <span>/</span>
            <Link
              href={`/categories/${product.category}`}
              className="hover:text-royal-700 dark:hover:text-brand-300 transition-colors"
            >
              {category?.name ?? product.category}
            </Link>
            <span>/</span>
            <span className="font-semibold text-navy-900 dark:text-white">{product.name}</span>
          </nav>

          {/* Product Layout */}
          <div className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 bg-studio dark:bg-slate-800 relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {product.isIllustrativeImage && (
                  <span className="absolute bottom-3 left-3 rounded-md bg-navy-900/80 backdrop-blur-xs text-slate-100 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide">
                    Illustrative Product Image
                  </span>
                )}
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  {/* Official Brand Logo + Category Link */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                    {brand && (
                      <Link
                        href={`/brands/${brand.slug}`}
                        className="inline-flex items-center gap-3 hover:opacity-85 transition-opacity"
                      >
                        <BrandLogoBadge brand={brand} size="sm" />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Manufacturer
                          </p>
                          <p className="text-sm font-bold text-navy-900 dark:text-white">
                            {brand.name}
                          </p>
                        </div>
                      </Link>
                    )}

                    <Link
                      href={`/categories/${product.category}`}
                      className="inline-flex items-center rounded-full bg-brand-50 dark:bg-brand-500/15 border border-brand-100 dark:border-brand-500/30 px-3 py-1 text-xs font-bold text-royal-700 dark:text-brand-300"
                    >
                      {category?.name ?? product.category}
                    </Link>
                  </div>

                  <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white leading-tight">
                    {product.name}
                  </h1>

                  <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Wholesale Enquiry Notice (No fake price / stock / part number) */}
                  <div className="mt-6 rounded-xl bg-accent-50 dark:bg-accent-500/10 border border-accent-100 dark:border-accent-500/25 p-4 flex items-start gap-3">
                    <Info className="h-5 w-5 text-accent-600 dark:text-accent-400 shrink-0 mt-0.5" />
                    <div className="text-sm text-navy-900 dark:text-slate-100">
                      <p className="font-bold">Wholesale Enquiry Only</p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                        Pricing, live stock availability, and vehicle-specific part numbers are
                        confirmed directly by {businessInfo.name} via WhatsApp or phone call.
                      </p>
                    </div>
                  </div>

                  {/* Application & Verified Compatibility (when provided) */}
                  <div className="mt-6 space-y-3">
                    <div className="flex items-start gap-2.5 text-sm">
                      <Car className="h-4 w-4 text-royal-700 dark:text-brand-300 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-navy-900 dark:text-white">Application Scope</p>
                        <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                          {product.applicationScope}
                        </p>
                      </div>
                    </div>

                    {product.partNumber && (
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        <strong className="text-navy-900 dark:text-white">Part Number:</strong>{' '}
                        <span className="tabular-nums">{product.partNumber}</span>
                      </p>
                    )}

                    {product.vehicleCompatibility && product.vehicleCompatibility.length > 0 && (
                      <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                        <h2 className="text-sm font-bold text-navy-900 dark:text-white mb-2">
                          Verified Vehicle Compatibility
                        </h2>
                        <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                          {product.vehicleCompatibility.map((v, idx) => (
                            <li key={idx}>
                              {v.manufacturer} {v.model}
                              {v.yearRange ? ` (${v.yearRange})` : ''}
                              {v.engineVariant ? ` — ${v.engineVariant}` : ''}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
                  <TrackedLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tracking={{
                      kind: 'product_enquiry',
                      sku: product.id,
                      productName: product.name,
                      source: 'product_detail_page',
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3.5 text-sm font-bold shadow-sm transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Enquire on WhatsApp</span>
                  </TrackedLink>
                  <TrackedLink
                    href={formatTelHref(businessInfo.primaryPhone)}
                    tracking={{
                      kind: 'phone',
                      location: 'product_detail_page',
                      phoneNumber: businessInfo.primaryPhone,
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 dark:bg-slate-800 hover:bg-navy-800 dark:hover:bg-slate-700 text-white px-5 py-3.5 text-sm font-bold transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-accent-400" />
                    <span>Call {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}</span>
                  </TrackedLink>
                </div>

                {brand && (
                  <div className="mt-4">
                    <Link
                      href={`/brands/${brand.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                    >
                      <span>View all {brand.name} products</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">
                  Related Products
                </h2>
                <Link
                  href="/products"
                  className="text-sm font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                >
                  View full catalogue
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} source="product_detail_related" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
