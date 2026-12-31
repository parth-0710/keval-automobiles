'use client';

import { Suspense, useEffect, useState } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  CONSENT_EVENT_NAME,
  GA_MEASUREMENT_ID,
  getStoredConsent,
  isAnalyticsConfigured,
  trackPageView,
} from '@/lib/analytics';

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [consentGranted, setConsentGranted] = useState(false);

  useEffect(() => {
    setConsentGranted(getStoredConsent() === 'accepted');

    const handleConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<string | null>).detail;
      setConsentGranted(detail === 'accepted');
    };
    window.addEventListener(CONSENT_EVENT_NAME, handleConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT_NAME, handleConsentChange);
  }, []);

  useEffect(() => {
    if (!consentGranted || !pathname) return;
    const query = searchParams?.toString();
    const path = query ? `${pathname}?${query}` : pathname;
    trackPageView(path);
  }, [consentGranted, pathname, searchParams]);

  return null;
}

export function GoogleAnalytics() {
  const [scriptReady, setScriptReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!isAnalyticsConfigured()) return;

    const evaluate = () => {
      if (getStoredConsent() === 'accepted') {
        setShouldLoad(true);
      }
    };
    evaluate();

    window.addEventListener(CONSENT_EVENT_NAME, evaluate);
    return () => window.removeEventListener(CONSENT_EVENT_NAME, evaluate);
  }, []);

  useEffect(() => {
    if (!scriptReady || !shouldLoad) return;
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
    const query = window.location.search.replace(/^\?/, '');
    const path = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    trackPageView(path);
  }, [scriptReady, shouldLoad]);

  if (!isAnalyticsConfigured() || !shouldLoad) {
    return null;
  }

  return (
    <>
      <Script
        id="ga4-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false, anonymize_ip: true });
        `}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}
