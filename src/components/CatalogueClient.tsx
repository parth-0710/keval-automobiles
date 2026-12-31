'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Info, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import { brands } from '@/data/brands';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { useProductFilter, type SortOption } from '@/hooks/useProductFilter';
import type { BrandSlug } from '@/types/brand';
import type { CategorySlug } from '@/types/product';
import { ProductGrid } from '@/components/products/ProductGrid';
import { ProductSearch } from '@/components/products/ProductSearch';
import { ProductFilters } from '@/components/products/ProductFilters';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { trackWhatsAppClick } from '@/lib/analytics';

const validCategoryIds = new Set<string>(categories.map((c) => c.id));
const validBrandIds = new Set<string>(brands.map((b) => b.id));

export function CatalogueClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialCatParam = searchParams.get('category') ?? 'all';
  const initialBrandParam = searchParams.get('brand') ?? 'all';

  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>(
    validCategoryIds.has(initialCatParam) ? (initialCatParam as CategorySlug) : 'all'
  );
  const [activeBrand, setActiveBrand] = useState<BrandSlug | 'all'>(
    validBrandIds.has(initialBrandParam) ? (initialBrandParam as BrandSlug) : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const catParam = searchParams.get('category') ?? 'all';
    const brandParam = searchParams.get('brand') ?? 'all';
    if (catParam === 'all' || validCategoryIds.has(catParam)) {
      setActiveCategory(catParam as CategorySlug | 'all');
    }
    if (brandParam === 'all' || validBrandIds.has(brandParam)) {
      setActiveBrand(brandParam as BrandSlug | 'all');
    }
  }, [searchParams]);

  const syncParams = (nextCat: CategorySlug | 'all', nextBrand: BrandSlug | 'all') => {
    const params = new URLSearchParams();
    if (nextCat !== 'all') params.set('category', nextCat);
    if (nextBrand !== 'all') params.set('brand', nextBrand);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleCategoryChange = (next: CategorySlug | 'all') => {
    setActiveCategory(next);
    syncParams(next, activeBrand);
  };

  const handleBrandChange = (next: BrandSlug | 'all') => {
    setActiveBrand(next);
    syncParams(activeCategory, next);
  };

  const filteredProducts = useProductFilter(
    products,
    searchQuery,
    activeCategory,
    activeBrand,
    sortBy
  );

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setActiveBrand('all');
    setSortBy('featured');
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
      {/* Wholesale Enquiry Info Strip */}
      <div className="rounded-xl border border-brand-100 dark:border-brand-500/30 bg-brand-50/80 dark:bg-brand-500/10 px-4 py-3.5 flex items-start gap-3 text-sm text-royal-700 dark:text-slate-200">
        <Info className="h-5 w-5 shrink-0 mt-0.5 text-brand-600 dark:text-brand-300" />
        <p className="leading-relaxed">
          <strong>Wholesale Enquiry Catalogue:</strong> Keval Automobiles supplies four-wheeler
          spare parts across the brands and product categories shown below. Product imagery is
          illustrative where unbranded; pricing, stock, and vehicle-specific part numbers are
          confirmed directly via call or WhatsApp.
        </p>
      </div>

      {/* Search & Sort Controls */}
      <div className="rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <ProductSearch value={searchQuery} onChange={setSearchQuery} />

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#162036] px-3 py-2.5 text-sm font-medium text-navy-900 dark:text-slate-100 focus:border-brand-500 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="brand">Brand: A to Z</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="category">Category</option>
            </select>
          </div>

          <div className="hidden sm:block text-sm font-semibold text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </div>
        </div>
      </div>

      {/* Category & Brand Filter Bars */}
      <ProductFilters
        categories={categories}
        brands={brands}
        activeCategory={activeCategory}
        activeBrand={activeBrand}
        totalCount={products.length}
        onCategoryChange={handleCategoryChange}
        onBrandChange={handleBrandChange}
      />

      {/* Results Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="pt-2">
          <ProductGrid products={filteredProducts} source="catalogue_grid" />
        </div>
      ) : (
        <div className="mt-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-10 text-center max-w-xl mx-auto">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300">
            <Search className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-navy-900 dark:text-white">
            No matching products found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Try resetting your category, brand, or search filter — or enquire directly on WhatsApp
            for any four-wheeler spare part requirement.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg border border-slate-300 dark:border-slate-700 hover:border-brand-500 px-4 py-2.5 text-sm font-semibold text-navy-900 dark:text-slate-100 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
            <a
              href={buildWhatsAppUrl(
                searchQuery.trim()
                  ? `Hello Keval Automobiles, I am looking for "${searchQuery.trim()}". Please share availability and wholesale pricing.`
                  : getGeneralEnquiryMessage()
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('catalogue_empty_state', searchQuery.trim() || undefined)}
              className="inline-flex items-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-2.5 text-sm font-bold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
