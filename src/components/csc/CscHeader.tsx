'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageCircle, MapPin } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink, type SiteSettings } from '@/lib/business';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

interface CscHeaderProps {
  settings: SiteSettings;
}

const NAV_ITEMS = [
  { href: '/', label: 'होम / Home' },
  { href: '/services/', label: 'सेवाएं / Services' },
  { href: '/up-kamal-yojana/', label: 'APPLY CM KAMAL YOJANA' },
  { href: '/about/', label: 'हमारे बारे में' },
  { href: '/enquiry/', label: 'पूछताछ' },
  { href: '/contact/', label: 'संपर्क' },
];

export function CscHeader({ settings }: CscHeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';
  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे आपकी CSC / डिजिटल सेवाओं की जानकारी चाहिए।',
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      {/* Top local business strip */}
      <div className="bg-[#0F2A44] text-white">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <span>मुरादाबाद, उत्तर प्रदेश · Common Service Centre (CSC)</span>
          </div>
          <span className="hidden sm:inline text-slate-200">
            संचालक: {settings.ownerName} · कॉल: {settings.phone}
          </span>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container-editorial flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F4C81] text-white font-bold text-lg shadow-sm">
            CC
          </div>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="truncate text-base font-bold text-[#0F2A44] sm:text-lg">
              {settings.centreName}
            </span>
            <span className="truncate text-[11px] font-medium text-slate-500">
              Digital Seva &amp; CSC · Moradabad
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href.replace(/\/$/, ''));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#EFF6FF] text-[#0F4C81]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F2A44]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            onClick={() => trackPhoneClick('header')}
            className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F4C81] px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3A63]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{settings.phone}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('header')}
            className="hidden md:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#15803D] px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-800 lg:hidden hover:bg-slate-100"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Prominent mobile-only quick access strip for APPLY CM KAMAL YOJANA */}
      <div className="border-t border-amber-300 bg-[#FEF3C7] lg:hidden">
        <div className="container-editorial py-2 flex items-center justify-center">
          <Link
            href="/up-kamal-yojana/"
            className="inline-flex min-h-[36px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-4 text-xs font-bold tracking-wide text-white shadow-sm hover:bg-[#0B3A63]"
          >
            <span>APPLY CM KAMAL YOJANA →</span>
          </Link>
        </div>
      </div>

      {open ? (
        <nav aria-label="Mobile navigation" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-editorial py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
              <a
                href={telHref}
                onClick={() => trackPhoneClick('mobile_drawer')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#0F4C81] px-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>कॉल करें</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('mobile_drawer')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#15803D] px-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
