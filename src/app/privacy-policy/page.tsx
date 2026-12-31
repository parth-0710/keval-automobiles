import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { businessInfo } from '@/data/business';
import { ConsentPreferencesButton } from '@/components/ConsentPreferencesButton';
import { JsonLd } from '@/components/JsonLd';
import { formatDisplayPhoneWithCode, formatTelHref } from '@/lib/format';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy & Cookie Preferences',
  description:
    'Privacy policy and cookie consent information for the Keval Automobiles website, including WhatsApp enquiries, Google Maps embeds, and optional Google Analytics 4.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />

      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Privacy Policy</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <ShieldCheck className="h-4 w-4" />
            <span>Privacy &amp; Cookies</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            How {businessInfo.name} handles visitor privacy, optional analytics cookies, and
            external links such as WhatsApp and Google Maps.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas dark:bg-[#080E1D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-2">
                1. No Backend Storage or Personal Accounts
              </h2>
              <p>
                This website is a frontend informational catalogue for{' '}
                <strong className="text-navy-900 dark:text-white">{businessInfo.name}</strong>. We do not maintain
                user accounts, databases, or payment processing on this website. The wholesale
                enquiry form on the Contact page only prepares a pre-filled WhatsApp message inside
                your browser — nothing you type is submitted to or stored on any website server.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-2">
                2. Optional Analytics Cookies (Google Analytics 4)
              </h2>
              <p>
                When configured with a Measurement ID, this website uses Google Analytics 4 solely
                to understand aggregate traffic and button interactions (such as WhatsApp, phone,
                and product enquiry clicks). Analytics cookies are{' '}
                <strong className="text-navy-900 dark:text-white">disabled by default</strong> until you choose
                &ldquo;Accept Analytics&rdquo; on our cookie notice. IP anonymization is enabled,
                and advertising storage/signals remain disabled.
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-canvas dark:bg-[#162036] p-4">
                <h3 className="text-sm font-bold text-navy-900 dark:text-white mb-2">Manage Your Cookie Choice</h3>
                <ConsentPreferencesButton />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-2">
                3. Local Storage Usage
              </h2>
              <p>
                We store only non-sensitive browser preferences in local storage: your analytics
                consent choice (<code>accepted</code> or <code>declined</code>) and your light/dark
                theme preference (<code>light</code> or <code>dark</code>). No personal or enquiry
                data is written to local storage.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-2">
                4. Third-Party Services &amp; External Links
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-navy-900 dark:text-white">WhatsApp:</strong> Clicking WhatsApp enquiry
                  links opens WhatsApp directly and is governed by WhatsApp&apos;s own privacy
                  policy.
                </li>
                <li>
                  <strong className="text-navy-900 dark:text-white">Google Maps:</strong> Embedded maps and
                  directions links load from Google and follow Google&apos;s privacy policy.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-2">5. Contact Information</h2>
              <p>
                For any questions about this website or your enquiry, contact{' '}
                <strong className="text-navy-900 dark:text-white">{businessInfo.name}</strong> at{' '}
                {businessInfo.address.full} or call{' '}
                <a
                  href={formatTelHref(businessInfo.primaryPhone)}
                  className="font-semibold text-royal-700 dark:text-brand-300 hover:text-accent-600 dark:hover:text-accent-400 underline tabular-nums"
                >
                  {formatDisplayPhoneWithCode(businessInfo.primaryPhone)}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
