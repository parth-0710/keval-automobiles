'use client';

import { type FormEvent, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { businessInfo } from '@/data/business';
import { categories } from '@/data/categories';
import { formatDisplayPhoneWithCode } from '@/lib/format';
import {
  buildContactEnquiryMessage,
  buildWhatsAppUrl,
  type ContactEnquiryPayload,
} from '@/lib/whatsapp';
import { trackContactFormPrepared, trackWhatsAppClick } from '@/lib/analytics';

const initialForm: ContactEnquiryPayload = {
  name: '',
  businessName: '',
  phone: '',
  category: '',
  vehicleDetails: '',
  message: '',
};

export function ContactFormClient() {
  const [form, setForm] = useState<ContactEnquiryPayload>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [preparedMessageText, setPreparedMessageText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please describe the spare parts you need.');
      return;
    }

    const messageText = buildContactEnquiryMessage(form);
    const whatsappUrl = buildWhatsAppUrl(messageText);

    setPreparedMessageText(messageText);
    setPreparedWhatsAppUrl(whatsappUrl);

    trackContactFormPrepared(Boolean(form.category.trim()));
    trackWhatsAppClick('contact_form_submit');

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!preparedMessageText) return;
    try {
      await navigator.clipboard.writeText(preparedMessageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
      <div className="border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-2xl font-extrabold text-navy-900">
          Wholesale Enquiry via WhatsApp
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
          This site has no backend server. Submitting this form formats your details into
          a ready-to-send WhatsApp message to{' '}
          <span className="font-semibold text-navy-900 tabular-nums">
            {formatDisplayPhoneWithCode(businessInfo.primaryWhatsApp)}
          </span>{' '}
          — nothing is stored on any external server.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="eq-name" className="block text-sm font-semibold text-navy-900 mb-1.5">
              Your Name <span className="text-accent-600">*</span>
            </label>
            <input
              id="eq-name"
              type="text"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Rajesh Patel"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label htmlFor="eq-biz" className="block text-sm font-semibold text-navy-900 mb-1.5">
              Shop / Garage Name (Optional)
            </label>
            <input
              id="eq-biz"
              type="text"
              maxLength={120}
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              placeholder="e.g. Shree Auto Garage"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="eq-phone" className="block text-sm font-semibold text-navy-900 mb-1.5">
              Mobile Number <span className="text-accent-600">*</span>
            </label>
            <input
              id="eq-phone"
              type="tel"
              required
              maxLength={20}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="10-digit mobile number"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none transition-colors tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="eq-cat" className="block text-sm font-semibold text-navy-900 mb-1.5">
              Part Category (Optional)
            </label>
            <select
              id="eq-cat"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none transition-colors"
            >
              <option value="">Select category...</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
              <option value="Multiple Categories">Multiple Categories</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="eq-vehicle" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Car Make / Model / Year (Optional)
          </label>
          <input
            id="eq-vehicle"
            type="text"
            maxLength={120}
            value={form.vehicleDetails}
            onChange={(e) => setForm({ ...form, vehicleDetails: e.target.value })}
            placeholder="e.g. Swift Dzire 2021 Diesel / Creta Petrol"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="eq-message" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Spare Parts Requirement <span className="text-accent-600">*</span>
          </label>
          <textarea
            id="eq-message"
            rows={4}
            required
            maxLength={800}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="List required spare parts, quantities, or part numbers..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none transition-colors resize-y"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-7 py-3.5 text-sm font-bold shadow-sm transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>Open Pre-filled WhatsApp Message</span>
        </button>
      </form>

      {preparedWhatsAppUrl && (
        <div className="mt-6 rounded-xl border border-whatsapp-500/30 bg-emerald-50/70 p-5 space-y-3">
          <p className="text-sm font-bold text-navy-900">
            Your WhatsApp message is ready — please press &ldquo;Send&rdquo; in WhatsApp
            to complete your enquiry.
          </p>
          <p className="text-xs text-slate-600">
            If WhatsApp did not open automatically (e.g. pop-up blocked), use the button
            below or copy the formatted message.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={preparedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('contact_form_reopen')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-whatsapp-600 hover:bg-whatsapp-500 text-white px-4 py-2 text-xs font-bold transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Open WhatsApp Again</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-whatsapp-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
