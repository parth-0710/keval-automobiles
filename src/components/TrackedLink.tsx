'use client';

import type { AnchorHTMLAttributes, ReactNode } from 'react';
import {
  trackPhoneClick,
  trackProductEnquiry,
  trackWhatsAppClick,
} from '@/lib/analytics';

type TrackingMeta =
  | { kind: 'whatsapp'; location: string; label?: string }
  | { kind: 'phone'; location: string; contactSlot?: string }
  | { kind: 'product_enquiry'; sku: string; productName: string; source: string };

interface TrackedLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick'> {
  tracking: TrackingMeta;
  children: ReactNode;
}

export function TrackedLink({ tracking, children, ...props }: TrackedLinkProps) {
  const handleClick = () => {
    switch (tracking.kind) {
      case 'whatsapp':
        trackWhatsAppClick(tracking.location, tracking.label);
        break;
      case 'phone':
        // Never forward raw phone numbers to GA4 — log only a non-PII slot identifier.
        trackPhoneClick(tracking.location, tracking.contactSlot ?? 'business_line');
        break;
      case 'product_enquiry':
        trackProductEnquiry(tracking.sku, tracking.productName, tracking.source);
        trackWhatsAppClick(tracking.source, tracking.productName);
        break;
    }
  };

  return (
    <a {...props} onClick={handleClick}>
      {children}
    </a>
  );
}
