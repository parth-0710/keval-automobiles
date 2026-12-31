import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Car,
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { getProductById, getRelatedProducts, products } from '@/data/products';
import { categoriesById } from '@/data/categories';
import { businessInfo } from '@/data/business';
import { ProductCard } from '@/components/ProductCard';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getProductEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ productId: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = getProductById(productId);
  if (!product) {
    return {
      title: 'Part Not Found',
      robots: { index: false, follow: true },
    };
  }
  const category = categoriesById[product.category];
  return createPageMetadata({
    title: product.name,
    description: `${product.shortDescription} Sample catalogue reference (${product.sku}) in ${category?.name ?? 'Spare Parts'}. Enquire with Keval Automobiles, Rajkot for wholesale pricing.`,
    path: `/products/${product.id}`,
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { productId } = await params;
  const product = getProductById(productId);

  if (!product) {
    notFound();
  }

  const category = categoriesById[product.category];
  const related = getRelatedProducts(product, 3);
  const whatsappUrl = buildWhatsAppUrl(getProductEnquiryMessage(product.name, product.sku));

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Catalogue', path: '/products' },
          { name: category?.name ?? product.category, path: `/products?category=${product.category}` },
          { name: product.name, path: `/products/${product.id}` },
        ])}
      />

      <div className="bg-canvas py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-royal-700 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-royal-700 transition-colors">
              Catalogue
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-royal-700 transition-colors"
            >
              {category?.name ?? product.category}
            </Link>
            <span>/</span>
            <span className="font-semibold text-navy-900">{product.name}</span>
          </nav>

          {/* Product Layout */}
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 bg-studio relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {product.isSampleData && (
                  <span className="absolute top-4 left-4 rounded-md bg-navy-900/85 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                    Sample Catalogue Item
                  </span>
                )}
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/products?category=${product.category}`}
                      className="inline-flex items-center rounded-full bg-brand-50 border border-brand-100 px-3 py-1 text-xs font-bold text-royal-700"
                    >
                      {category?.name ?? product.category}
                    </Link>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider tabular-nums">
                      Ref: {product.sku}
                    </span>
                  </div>

                  <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">
                    {product.name}
                  </h1>

                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-6 rounded-xl bg-accent-50 border border-accent-100 p-4 flex items-start gap-3">
                    <Info className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-navy-900">
                      <p className="font-bold">Wholesale Pricing on Direct Enquiry</p>
                      <p className="mt-0.5 text-slate-600">
                        Unit: {product.unitLabel}. Share your vehicle model, year, or OEM part
                        number on WhatsApp to confirm stock and rate.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h2 className="text-sm font-bold text-navy-900 flex items-center gap-2">
                      <Car className="h-4 w-4 text-royal-700" />
                      <span>Typical Compatibility</span>
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.vehicleCompatibility.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-whatsapp-600" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h2 className="text-sm font-bold text-navy-900 mb-3 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-royal-700" />
                      <span>Reference Details</span>
                    </h2>
                    <dl className="divide-y divide-slate-100 text-sm">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div
                          key={key}
                          className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                        >
                          <dt className="text-slate-500 font-medium">{key}</dt>
                          <dd className="text-navy-900 font-semibold sm:text-right">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <TrackedLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tracking={{
                      kind: 'product_enquiry',
                      sku: product.sku,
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
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white px-5 py-3.5 text-sm font-bold transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-accent-400" />
                    <span>Call {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}</span>
                  </TrackedLink>
                </div>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900">
                  Related Spare Parts
                </h2>
                <Link
                  href="/products"
                  className="text-sm font-bold text-royal-700 hover:text-accent-600 transition-colors"
                >
                  View all
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
