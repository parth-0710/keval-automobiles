import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Keval Automobiles"
        description="The page you requested does not exist on the Keval Automobiles website."
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-600">Error 404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-navy-900">Page Not Found</h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          The page you are looking for may have moved or does not exist. Return home or browse our
          car spare parts catalogue.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white px-5 py-3 text-sm font-bold transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 hover:border-brand-500 px-5 py-3 text-sm font-semibold text-navy-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Browse Catalogue</span>
          </Link>
        </div>
      </div>
    </>
  );
}
