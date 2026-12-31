'use client';

import { useEffect, useState } from 'react';
import {
  clearStoredConsent,
  CONSENT_EVENT_NAME,
  getStoredConsent,
  isAnalyticsConfigured,
  setStoredConsent,
  type ConsentChoice,
} from '@/lib/analytics';

export function ConsentPreferencesButton() {
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    setConfigured(isAnalyticsConfigured());
    setChoice(getStoredConsent());

    const sync = () => setChoice(getStoredConsent());
    window.addEventListener(CONSENT_EVENT_NAME, sync);
    return () => window.removeEventListener(CONSENT_EVENT_NAME, sync);
  }, []);

  if (!configured) {
    return (
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Google Analytics is currently not active on this deployment (no Measurement ID configured).
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Current analytics preference:{' '}
        <strong className="text-navy-900 dark:text-white capitalize">{choice ?? 'Not yet selected'}</strong>
      </p>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setStoredConsent('accepted')}
          className="rounded-lg bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
        >
          Allow Analytics
        </button>
        <button
          type="button"
          onClick={() => setStoredConsent('declined')}
          className="rounded-lg border border-slate-300 dark:border-slate-700 hover:border-navy-900 dark:hover:border-slate-400 text-navy-900 dark:text-slate-100 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
        >
          Decline Analytics
        </button>
        <button
          type="button"
          onClick={() => clearStoredConsent()}
          className="rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
        >
          Reset Choice
        </button>
      </div>
    </div>
  );
}
