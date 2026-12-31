import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { verifiedBrands } from '@/data/brands';
import { businessInfo } from '@/data/business';
import { SectionHeading } from '@/components/SectionHeading';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Brands We Deal In',
  description:
    'Verified automotive spare parts brands shown in Keval Automobiles shop photos (UNO MINDA, ROKI). Enquire on WhatsApp for brand-specific availability and wholesale pricing in Rajkot.',
  path: '/brands',
  keywords: [
    'UNO MINDA filters Rajkot',
    'ROKI air filters wholesale',
    'car spare parts brands Rajkot',
    'Keval Automobiles brands',
  ],
});

export default function BrandsPage() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${businessInfo.name}, please confirm which automotive spare parts brands you currently supply in wholesale.`
  );

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Brands', path: '/brands' },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Brands</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <span className="inline-block w-5 h-0.5 bg-accent-400" />
            Verified Brands
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Brands We Deal In
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            To maintain strict accuracy, Keval Automobiles lists only automotive brands that are
            explicitly confirmed by the business.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-canvas dark:bg-[#080E1D] min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {verifiedBrands.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Observed in Shop Gallery"
                title="Brands Shown on Our Google Profile"
                description="These brands appear directly in owner-uploaded photos on the Keval Automobiles Google Business Profile. Contact us directly to confirm all other brands currently supplied in wholesale."
              />
              <div
                className={`mt-10 grid grid-cols-1 gap-6 ${
                  verifiedBrands.length <= 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {verifiedBrands.map((brand) => (
                  <div
                    key={brand.id}
                    className="rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="inline-flex items-center rounded-lg bg-brand-50 dark:bg-brand-500/15 border border-brand-100 dark:border-brand-500/30 px-3 py-1.5 text-sm font-bold text-royal-700 dark:text-brand-300 mb-4">
                        {brand.category}
                      </div>
                      <h2 className="text-xl font-extrabold text-navy-900 dark:text-white">{brand.name}</h2>
                      {brand.description && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {brand.description}
                        </p>
                      )}
                    </div>
                    <TrackedLink
                      href={buildWhatsAppUrl(
                        `Hello ${businessInfo.name}, I would like to enquire about wholesale availability for ${brand.name} spare parts.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      tracking={{ kind: 'whatsapp', location: 'brands_card', label: brand.name }}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-whatsapp-600 dark:text-whatsapp-400 hover:text-whatsapp-500 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enquire for {brand.name}</span>
                    </TrackedLink>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-3xl mx-auto rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-12 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-500/15 text-royal-700 dark:text-brand-300 border border-brand-100 dark:border-brand-500/25">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">
                Confirmed Brand List Pending Business Update
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                We do not display unverified brand logos or claim unauthorized dealerships. Once
                Keval Automobiles confirms the exact OEM and aftermarket brands carried in stock,
                they will be published right here.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <TrackedLink
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  tracking={{ kind: 'whatsapp', location: 'brands_empty_cta' }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-6 py-3.5 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask Brand Availability on WhatsApp</span>
                </TrackedLink>
                <TrackedLink
                  href={formatTelHref(businessInfo.primaryPhone)}
                  tracking={{
                    kind: 'phone',
                    location: 'brands_empty_cta',
                    phoneNumber: businessInfo.primaryPhone,
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white px-6 py-3.5 text-sm font-bold transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-accent-400" />
                  <span>Call {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}</span>
                </TrackedLink>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 hover:text-accent-600 transition-colors"
                >
                  <span>Browse spare parts categories</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          <div className="mt-12 rounded-2xl bg-navy-900 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Send Your Requirement List Directly</h3>
              <p className="mt-1 text-sm text-slate-300">
                Share vehicle model, year, and part numbers on WhatsApp for wholesale pricing.
              </p>
            </div>
            <TrackedLink
              href={buildWhatsAppUrl(getGeneralEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              tracking={{ kind: 'whatsapp', location: 'brands_bottom_banner' }}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white px-5 py-3 text-sm font-bold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open WhatsApp</span>
            </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
