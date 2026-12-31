import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory } from '@/types';

interface CategoryCardProps {
  category: ProductCategory;
  count?: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
  return (
    <Link
      href={`/products?category=${category.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-brand-500/40 transition-all duration-250"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-studio">
        <Image
          src={category.image}
          alt={`${category.name} wholesale spare parts at Keval Automobiles`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {typeof count === 'number' && (
          <span className="absolute top-3 right-3 rounded-md bg-navy-900/80 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
            {count} {count === 1 ? 'Sample' : 'Samples'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base sm:text-lg font-bold text-navy-900 group-hover:text-royal-700 transition-colors">
          {category.name}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
          {category.description}
        </p>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-royal-700">
          <span>Browse category</span>
          <ArrowRight className="h-4 w-4 text-accent-500 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
