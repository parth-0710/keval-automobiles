'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';
import { businessInfo } from '@/data/business';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Catalogue' },
  { href: '/brands', label: 'Brands' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(getGeneralEnquiryMessage());

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 dark:bg-navy-900/95 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800'
          : 'bg-white dark:bg-navy-900 border-b border-slate-200/80 dark:border-slate-800'
      }`}
    >
      {/* Top Utility Strip (Desktop) */}
      <div className="hidden lg:block bg-navy-900 dark:bg-navy-950 text-slate-300 text-xs border-b border-transparent dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="truncate">{businessInfo.address.full}</span>
          </div>
          <div className="flex items-center gap-5 shrink-0 tabular-nums">
            <a
              href={formatTelHref(businessInfo.contacts[0].phones[0])}
              onClick={() => trackPhoneClick('header_top_bar', 'primary_line')}
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="h-3.5 w-3.5 text-accent-400" />
              <span>
                {businessInfo.contacts[0].name}: {formatDisplayPhoneWithCode(businessInfo.contacts[0].phones[0])}
              </span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={formatTelHref(businessInfo.contacts[1].phones[0])}
              onClick={() => trackPhoneClick('header_top_bar', 'partner_line')}
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>
                {businessInfo.contacts[1].name}: {formatDisplayPhoneWithCode(businessInfo.contacts[1].phones[0])}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="min-w-0 shrink focus-visible:outline-offset-4"
          aria-label="Keval Automobiles Home"
        >
          <span className="inline-flex dark:hidden">
            <BrandLogo variant="light" />
          </span>
          <span className="hidden dark:inline-flex">
            <BrandLogo variant="dark" />
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  active
                    ? 'text-royal-700 dark:text-brand-300 bg-brand-50 dark:bg-white/10'
                    : 'text-slate-700 dark:text-slate-200 hover:text-royal-700 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <a
            href={formatTelHref(businessInfo.primaryPhone)}
            onClick={() => trackPhoneClick('header_cta', 'primary_line')}
            aria-label={`Call ${formatDisplayPhoneWithCode(businessInfo.primaryPhone)}`}
            title={`Call ${formatDisplayPhoneWithCode(businessInfo.primaryPhone)}`}
            className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-brand-500/60 transition-colors shrink-0"
          >
            <Phone className="h-4 w-4 text-accent-600 dark:text-accent-400" aria-hidden="true" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('header_cta')}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="md:hidden">
            <ThemeToggle />
          </span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('header_mobile_icon')}
            aria-label="WhatsApp Enquiry"
            className="md:hidden inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-whatsapp-600 text-white"
          >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-slate-200 dark:border-slate-700 text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1" aria-label="Mobile navigation">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                    active
                      ? 'bg-brand-50 dark:bg-white/10 text-royal-700 dark:text-brand-300'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={formatTelHref(businessInfo.primaryPhone)}
                onClick={() => trackPhoneClick('mobile_drawer', 'primary_line')}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-navy-900 dark:bg-slate-800 text-white font-semibold text-sm tabular-nums"
              >
                <Phone className="h-4 w-4 text-accent-400" />
                <span>Call {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('mobile_drawer')}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-whatsapp-600 text-white font-semibold text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
