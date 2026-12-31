import type { Brand } from '@/types/brand';
import { BrandCard } from './BrandCard';

interface BrandGridProps {
  brands: Brand[];
  productCounts: Record<string, number>;
}

export function BrandGrid({ brands, productCounts }: BrandGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {brands.map((brand) => (
        <BrandCard
          key={brand.id}
          brand={brand}
          productCount={productCounts[brand.id] ?? 0}
        />
      ))}
    </div>
  );
}
