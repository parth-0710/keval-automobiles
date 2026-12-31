import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you requested does not exist on the Keval Automobiles website.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-600 dark:text-accent-400">Error 404</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-navy-900 dark:text-white">Page Not Found</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
        The page you are looking for may have moved or does not exist. Return home or browse our
        car spare parts catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 dark:bg-brand-600 hover:bg-navy-800 dark:hover:bg-brand-500 text-white px-5 py-3 text-sm font-bold transition-colors"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-brand-500 px-5 py-3 text-sm font-semibold text-navy-900 dark:text-slate-100 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Browse Catalogue</span>
        </Link>
      </div>
    </div>
  );
}
