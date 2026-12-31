'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Info, MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { useProductFilter, type SortOption } from '@/hooks/useProductFilter';
import type { CategorySlug } from '@/types';
import { ProductCard } from './ProductCard';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { trackWhatsAppClick } from '@/lib/analytics';

const validCategoryIds = new Set<string>(categories.map((c) => c.id));

export function CatalogueClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialParam = searchParams.get('category') ?? 'all';
  const initialCategory: CategorySlug | 'all' = validCategoryIds.has(initialParam)
    ? (initialParam as CategorySlug)
    : 'all';

  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const param = searchParams.get('category') ?? 'all';
    if (param === 'all' || validCategoryIds.has(param)) {
      setActiveCategory(param as CategorySlug | 'all');
    }
  }, [searchParams]);

  const handleCategoryChange = (next: CategorySlug | 'all') => {
    setActiveCategory(next);
    if (next === 'all') {
      router.replace(pathname, { scroll: false });
    } else {
      router.replace(`${pathname}?category=${encodeURIComponent(next)}`, { scroll: false });
    }
  };

  const filteredProducts = useProductFilter(products, searchQuery, activeCategory, sortBy);

  const resetFilters = () => {
    setSearchQuery('');
    handleCategoryChange('all');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Sample Catalogue Transparency Notice */}
      <div className="mb-8 rounded-xl border border-brand-100 dark:border-brand-500/30 bg-brand-50/80 dark:bg-brand-500/10 px-4 py-3.5 flex items-start gap-3 text-sm text-royal-700 dark:text-slate-200">
        <Info className="h-5 w-5 shrink-0 mt-0.5 text-brand-600 dark:text-brand-300" />
        <p className="leading-relaxed">
          <strong>Sample Catalogue Data:</strong> Products listed below are representative
          examples illustrating the spare parts categories we handle. Actual stock, brand
          availability, exact OEM part numbers, and wholesale rates are confirmed directly via
          call or WhatsApp.
        </p>
      </div>

      {/* Search & Sort Controls */}
      <div className="rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          <input
            id="catalogue-search"
            name="q"
            type="text"
            inputMode="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by part name, ref code (e.g. KA-BRK-001), or vehicle type..."
            aria-label="Search spare parts catalogue"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#162036] focus:bg-white dark:focus:bg-slate-900 pl-10 pr-9 py-2.5 text-sm text-navy-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy-900 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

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
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="category">Category</option>
            </select>
          </div>

          <div className="hidden sm:block text-sm font-semibold text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </div>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div
        className="mt-5 flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="Filter by spare part category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => handleCategoryChange('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-navy-900 dark:bg-accent-500 text-white shadow-xs'
              : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:text-royal-700 dark:hover:text-white'
          }`}
        >
          All Categories ({products.length})
        </button>
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleCategoryChange(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-royal-700 dark:bg-brand-600 text-white shadow-xs'
                  : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:text-royal-700 dark:hover:text-white'
              }`}
            >
              {cat.shortName}
            </button>
          );
        })}
      </div>

      {/* Results Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} source="catalogue_grid" />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-10 text-center max-w-xl mx-auto">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300">
            <Search className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-navy-900 dark:text-white">
            No matching sample items found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Can&apos;t see the specific car part you need? Message Keval Automobiles directly on
            WhatsApp with your vehicle model or part number.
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
