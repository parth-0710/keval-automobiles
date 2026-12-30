import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Info, MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useProductFilter, type SortOption } from '../hooks/useProductFilter';
import type { CategorySlug } from '../types';
import { ProductCard } from '../components/ProductCard';
import { PageMeta } from '../components/PageMeta';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '../utils/whatsapp';

const validCategoryIds = new Set<string>(categories.map((c) => c.id));

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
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
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const filteredProducts = useProductFilter(products, searchQuery, activeCategory, sortBy);

  const resetFilters = () => {
    setSearchQuery('');
    handleCategoryChange('all');
    setSortBy('featured');
  };

  return (
    <>
      <PageMeta
        title="Spare Parts Catalogue | Keval Automobiles Rajkot"
        description="Search and filter car spare parts categories including engine, brakes, clutch, suspension, electrical, filters, cooling, body parts, and accessories. Enquire directly on WhatsApp."
      />

      {/* Page Header */}
      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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

      <section className="py-10 sm:py-14 bg-canvas min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Sample Catalogue Transparency Notice */}
          <div className="mb-8 rounded-xl border border-brand-100 bg-brand-50/80 px-4 py-3.5 flex items-start gap-3 text-sm text-royal-700">
            <Info className="h-5 w-5 shrink-0 mt-0.5 text-brand-600" />
            <p className="leading-relaxed">
              <strong>Sample Catalogue Data:</strong> Products listed below are representative
              examples illustrating the spare parts categories we handle. Actual stock, brand
              availability, exact OEM part numbers, and wholesale rates are confirmed directly via
              call or WhatsApp.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by part name, ref code (e.g. KA-BRK-001), or vehicle type..."
                aria-label="Search spare parts catalogue"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white pl-10 pr-9 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy-900"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-500 focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="category">Category</option>
                </select>
              </div>

              <div className="hidden sm:block text-sm font-semibold text-slate-500 tabular-nums whitespace-nowrap">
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
              onClick={() => handleCategoryChange('all')}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-brand-500 hover:text-royal-700'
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
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-royal-700 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-brand-500 hover:text-royal-700'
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
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl bg-white border border-slate-200 p-10 text-center max-w-xl mx-auto">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-navy-900">
                No matching sample items found
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Can&apos;t see the specific car part you need? Message Keval Automobiles directly on
                WhatsApp with your vehicle model or part number.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg border border-slate-300 hover:border-brand-500 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors"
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
                  className="inline-flex items-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-2.5 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
