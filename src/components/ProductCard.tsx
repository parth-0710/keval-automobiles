import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { ProductItem } from '@/types';
import { categoriesById } from '@/data/categories';
import { buildWhatsAppUrl, getProductEnquiryMessage } from '@/lib/whatsapp';
import { TrackedLink } from './TrackedLink';

interface ProductCardProps {
  product: ProductItem;
  source?: string;
}

export function ProductCard({ product, source = 'product_card' }: ProductCardProps) {
  const category = categoriesById[product.category];
  const whatsappUrl = buildWhatsAppUrl(getProductEnquiryMessage(product.name, product.sku));

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200">
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-studio dark:bg-slate-800"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-md bg-white/95 dark:bg-navy-900/90 backdrop-blur-xs border border-slate-200/80 dark:border-slate-700 px-2.5 py-1 text-[11px] font-bold text-royal-700 dark:text-brand-300">
          {category?.shortName ?? product.category}
        </span>
        {product.isSampleData && (
          <span className="absolute bottom-2.5 right-2.5 rounded bg-navy-900/75 px-2 py-0.5 text-[10px] font-medium text-slate-100 uppercase tracking-wide">
            Sample Item
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-300 uppercase tracking-wider tabular-nums">
          <span className="whitespace-nowrap">Ref: {product.sku}</span>
          <span className="whitespace-nowrap">{product.unitLabel}</span>
        </div>

        <Link href={`/products/${product.id}`} className="mt-2 block">
          <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-royal-700 dark:group-hover:text-brand-300 transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <TrackedLink
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tracking={{
              kind: 'product_enquiry',
              sku: product.sku,
              productName: product.name,
              source,
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Enquire Price</span>
          </TrackedLink>
          <Link
            href={`/products/${product.id}`}
            aria-label={`View details for ${product.name}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-white/5 text-navy-900 dark:text-slate-100 px-3 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
