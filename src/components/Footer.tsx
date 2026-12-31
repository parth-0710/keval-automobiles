import Link from 'next/link';
import { ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { TrackedLink } from './TrackedLink';
import { businessInfo } from '@/data/business';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Spare Parts Catalogue' },
  { href: '/brands', label: 'Brands' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact & Location' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

const categoryShortcuts = [
  { href: '/categories/suspension-steering', label: 'Suspension & Steering' },
  { href: '/categories/engine-cooling', label: 'Engine & Cooling System' },
  { href: '/categories/clutch-transmission', label: 'Clutch & Transmission' },
  { href: '/categories/brake-system', label: 'Braking System' },
  { href: '/categories/electrical-ignition', label: 'Electrical & Ignition' },
  { href: '/categories/wheel-bearings', label: 'Wheel Bearings' },
  { href: '/categories/wiper-visibility', label: 'Wiper & Visibility' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-24 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="Keval Automobiles Home" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Wholesale supplier for all car&apos;s spare parts in Rajkot, serving automobile
              spare parts retailers, garages, workshops, mechanics, and wholesale buyers.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <TrackedLink
                href={buildWhatsAppUrl(getGeneralEnquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                tracking={{ kind: 'whatsapp', location: 'footer_cta' }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Now</span>
              </TrackedLink>
              <a
                href={businessInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-semibold transition-colors"
              >
                <Navigation className="h-4 w-4 text-accent-400" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Spare Parts Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categoryShortcuts.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Verified Contact
            </h3>

            <div className="flex items-start gap-3 text-sm text-slate-300">
              <MapPin className="h-4 w-4 text-accent-400 shrink-0 mt-1" />
              <div>
                <p className="leading-relaxed">{businessInfo.address.full}</p>
                <a
                  href={businessInfo.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-300 hover:text-accent-400 transition-colors"
                >
                  <span>View on Google Business</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {businessInfo.contacts.map((person) => (
                <div key={person.name} className="text-sm">
                  <p className="font-semibold text-white">{person.name}</p>
                  <div className="mt-1 space-y-1 tabular-nums">
                    {person.phones.map((phone) => (
                      <TrackedLink
                        key={phone}
                        href={formatTelHref(phone)}
                        tracking={{ kind: 'phone', location: 'footer_contact', contactSlot: 'business_line' }}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-accent-400" />
                        <span>{formatDisplayPhoneWithCode(phone)}</span>
                      </TrackedLink>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 sm:pr-48">
          <p>&copy; {year} {businessInfo.name}. All rights reserved.</p>
          <p>
            Product images are illustrative where unbranded. Confirm availability, fitment, and
            wholesale pricing directly via call or WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
