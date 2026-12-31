'use client';

import type { Brand, BrandSlug } from '@/types/brand';
import type { CategorySlug, ProductCategory } from '@/types/product';

interface ProductFiltersProps {
  categories: ProductCategory[];
  brands: Brand[];
  activeCategory: CategorySlug | 'all';
  activeBrand: BrandSlug | 'all';
  totalCount: number;
  onCategoryChange: (next: CategorySlug | 'all') => void;
  onBrandChange: (next: BrandSlug | 'all') => void;
}

export function ProductFilters({
  categories,
  brands,
  activeCategory,
  activeBrand,
  totalCount,
  onCategoryChange,
  onBrandChange,
}: ProductFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Category Chips */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-2">
          Filter by Category
        </p>
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
          role="tablist"
          aria-label="Filter by spare part category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-navy-900 dark:bg-accent-500 text-white shadow-xs'
                : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:text-royal-700 dark:hover:text-white'
            }`}
          >
            All Categories ({totalCount})
          </button>
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(cat.id)}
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
      </div>

      {/* Brand Chips */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-2">
          Filter by Brand / Manufacturer
        </p>
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
          role="tablist"
          aria-label="Filter by brand"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeBrand === 'all'}
            onClick={() => onBrandChange('all')}
            className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeBrand === 'all'
                ? 'bg-accent-600 text-white shadow-xs'
                : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-accent-500'
            }`}
          >
            All Brands ({brands.length})
          </button>
          {brands.map((brand) => {
            const isSelected = activeBrand === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onBrandChange(brand.id)}
                className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-accent-600 text-white shadow-xs'
                    : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-accent-500'
                }`}
              >
                {brand.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
