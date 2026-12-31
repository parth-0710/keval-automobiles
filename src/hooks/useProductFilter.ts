import { useMemo } from 'react';
import type { BrandSlug } from '@/types/brand';
import type { CategorySlug, ProductItem } from '@/types/product';
import { brandsById } from '@/data/brands';
import { categoriesById } from '@/data/categories';

export type SortOption = 'featured' | 'name-asc' | 'name-desc' | 'brand' | 'category';

export function useProductFilter(
  products: ProductItem[],
  searchQuery: string,
  activeCategory: CategorySlug | 'all',
  activeBrand: BrandSlug | 'all',
  sortBy: SortOption
) {
  return useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCategory) return false;

      const matchesBrand = activeBrand === 'all' || product.brandId === activeBrand;
      if (!matchesBrand) return false;

      if (!query) return true;

      const brandName = brandsById[product.brandId]?.name.toLowerCase() ?? '';
      const categoryName = categoriesById[product.category]?.name.toLowerCase() ?? '';

      return (
        product.name.toLowerCase().includes(query) ||
        brandName.includes(query) ||
        categoryName.includes(query) ||
        product.shortDescription.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'brand':
        sorted.sort(
          (a, b) =>
            (brandsById[a.brandId]?.name ?? '').localeCompare(brandsById[b.brandId]?.name ?? '') ||
            a.name.localeCompare(b.name)
        );
        break;
      case 'category':
        sorted.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
        break;
    }

    return sorted;
  }, [products, searchQuery, activeCategory, activeBrand, sortBy]);
}
