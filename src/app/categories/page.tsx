import type { Metadata } from 'next';
import Link from 'next/link';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { CategoryCard } from '@/components/CategoryCard';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Spare Parts Categories',
  description:
    'Explore all 7 wholesale four-wheeler spare parts categories at Keval Automobiles: Suspension & Steering, Engine & Cooling, Clutch & Transmission, Braking System, Electrical & Ignition, Wheel Bearings, and Wiper & Visibility.',
  path: '/categories',
});

export default function CategoriesPage() {
  const categoryCounts = categories.reduce<Record<string, number>>((acc, cat) => {
    acc[cat.id] = products.filter((p) => p.category === cat.id).length;
    return acc;
  }, {});

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Categories</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <span className="inline-block w-5 h-0.5 bg-accent-400" />
            Four-Wheeler Product Range
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Spare Parts Categories
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            Browse our organized wholesale product categories and jump straight to the brands and
            components supplied in each group.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas dark:bg-[#080E1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                count={categoryCounts[category.id]}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
