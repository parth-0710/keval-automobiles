'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X } from 'lucide-react';
import {
  CONSENT_EVENT_NAME,
  getStoredConsent,
  isAnalyticsConfigured,
  setStoredConsent,
} from '@/lib/analytics';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isAnalyticsConfigured()) return;

    const sync = () => {
      setVisible(getStoredConsent() === null);
    };
    sync();

    window.addEventListener(CONSENT_EVENT_NAME, sync);
    return () => window.removeEventListener(CONSENT_EVENT_NAME, sync);
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-40 rounded-2xl bg-navy-950/95 backdrop-blur-md text-slate-200 border border-slate-700/80 shadow-2xl p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent-400">
          <Cookie className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-white">Analytics Cookie Choice</h2>
            <button
              type="button"
              onClick={() => {
                setStoredConsent('declined');
                setVisible(false);
              }}
              aria-label="Decline analytics cookies"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
            With your permission, we use Google Analytics cookies to understand visits and enquiry
            clicks. No personal details are sold or stored.{' '}
            <Link href="/privacy-policy" className="underline text-accent-400 hover:text-accent-300">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStoredConsent('accepted');
                setVisible(false);
              }}
              className="flex-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => {
                setStoredConsent('declined');
                setVisible(false);
              }}
              className="rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
