import { type FormEvent, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { businessInfo } from '../data/business';
import { categories } from '../data/categories';
import { PageMeta } from '../components/PageMeta';
import { formatDisplayPhoneWithCode, formatTelHref } from '../utils/format';
import {
  buildContactEnquiryMessage,
  buildWhatsAppUrl,
  type ContactEnquiryPayload,
} from '../utils/whatsapp';

const initialForm: ContactEnquiryPayload = {
  name: '',
  businessName: '',
  phone: '',
  category: '',
  vehicleDetails: '',
  message: '',
};

export function ContactPage() {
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
    <>
      <PageMeta
        title="Contact Us & Location | Keval Automobiles Rajkot"
        description="Contact Keval Automobiles at Shop-118, First Floor, Atul Commercial Complex, Gondal Road, Rajkot. Call Keval Trivedi or Jitendra Trivedi, get Google Maps directions, or send a WhatsApp enquiry."
      />

      {/* Page Header */}
      <section className="bg-navy-950 text-white bg-tech-grid py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-400 mb-3">
            <span className="inline-block w-5 h-0.5 bg-accent-400" />
            Get In Touch
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact &amp; Shop Location
          </h1>
          <p className="mt-3 text-slate-300 max-w-2xl leading-relaxed">
            Call us directly, visit our shop on Gondal Road, Rajkot, or prepare a structured
            wholesale enquiry to send on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Verified Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              {/* Address Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 border border-accent-100">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-navy-900">Shop Address</h2>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {businessInfo.address.full}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={businessInfo.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white px-3.5 py-2 text-xs font-semibold transition-colors"
                      >
                        <Navigation className="h-3.5 w-3.5 text-accent-400" />
                        <span>Get Directions</span>
                      </a>
                      <a
                        href={businessInfo.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-brand-500 text-navy-900 px-3.5 py-2 text-xs font-semibold transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Google Business Listing</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Contacts Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Direct Contact Numbers</h2>
                {businessInfo.contacts.map((person) => (
                  <div
                    key={person.name}
                    className="rounded-xl border border-slate-200/80 bg-canvas p-4"
                  >
                    <p className="font-bold text-navy-900">{person.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{person.role}</p>
                    <div className="mt-3 space-y-2 tabular-nums">
                      {person.phones.map((phone) => (
                        <div key={phone} className="flex items-center justify-between gap-2">
                          <a
                            href={formatTelHref(phone)}
                            className="inline-flex items-center gap-2 text-sm font-bold text-royal-700 hover:text-accent-600 transition-colors"
                          >
                            <Phone className="h-4 w-4 text-accent-600" />
                            <span>{formatDisplayPhoneWithCode(phone)}</span>
                          </a>
                          <a
                            href={buildWhatsAppUrl(
                              `Hello ${person.name} (${businessInfo.name}), I would like to enquire about wholesale car spare parts.`,
                              phone
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md bg-whatsapp-600/10 hover:bg-whatsapp-600/20 text-whatsapp-600 px-2.5 py-1 text-xs font-bold transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Business Hours Card (Only show verified hours, never invent!) */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-royal-700 border border-brand-100">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-bold text-navy-900">Business Hours</h2>
                    {businessInfo.hours && businessInfo.hours.length > 0 ? (
                      <>
                        <dl className="mt-3 space-y-1.5 text-sm">
                          {businessInfo.hours.map((entry) => (
                            <div key={entry.day} className="flex justify-between gap-4">
                              <dt className="text-slate-600">{entry.day}</dt>
                              <dd className="font-semibold text-navy-900 tabular-nums">
                                {entry.hours}
                              </dd>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                          *Sunday is listed as 9:00 AM–1:00 AM on Google Maps. Please call before
                          visiting on Sunday to confirm live timings.
                        </p>
                      </>
                    ) : (
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        Please check live timings on our{' '}
                        <a
                          href={businessInfo.googleBusinessUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-royal-700 underline hover:text-accent-600"
                        >
                          Google Business listing
                        </a>{' '}
                        or call before visiting.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Frontend-Only WhatsApp Enquiry Builder */}
            <div className="lg:col-span-7">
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

                {/* Honest Post-Click Panel (NOT a fake submission confirmation!) */}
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
            </div>
          </div>

          {/* Full Width Map */}
          <div className="mt-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900">
                Find Us on Google Maps
              </h2>
              <a
                href={businessInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-royal-700 hover:text-accent-600 transition-colors"
              >
                <Navigation className="h-4 w-4" />
                <span>Open Directions in Google Maps</span>
              </a>
            </div>
            <div className="h-[380px] sm:h-[440px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100">
              <iframe
                title="Google Map — Keval Automobiles, Atul Commercial Complex, Gondal Road, Rajkot"
                src={businessInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
