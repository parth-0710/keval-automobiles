import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import heroParts from '@/assets/hero-parts.jpg';
import { businessInfo } from '@/data/business';
import { categories } from '@/data/categories';
import { SectionHeading } from '@/components/SectionHeading';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About Us — Car Spare Parts Wholesaler in Rajkot',
  description:
    'Learn about Keval Automobiles, an automobile spare parts wholesaler and car spare parts dealer at Atul Commercial Complex, Gondal Road, Rajkot.',
  path: '/about',
  keywords: [
    'about Keval Automobiles',
    'automobile spare parts wholesaler Rajkot',
    'car spare parts dealer Gondal Road',
    'wholesale automobile parts Gujarat',
  ],
});

const values = [
  {
    icon: ShieldCheck,
    title: 'Part Verification First',
    description:
      'We focus on clear communication around vehicle make, model, variant, and part references so buyers receive the right fitment information before ordering.',
  },
  {
    icon: Handshake,
    title: 'Transparent Wholesale Trade',
    description:
      'Direct contact with Keval Trivedi and Jitendra Trivedi keeps quotes, availability checks, and repeat wholesale ordering straightforward.',
  },
  {
    icon: Layers,
    title: 'Multi-Category Coverage',
    description:
      'From routine service filters and brake pads to clutch assemblies, suspension parts, electricals, cooling, and body spares — enquire across categories in one place.',
  },
  {
    icon: MessageCircle,
    title: 'Practical Digital Enquiry',
    description:
      'Skip long forms. Send part names, numbers, or photos straight through WhatsApp or call us directly during business hours.',
  },
];

const buyerGroups = [
  {
    icon: Building2,
    title: 'Spare Parts Retailers & Dealers',
    text: 'Counter-ready wholesale sourcing for shops replenishing fast-moving passenger car spare parts.',
  },
  {
    icon: Wrench,
    title: 'Garages, Workshops & Mechanics',
    text: 'Reliable part enquiry support for periodic maintenance, mechanical repairs, and overhaul jobs.',
  },
  {
    icon: CheckCircle2,
    title: 'Bulk & Repeat Trade Buyers',
    text: 'Simple direct-desk coordination for recurring wholesale orders and multi-category requirement lists.',
  },
];

export default function AboutPage() {
  const whatsappHref = buildWhatsAppUrl(getGeneralEnquiryMessage());

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-14 sm:py-20">
        <div className="absolute inset-0">
          <Image
            src={heroParts}
            alt="Automotive spare parts assortment at Keval Automobiles"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
              <span className="inline-block w-5 h-0.5 bg-accent-400" />
              About Our Business
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              About {businessInfo.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {businessInfo.tagline}. Operating from Atul Commercial Complex on Gondal Road,
              Rajkot, we supply wholesale automotive spare parts to trade buyers with direct,
              reliable service.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0B1224] border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed">
              <SectionHeading
                eyebrow="Who We Are"
                title="Dedicated Wholesale Car Spare Parts Supplier in Rajkot"
              />
              <p>
                <strong className="text-navy-900 dark:text-white">{businessInfo.name}</strong> is an automobile
                spare parts wholesale business situated at{' '}
                <strong className="text-navy-900 dark:text-white">
                  {businessInfo.address.full.replace(/\.$/, '')}
                </strong>{' '}
                &mdash; in the Gondal Road commercial corridor serving Rajkot&apos;s automotive
                trade.
              </p>
              <p>
                We built this website to make it simple for retailers, garages, workshops,
                mechanics, and wholesale buyers to explore the spare part categories we handle,
                reference common parts, and reach our counter immediately through phone call or
                WhatsApp.
              </p>
              <p>
                Because live stock, brand choices, and exact fitment vary by car make, model, and
                variant, every enquiry is handled directly by our contacts — ensuring you get
                accurate information before confirming an order.
              </p>
            </div>

            {/* Verified Business Card Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-8 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-400">
                  Verified Business Details
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">{businessInfo.name}</h2>
                <p className="mt-1 text-sm text-slate-300">{businessInfo.tagline}</p>

                <div className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-accent-400 shrink-0 mt-1" />
                    <span className="text-slate-200 leading-relaxed">
                      {businessInfo.address.full}
                    </span>
                  </div>

                  {businessInfo.contacts.map((person) => (
                    <div key={person.name} className="space-y-1.5">
                      <p className="font-bold text-white">{person.name}</p>
                      <div className="flex flex-wrap gap-2 tabular-nums">
                        {person.phones.map((phone) => (
                          <TrackedLink
                            key={phone}
                            href={formatTelHref(phone)}
                            tracking={{ kind: 'phone', location: 'about_card', contactSlot: 'business_line' }}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                          >
                            <Phone className="h-3.5 w-3.5 text-accent-400" />
                            <span>{formatDisplayPhoneWithCode(phone)}</span>
                          </TrackedLink>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <TrackedLink
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  tracking={{ kind: 'whatsapp', location: 'about_card' }}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Start WhatsApp Enquiry</span>
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-canvas dark:bg-[#080E1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Commitment"
            title="How We Support Our Wholesale Buyers"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-500/15 text-accent-600 dark:text-accent-400 border border-accent-100 dark:border-accent-500/25">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve & Category Scope */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0B1224] border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Wholesale Focus"
                title="Who We Work With"
                description="Our supply process is designed for repeat trade customers who value clarity, speed, and dependable communication."
              />
              <div className="mt-8 space-y-4">
                {buyerGroups.map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-canvas dark:bg-navy-900 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-500/15 text-royal-700 dark:text-brand-300 border border-brand-100 dark:border-brand-500/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-900 dark:text-white">{title}</h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Supply Scope"
                title="Categories We Cover"
                description="Enquire across our seven organized four-wheeler spare parts categories."
              />
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-500 bg-white dark:bg-navy-900 px-4 py-3.5 text-sm font-semibold text-navy-900 dark:text-slate-100 hover:text-royal-700 dark:hover:text-brand-300 transition-colors"
                  >
                    <span>{cat.name}</span>
                    <ArrowRight className="h-4 w-4 text-accent-500 dark:text-accent-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
