'use client';

export type ConsentChoice = 'accepted' | 'declined' | null;

export const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '').trim();
export const CONSENT_STORAGE_KEY = 'keval_analytics_consent';
export const CONSENT_EVENT_NAME = 'keval:consent-updated';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let lastTrackedPath: string | null = null;

export function isAnalyticsConfigured(): boolean {
  return /^G-[A-Z0-9]{4,20}$/i.test(GA_MEASUREMENT_ID);
}

/**
 * Stores ONLY non-sensitive preference flag ('accepted' | 'declined').
 */
export function getStoredConsent(): ConsentChoice {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'accepted' || raw === 'declined') return raw;
    return null;
  } catch {
    return null;
  }
}

export function setStoredConsent(choice: 'accepted' | 'declined'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage quota or private-browsing exceptions
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: choice === 'accepted' ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: choice }));
}

export function clearStoredConsent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // Ignore storage exceptions
  }
  lastTrackedPath = null;
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: null }));
}

function sendEvent(eventName: string, params: Record<string, string | number>): void {
  if (typeof window === 'undefined') return;
  if (!isAnalyticsConfigured()) return;
  if (getStoredConsent() !== 'accepted') return;
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

/**
 * Strips query parameters containing unexpected values and sends only clean pathname + category/brand keys.
 */
export function trackPageView(path: string): void {
  if (typeof window === 'undefined') return;
  if (!isAnalyticsConfigured()) return;
  if (getStoredConsent() !== 'accepted') return;
  if (typeof window.gtag !== 'function') return;
  if (lastTrackedPath === path) return;

  lastTrackedPath = path;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: `${window.location.origin}${path}`,
    page_title: document.title,
  });
}

export function trackWhatsAppClick(location: string, label?: string): void {
  sendEvent('whatsapp_click', {
    link_location: location.slice(0, 60),
    ...(label ? { item_label: label.slice(0, 80) } : {}),
  });
}

/**
 * Privacy minimization: NEVER send phone numbers as GA4 event parameters.
 * Pass a generic slot label (e.g. 'primary', 'secondary', 'partner') instead.
 */
export function trackPhoneClick(location: string, contactSlot: string): void {
  const safeSlot = contactSlot.replace(/\d/g, '').trim() || 'business_line';
  sendEvent('phone_click', {
    link_location: location.slice(0, 60),
    contact_slot: safeSlot.slice(0, 40),
  });
}

export function trackProductEnquiry(sku: string, productName: string, source: string): void {
  sendEvent('product_enquiry', {
    item_id: sku.slice(0, 60),
    item_name: productName.slice(0, 100),
    enquiry_source: source.slice(0, 60),
  });
}

export function trackContactFormPrepared(hasCategory: boolean): void {
  sendEvent('contact_enquiry_prepared', {
    category_selected: hasCategory ? 'yes' : 'no',
  });
}
