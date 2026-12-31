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
      <p className="text-sm text-slate-600">
        Google Analytics is currently not active on this deployment (no Measurement ID configured).
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        Current analytics preference:{' '}
        <strong className="text-navy-900 capitalize">{choice ?? 'Not yet selected'}</strong>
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
          className="rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
        >
          Decline Analytics
        </button>
        <button
          type="button"
          onClick={() => clearStoredConsent()}
          className="rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
        >
          Reset Choice
        </button>
      </div>
    </div>
  );
}
