import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { businessInfo } from '@/data/business';
import { ContactFormClient } from '@/components/ContactFormClient';
import { TrackedLink } from '@/components/TrackedLink';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { createPageMetadata, getAutoPartsStoreSchema, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us & Shop Location',
  description:
    'Contact Keval Automobiles at Shop-118, First Floor, Atul Commercial Complex, Gondal Road (Opp. Bombay Hotel), Rajkot. Call Keval Trivedi or Jitendra Trivedi, get directions, or enquire on WhatsApp.',
  path: '/contact',
  keywords: [
    'Keval Automobiles contact number',
    'Atul Commercial Complex Gondal Road Rajkot',
    'automobile spare parts shop near me',
    'car spare parts wholesaler Rajkot address',
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={getAutoPartsStoreSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Contact</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <span className="inline-block w-5 h-0.5 bg-accent-400" />
            Get In Touch
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact &amp; Shop Location
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            Call us directly, visit our shop on Gondal Road, Rajkot, or prepare a structured
            wholesale enquiry to send on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Verified Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 border border-accent-100">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-navy-900">Shop Address</h2>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {businessInfo.address.full}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={businessInfo.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white px-3.5 py-2 text-xs font-semibold transition-colors"
                      >
                        <Navigation className="h-3.5 w-3.5 text-accent-400" />
                        <span>Get Directions</span>
                      </a>
                      <a
                        href={businessInfo.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-brand-500 text-navy-900 px-3.5 py-2 text-xs font-semibold transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Google Business Listing</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Direct Contact Numbers</h2>
                {businessInfo.contacts.map((person) => (
                  <div
                    key={person.name}
                    className="rounded-xl border border-slate-200/80 bg-canvas p-4"
                  >
                    <p className="font-bold text-navy-900">{person.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{person.role}</p>
                    <div className="mt-3 space-y-2 tabular-nums">
                      {person.phones.map((phone) => (
                        <div key={phone} className="flex items-center justify-between gap-2">
                          <TrackedLink
                            href={formatTelHref(phone)}
                            tracking={{
                              kind: 'phone',
                              location: 'contact_page_card',
                              phoneNumber: phone,
                            }}
                            className="inline-flex items-center gap-2 text-sm font-bold text-royal-700 hover:text-accent-600 transition-colors"
                          >
                            <Phone className="h-4 w-4 text-accent-600" />
                            <span>{formatDisplayPhoneWithCode(phone)}</span>
                          </TrackedLink>
                          <TrackedLink
                            href={buildWhatsAppUrl(
                              `Hello ${person.name} (${businessInfo.name}), I would like to enquire about wholesale car spare parts.`,
                              phone
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            tracking={{
                              kind: 'whatsapp',
                              location: 'contact_page_person',
                              label: person.name,
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-whatsapp-600/10 hover:bg-whatsapp-600/20 text-whatsapp-600 px-2.5 py-1 text-xs font-bold transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </TrackedLink>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-royal-700 border border-brand-100">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-bold text-navy-900">Business Hours</h2>
                    {businessInfo.hours && businessInfo.hours.length > 0 ? (
                      <>
                        <dl className="mt-3 space-y-1.5 text-sm">
                          {businessInfo.hours.map((entry) => (
                            <div key={entry.day} className="flex justify-between gap-4">
                              <dt className="text-slate-600">{entry.day}</dt>
                              <dd className="font-semibold text-navy-900 tabular-nums">
                                {entry.hours}
                              </dd>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                          *Sunday is listed as 9:00 AM–1:00 AM on Google Maps. Please call before
                          visiting on Sunday to confirm live timings.
                        </p>
                      </>
                    ) : (
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        Please check live timings on our{' '}
                        <a
                          href={businessInfo.googleBusinessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-royal-700 underline hover:text-accent-600"
                        >
                          Google Business listing
                        </a>{' '}
                        or call before visiting.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive WhatsApp Enquiry Builder */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>

          <div className="mt-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900">
                Find Us on Google Maps
              </h2>
              <a
                href={businessInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-royal-700 hover:text-accent-600 transition-colors"
              >
                <Navigation className="h-4 w-4" />
                <span>Open Directions in Google Maps</span>
              </a>
            </div>
            <div className="h-[380px] sm:h-[440px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100">
              <iframe
                title="Google Map — Keval Automobiles, Atul Commercial Complex, Gondal Road, Rajkot"
                src={businessInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
