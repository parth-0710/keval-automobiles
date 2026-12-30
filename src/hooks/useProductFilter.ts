import { useMemo } from 'react';
import type { CategorySlug, ProductItem } from '../types';

export type SortOption = 'featured' | 'name-asc' | 'name-desc' | 'category';

export function useProductFilter(
  products: ProductItem[],
  searchQuery: string,
  activeCategory: CategorySlug | 'all',
  sortBy: SortOption
) {
  return useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.vehicleCompatibility.some((v) => v.toLowerCase().includes(query))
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
      case 'category':
        sorted.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
        break;
    }

    return sorted;
  }, [products, searchQuery, activeCategory, sortBy]);
}
