'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getGeneralEnquiryMessage } from '@/lib/whatsapp';
import { trackWhatsAppClick } from '@/lib/analytics';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(getGeneralEnquiryMessage());

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_button')}
      aria-label="Chat with Keval Automobiles on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-lg shadow-navy-950/25 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75" />
        <MessageCircle className="relative h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className="text-sm font-semibold hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
