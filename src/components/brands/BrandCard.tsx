import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Brand } from '@/types/brand';
import { BrandLogoBadge } from './BrandLogoBadge';

interface BrandCardProps {
  brand: Brand;
  productCount: number;
}

export function BrandCard({ brand, productCount }: BrandCardProps) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group flex flex-col rounded-xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs hover:shadow-md hover:border-brand-500/50 dark:hover:border-brand-300/50 transition-all duration-200"
    >
      <div className="flex items-center justify-between gap-3">
        <BrandLogoBadge brand={brand} size="md" className="max-w-[160px]" />
        <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap tabular-nums">
          {productCount} {productCount === 1 ? 'Product' : 'Products'}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-extrabold text-navy-900 dark:text-white group-hover:text-royal-700 dark:group-hover:text-brand-300 transition-colors">
        {brand.name}
      </h3>

      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
        {brand.shortTagline}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5 flex-1 content-start">
        {brand.productFocus.map((item) => (
          <span
            key={item}
            className="inline-flex items-center rounded-md bg-brand-50 dark:bg-brand-500/15 border border-brand-100 dark:border-brand-500/25 px-2 py-0.5 text-[11px] font-medium text-royal-700 dark:text-brand-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-semibold text-royal-700 dark:text-brand-300">
        <span>View {brand.name} range</span>
        <ArrowRight className="h-4 w-4 text-accent-500 dark:text-accent-400 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
