import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory } from '@/types/product';
import { brandsById } from '@/data/brands';

interface CategoryCardProps {
  category: ProductCategory;
  count?: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
  const brandNames = category.brands
    .map((id) => brandsById[id]?.name)
    .filter(Boolean);

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-brand-500/40 dark:hover:border-brand-300/50 transition-all duration-250"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-studio dark:bg-slate-800">
        <Image
          src={category.image}
          alt={`${category.name} wholesale four-wheeler spare parts at Keval Automobiles`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {typeof count === 'number' && (
          <span className="absolute top-3 right-3 rounded-md bg-navy-900/80 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
            {count} {count === 1 ? 'Product' : 'Products'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white group-hover:text-royal-700 dark:group-hover:text-brand-300 transition-colors">
          {category.name}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 flex-1">
          {category.description}
        </p>

        {brandNames.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {brandNames.map((name) => (
              <span
                key={name}
                className="inline-flex items-center rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide"
              >
                {name}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-semibold text-royal-700 dark:text-brand-300">
          <span>Explore category</span>
          <ArrowRight className="h-4 w-4 text-accent-500 dark:text-accent-400 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
