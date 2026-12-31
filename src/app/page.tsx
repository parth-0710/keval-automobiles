import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import heroParts from '@/assets/hero-parts.jpg';
import { businessInfo } from '@/data/business';
import { categories } from '@/data/categories';
import { featuredProducts, products } from '@/data/products';
import { verifiedBrands } from '@/data/brands';
import { CategoryCard } from '@/components/CategoryCard';
import { ProductCard } from '@/components/ProductCard';
import { SectionHeading } from '@/components/SectionHeading';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getAutoPartsStoreSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: `${businessInfo.name} | ${businessInfo.tagline} in Rajkot`,
  description:
    'Automobile spare parts wholesaler and car spare parts supplier at Shop-118, First Floor, Atul Commercial Complex, Gondal Road (Opp. Bombay Hotel), Rajkot. Call or WhatsApp for wholesale pricing.',
  path: '/',
  keywords: [
    'automobile spare parts wholesaler',
    'car spare parts supplier Rajkot',
    'wholesale automobile parts',
    'car spare parts dealer Gondal Road',
    'automobile spare parts shop near me',
    'Keval Automobiles Rajkot',
  ],
});

const whyChooseUs = [
  {
    icon: Layers,
    title: 'Wide Spare Parts Range',
    description:
      'Enquire across engine, brake, clutch, suspension, electrical, cooling, filter, body, and accessory categories from one wholesale counter.',
  },
  {
    icon: Users,
    title: 'Direct Owner Communication',
    description:
      'Speak directly with Keval Trivedi or Jitendra Trivedi for part compatibility checks, wholesale rates, and bulk order availability.',
  },
  {
    icon: MessageCircle,
    title: 'Fast WhatsApp Enquiries',
    description:
      'Share car model details, part photos, or part numbers on WhatsApp to confirm pricing and availability quickly without waiting.',
  },
  {
    icon: MapPin,
    title: 'Gondal Road Auto Hub',
    description:
      'Conveniently located at Shop-118, First Floor, Atul Commercial Complex on Gondal Road, Rajkot — easily accessible for trade pickups.',
  },
];

const audienceTags = [
  { icon: Building2, label: 'Spare Parts Retailers' },
  { icon: Wrench, label: 'Multi-Brand Garages' },
  { icon: ShieldCheck, label: 'Independent Mechanics' },
  { icon: Truck, label: 'Fleet & Wholesale Buyers' },
];

export default function HomePage() {
  const generalWhatsApp = buildWhatsAppUrl(getGeneralEnquiryMessage());

  const categoryCounts = categories.reduce<Record<string, number>>((acc, cat) => {
    acc[cat.id] = products.filter((p) => p.category === cat.id).length;
    return acc;
  }, {});

  return (
    <>
      <JsonLd data={getAutoPartsStoreSchema()} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={heroParts}
            alt="Precision automotive spare parts including brake rotor, piston, pulleys, oil filter, and alternator"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-xs px-3.5 py-1.5 text-xs font-semibold text-slate-100">
              <MapPin className="h-3.5 w-3.5 text-accent-400" />
              <span>Atul Commercial Complex · Gondal Road, Rajkot</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-white">
              Keval Automobiles
              <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-accent-400">
                {businessInfo.tagline}
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Dependable wholesale car spare parts supply for retailers, garages, workshops,
              mechanics, and trade buyers in Rajkot and across the region. Share your part
              requirement directly by call or WhatsApp for quick pricing and availability.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-3">
              <TrackedLink
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                tracking={{ kind: 'whatsapp', location: 'hero_cta' }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3.5 text-sm sm:text-[15px] font-bold shadow-lg shadow-navy-950/30 transition-all whitespace-nowrap"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>WhatsApp Wholesale Enquiry</span>
              </TrackedLink>

              <TrackedLink
                href={formatTelHref(businessInfo.primaryPhone)}
                tracking={{
                  kind: 'phone',
                  location: 'hero_cta',
                  phoneNumber: businessInfo.primaryPhone,
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-slate-100 text-navy-950 px-5 py-3.5 text-sm sm:text-[15px] font-bold transition-all tabular-nums whitespace-nowrap"
              >
                <Phone className="h-5 w-5 shrink-0 text-accent-600" />
                <span>Call {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}</span>
              </TrackedLink>

              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white px-5 py-3.5 text-sm sm:text-[15px] font-semibold transition-all whitespace-nowrap"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent-400" />
              </Link>
            </div>
          </div>

          {/* Grounded Verified Trade Strip */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {audienceTags.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/15 text-accent-400">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold text-slate-100 leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="py-16 sm:py-20 lg:py-24 bg-canvas dark:bg-[#080E1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Product Categories"
            title="Complete Car Spare Parts Range"
            description="Explore our nine core wholesale automotive spare part categories. Select any category to view representative sample items and request live pricing."
            action={
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
              >
                <span>View full catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* FEATURED / SAMPLE PRODUCTS */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0B1224] border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Enquiry Showcase"
            title="Popular Spare Parts Enquiries"
            description="Commonly requested wholesale items for passenger cars. Every card includes one-click WhatsApp pricing enquiry with the product reference pre-filled."
            action={
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-brand-500 px-4 py-2.5 text-sm font-semibold text-navy-900 dark:text-slate-100 hover:text-royal-700 dark:hover:text-white transition-colors"
              >
                <span>Search all parts</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-6 rounded-lg border border-brand-100 dark:border-brand-500/30 bg-brand-50/70 dark:bg-brand-500/10 px-4 py-3 text-xs sm:text-sm text-royal-700 dark:text-slate-200 flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" />
            <p>
              <strong>Sample Catalogue Notice:</strong> Items below are representative examples to
              make enquiries easier. Contact Keval Automobiles directly to confirm exact brand
              options, fitment, live stock, and wholesale pricing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} source="home_featured" />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-20 lg:py-24 bg-canvas dark:bg-[#080E1D] bg-light-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why Keval Automobiles"
            title="Built for Retailers, Garages & Mechanics"
            description="Straightforward wholesale spare parts sourcing with direct communication and verified local presence in Rajkot."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-500/15 text-royal-700 dark:text-brand-300 border border-brand-100 dark:border-brand-500/25">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS SECTION (Strictly Verified Only) */}
      <section className="py-16 sm:py-20 bg-navy-900 text-white bg-tech-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {verifiedBrands.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Verified from Shop Profile"
                title="Brands Shown in Our Shop Gallery"
                description="Brands directly visible in owner-uploaded photos on Keval Automobiles' Google Business Profile. Enquire on WhatsApp for additional brands and OEM part numbers."
                theme="dark"
                align="center"
              />
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
                {verifiedBrands.map((brand) => (
                  <div
                    key={brand.id}
                    className="rounded-xl bg-white/5 border border-white/15 px-6 py-7 text-center hover:bg-white/10 transition-colors"
                  >
                    <p className="font-display font-extrabold text-2xl tracking-tight text-white">
                      {brand.name}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-accent-400">
                      {brand.category}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <TrackedLink
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  tracking={{ kind: 'whatsapp', location: 'home_brands_section' }}
                  className="inline-flex items-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask About Other Brands</span>
                </TrackedLink>
                <Link
                  href="/brands"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 hover:border-white/50 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>View Brands Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </>
          ) : (
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
                  <span className="inline-block w-5 h-0.5 bg-accent-400" />
                  Brands &amp; Availability
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Looking for a Specific Brand or OEM Part Number?
                </h2>
                <p className="mt-3 text-slate-300 leading-relaxed">
                  We publish only brands explicitly confirmed by our shop. Tell us your car make,
                  model, or preferred brand on WhatsApp or call us directly to check what we
                  currently supply in wholesale.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <TrackedLink
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  tracking={{ kind: 'whatsapp', location: 'home_brands_empty' }}
                  className="inline-flex items-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Check Brand Availability</span>
                </TrackedLink>
                <Link
                  href="/brands"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 hover:border-white/50 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Brands Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* VERIFIED GOOGLE REVIEW HIGHLIGHT */}
      {businessInfo.verifiedReviews && businessInfo.verifiedReviews.length > 0 && (
        <section className="py-12 sm:py-14 bg-brand-50/70 dark:bg-[#0D162B] border-b border-brand-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center justify-center rounded-xl bg-white dark:bg-navy-900 border border-brand-100 dark:border-slate-700 px-4 py-3 shadow-xs shrink-0">
                  <span className="font-display text-2xl font-extrabold text-navy-900 dark:text-white tabular-nums">
                    {businessInfo.googleRating?.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5 mt-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {businessInfo.googleReviewCount} Google review
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-royal-700 dark:text-brand-300">
                    Verified Google Review
                  </p>
                  <blockquote className="mt-1 text-lg sm:text-xl font-bold text-navy-900 dark:text-white">
                    &ldquo;{businessInfo.verifiedReviews[0].text}&rdquo;
                  </blockquote>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    &mdash; {businessInfo.verifiedReviews[0].author}
                  </p>
                </div>
              </div>
              <a
                href={businessInfo.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-brand-500 px-4 py-2.5 text-sm font-semibold text-navy-900 dark:text-slate-100 transition-colors"
              >
                <span>View on Google</span>
                <ExternalLink className="h-4 w-4 text-brand-600 dark:text-brand-300" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT & LOCATION SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B1224]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <SectionHeading
                  eyebrow="Visit Our Shop"
                  title="Contact Keval Automobiles"
                  description="Reach our wholesale desk on Gondal Road, Rajkot for bulk orders, part lookup, and pricing enquiries."
                />

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 dark:bg-accent-500/15 text-accent-600 dark:text-accent-400 border border-accent-100 dark:border-accent-500/25">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy-900 dark:text-white">Shop Address</h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {businessInfo.address.full}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-3">
                        <a
                          href={businessInfo.googleMapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                        >
                          <Navigation className="h-3.5 w-3.5" />
                          <span>Get Directions</span>
                        </a>
                        <a
                          href={businessInfo.googleBusinessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Google Business Profile</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-2">
                    {businessInfo.contacts.map((person) => (
                      <div
                        key={person.name}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-canvas dark:bg-navy-900 p-4"
                      >
                        <p className="text-sm font-bold text-navy-900 dark:text-white">{person.name}</p>
                        <div className="mt-2 flex flex-wrap gap-2 tabular-nums">
                          {person.phones.map((phone) => (
                            <TrackedLink
                              key={phone}
                              href={formatTelHref(phone)}
                              tracking={{
                                kind: 'phone',
                                location: 'home_contact_card',
                                phoneNumber: phone,
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-500 px-3 py-1.5 text-xs font-semibold text-navy-900 dark:text-slate-100 transition-colors"
                            >
                              <Phone className="h-3.5 w-3.5 text-accent-600 dark:text-accent-400" />
                              <span>{formatDisplayPhoneWithCode(phone)}</span>
                            </TrackedLink>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <TrackedLink
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  tracking={{ kind: 'whatsapp', location: 'home_contact_section' }}
                  className="inline-flex items-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send WhatsApp Message</span>
                </TrackedLink>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-brand-500 px-5 py-3 text-sm font-semibold text-navy-900 dark:text-slate-100 transition-colors"
                >
                  <span>Open Enquiry Form</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-100 dark:bg-slate-900">
                <iframe
                  title="Keval Automobiles Location Map — Atul Commercial Complex, Gondal Road, Rajkot"
                  src={businessInfo.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '340px' }}
                  className="dark:brightness-90 dark:contrast-105"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
