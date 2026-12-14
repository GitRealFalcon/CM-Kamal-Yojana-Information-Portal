'use client';

import Link from 'next/link';
import { Phone, MessageCircle, HelpCircle } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink, type SiteSettings } from '@/lib/business';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

interface FloatingActionsProps {
  settings: SiteSettings;
}

export function FloatingActions({ settings }: FloatingActionsProps) {
  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे आपकी CSC सेवा के लिए सहायता चाहिए।',
  );

  return (
    <>
      {/* Mobile sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/98 px-2 py-2 shadow-[0_-4px_16px_rgba(15,42,68,0.08)] lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={telHref}
            onClick={() => trackPhoneClick('floating_mobile')}
            className="flex min-h-[44px] flex-col items-center justify-center rounded-lg bg-[#0F4C81] text-white text-[11px] font-semibold"
          >
            <Phone className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('floating_mobile')}
            className="flex min-h-[44px] flex-col items-center justify-center rounded-lg bg-[#15803D] text-white text-[11px] font-semibold"
          >
            <MessageCircle className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/enquiry/"
            className="flex min-h-[44px] flex-col items-center justify-center rounded-lg bg-[#F59E0B] text-[#0F2A44] text-[11px] font-bold"
          >
            <HelpCircle className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span>सहायता लें</span>
          </Link>
        </div>
      </div>

      {/* Desktop floating WhatsApp CTA */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('floating_desktop')}
        aria-label="Chat on WhatsApp"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#166534]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp पर पूछें</span>
      </a>
    </>
  );
}
