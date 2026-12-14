'use client';

import { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, ShieldCheck, AlertCircle } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink, type CscService, type SiteSettings } from '@/lib/business';
import { sanitizeText } from '@/lib/csc-schemas';
import { createBrowserSupabase } from '@/lib/supabase';
import { trackEnquirySubmit, trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

const SENSITIVE_PATTERN = /\b\d{12}\b/;

interface EnquiryFormProps {
  services: CscService[];
  settings: SiteSettings;
  defaultServiceSlug?: string;
  sourcePage?: string;
  compact?: boolean;
}

export function EnquiryForm({
  services,
  settings,
  defaultServiceSlug = '',
  sourcePage = '/',
  compact = false,
}: EnquiryFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceSlug, setServiceSlug] = useState(
    defaultServiceSlug || services[0]?.slug || 'general-csc-enquiry',
  );
  const [preferredContact, setPreferredContact] = useState<'whatsapp' | 'call'>('whatsapp');
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ whatsappUrl: string; stored: boolean; message: string } | null>(
    null,
  );

  const selectedService = services.find((s) => s.slug === serviceSlug);
  const serviceName = selectedService ? `${selectedService.titleHi} (${selectedService.titleEn})` : 'General CSC Enquiry';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (website.trim() !== '') {
      setError('Spam detected.');
      return;
    }

    const cleanName = sanitizeText(customerName, 100);
    if (cleanName.length < 2) {
      setError('कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError('कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।');
      return;
    }
    const cleanMessage = sanitizeText(message, 600);
    if (SENSITIVE_PATTERN.test(cleanMessage)) {
      setError('सुरक्षा के लिए कृपया फॉर्म में आधार नंबर या 12 अंकों का आईडी नंबर न लिखें।');
      return;
    }
    if (!consentGiven) {
      setError('कृपया संपर्क करने की सहमति (Consent) बॉक्स पर टिक करें।');
      return;
    }

    const whatsappText = `नमस्ते City Connect! मुझे "${serviceName}" सेवा के लिए जानकारी चाहिए।\nनाम: ${cleanName}\nमोबाइल: ${cleanPhone}${cleanMessage ? `\nसंदेश: ${cleanMessage}` : ''}`;
    const whatsappUrl = buildWhatsAppLink(settings.whatsapp, whatsappText);

    setSubmitting(true);
    try {
      const db = createBrowserSupabase();
      if (!db) {
        setResult({
          whatsappUrl,
          stored: false,
          message:
            'ऑनलाइन डेटाबेस अभी कॉन्फ़िगर किया जा रहा है। कृपया नीचे दिए गए बटन से सीधे WhatsApp या कॉल पर अपना अनुरोध भेजें।',
        });
        return;
      }

      const { error: insertError } = await db.from('csc_enquiries').insert({
        customer_name: cleanName,
        phone: cleanPhone,
        service_slug: sanitizeText(serviceSlug, 120),
        service_name: sanitizeText(serviceName, 160),
        preferred_contact: preferredContact,
        message: cleanMessage,
        consent_given: true,
        status: 'new',
        source_page: sanitizeText(sourcePage || '/', 120),
      });

      if (insertError) {
        setResult({
          whatsappUrl,
          stored: false,
          message:
            'ऑनलाइन सबमिशन अभी उपलब्ध नहीं है। कृपया नीचे दिए गए बटन से सीधे WhatsApp या कॉल पर अपना अनुरोध भेजें।',
        });
        return;
      }

      trackEnquirySubmit(serviceSlug, preferredContact);
      setResult({
        whatsappUrl,
        stored: true,
        message: 'आपका अनुरोध सफलतापूर्वक दर्ज हो गया है! हमारी टीम जल्द आपसे संपर्क करेगी।',
      });
    } catch {
      setError('नेटवर्क त्रुटि। कृपया सीधे 9760440055 पर कॉल या WhatsApp करें।');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" aria-hidden="true" />
        <h3 className="text-xl font-bold text-[#0F2A44]">
          {result.stored ? 'धन्यवाद! अनुरोध प्राप्त हुआ' : 'तुरंत संपर्क करें'}
        </h3>
        <p className="text-sm text-slate-700">{result.message}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('enquiry_success', serviceSlug)}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp पर फॉलो-अप भेजें</span>
          </a>
          <a
            href={buildTelLink(settings.phone)}
            onClick={() => trackPhoneClick('enquiry_success')}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-5 text-sm font-semibold text-white hover:bg-[#0B3A63]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>कॉल: {settings.phone}</span>
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setResult(null);
            setCustomerName('');
            setPhone('');
            setMessage('');
            setConsentGiven(false);
          }}
          className="text-xs font-medium text-[#0F4C81] underline"
        >
          दूसरी पूछताछ भेजें / Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${compact ? 'p-5' : 'p-6 sm:p-8'}`}
      noValidate
    >
      <div className="mb-5">
        <h3 className="text-xl font-bold text-[#0F2A44]">
          सेवा पूछताछ फॉर्म / Service Enquiry
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          अपनी आवश्यक सेवा चुनें — हम कॉल या WhatsApp के माध्यम से जल्द संपर्क करेंगे।
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${sourcePage}`}>Website</label>
        <input
          id={`website-${sourcePage}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {error ? (
        <div role="alert" className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="mb-1 block text-sm font-medium text-slate-800">
            आपका नाम / Name <span className="text-red-600">*</span>
          </label>
          <input
            id="customerName"
            type="text"
            required
            maxLength={100}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="जैसे: राहुल कुमार"
            className="w-full min-h-[44px] rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-[#0F4C81] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="customerPhone" className="mb-1 block text-sm font-medium text-slate-800">
            मोबाइल नंबर / Mobile <span className="text-red-600">*</span>
          </label>
          <input
            id="customerPhone"
            type="tel"
            inputMode="numeric"
            required
            maxLength={13}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10 अंकों का मोबाइल नंबर"
            className="w-full min-h-[44px] rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-[#0F4C81] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="serviceSlug" className="mb-1 block text-sm font-medium text-slate-800">
            आवश्यक सेवा / Service <span className="text-red-600">*</span>
          </label>
          <select
            id="serviceSlug"
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0F4C81] focus:outline-none"
          >
            {services.map((srv) => (
              <option key={srv.slug} value={srv.slug}>
                {srv.titleHi}
              </option>
            ))}
            <option value="general-csc-enquiry">अन्य डिजिटल सेवा / Other</option>
          </select>
        </div>

        <div>
          <span className="mb-1 block text-sm font-medium text-slate-800">
            संपर्क का पसंदीदा माध्यम
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPreferredContact('whatsapp')}
              className={`min-h-[44px] rounded-lg border text-sm font-medium transition-colors ${
                preferredContact === 'whatsapp'
                  ? 'border-[#15803D] bg-emerald-50 text-[#15803D]'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => setPreferredContact('call')}
              className={`min-h-[44px] rounded-lg border text-sm font-medium transition-colors ${
                preferredContact === 'call'
                  ? 'border-[#0F4C81] bg-blue-50 text-[#0F4C81]'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              फ़ोन कॉल / Call
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="enquiryMessage" className="mb-1 block text-sm font-medium text-slate-800">
          संक्षिप्त संदेश / Message (वैकल्पिक)
        </label>
        <textarea
          id="enquiryMessage"
          rows={3}
          maxLength={600}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="आपको किस कार्य में सहायता चाहिए? (कृपया आधार नंबर, OTP या बैंक PIN न लिखें)"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#0F4C81] focus:outline-none"
        />
      </div>

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="consentGiven"
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F4C81]"
        />
        <label htmlFor="consentGiven" className="text-xs text-slate-700 leading-relaxed">
          मैं सहमति देता/देती हूँ कि City Connect मेरे अनुरोध के संबंध में कॉल या WhatsApp द्वारा मुझसे संपर्क कर सकता है।
        </label>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
        <span>सुरक्षा सूचना: इस फॉर्म में आधार नंबर, OTP, पासवर्ड या बैंक PIN कभी न भरें।</span>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 w-full min-h-[48px] rounded-lg bg-[#0F4C81] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0B3A63] disabled:opacity-60"
      >
        {submitting ? 'सबमिट हो रहा है...' : 'पूछताछ भेजें / Submit Enquiry'}
      </button>
    </form>
  );
}
