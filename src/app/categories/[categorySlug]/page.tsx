import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { categories, getCategoryBySlug } from '@/data/categories';
import { brandsById } from '@/data/brands';
import { getProductsByCategory } from '@/data/products';
import { BrandLogoBadge } from '@/components/brands/BrandLogoBadge';
import { ProductGrid } from '@/components/products/ProductGrid';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { buildWhatsAppUrl, getCategoryEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ categorySlug: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({ categorySlug: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) {
    return { title: 'Category Not Found', robots: { index: false, follow: true } };
  }
  const brandList = category.brands
    .map((id) => brandsById[id]?.name)
    .filter(Boolean)
    .join(', ');
  return createPageMetadata({
    title: `${category.name} — Wholesale Car Spare Parts`,
    description: `${category.description} Available brands: ${brandList}. Enquire with Keval Automobiles, Rajkot.`,
    path: `/categories/${category.slug}`,
    keywords: [
      `${category.name} wholesale Rajkot`,
      ...category.brands.map((id) => brandsById[id]?.name).filter((n): n is string => Boolean(n)),
      'Keval Automobiles Rajkot',
    ],
  });
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.id);
  const categoryBrands = category.brands.map((id) => brandsById[id]).filter(Boolean);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/categories/${category.slug}` },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-white transition-colors">
              Categories
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">{category.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-2">
                <span className="inline-block w-5 h-0.5 bg-accent-400" />
                Four-Wheeler Spare Parts Category
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {category.name}
              </h1>
              <p className="mt-3 text-slate-300 leading-relaxed">{category.description}</p>
            </div>

            <TrackedLink
              href={buildWhatsAppUrl(getCategoryEnquiryMessage(category.name))}
              target="_blank"
              rel="noopener noreferrer"
              tracking={{ kind: 'whatsapp', location: 'category_detail_hero', label: category.name }}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire Category on WhatsApp</span>
            </TrackedLink>
          </div>

          {categoryBrands.length > 0 && (
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3">
                Brands in this Category
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {categoryBrands.map((brand) => (
                  <Link
                    key={brand.id}
                    href={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-2 transition-colors"
                  >
                    <BrandLogoBadge brand={brand} size="xs" />
                    <span className="text-xs font-bold text-white">{brand.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas dark:bg-[#080E1D] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-navy-900 dark:text-white">
              Products ({categoryProducts.length})
            </h2>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Categories</span>
            </Link>
          </div>

          <ProductGrid products={categoryProducts} source={`category_page_${category.slug}`} />
        </div>
      </section>
    </>
  );
}
