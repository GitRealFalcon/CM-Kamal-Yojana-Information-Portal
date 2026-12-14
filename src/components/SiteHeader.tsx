'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe, ShieldAlert, Home } from 'lucide-react';
import type { Language } from '@/lib/schemas';
import {
  PRIMARY_NAV,
  SITE_NAME_EN,
  SITE_NAME_HI,
  LAST_VERIFIED_LABEL_HI,
  LAST_VERIFIED_LABEL_EN,
  getAlternatePath,
} from '@/lib/site';
import { trackLanguageSwitch } from '@/lib/analytics';

interface SiteHeaderProps {
  language: Language;
  alternateHref?: string;
}

export function SiteHeader({ language, alternateHref }: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname() || (language === 'hi' ? '/hi/' : '/en/');

  const targetLang: Language = language === 'hi' ? 'en' : 'hi';
  const switchHref = alternateHref ?? getAlternatePath(pathname, targetLang);
  const homeHref = '/';

  const isActive = (href: string) => {
    const cleanPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
    return cleanPath === href;
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] no-print">
      {/* Independent disclaimer announcement strip */}
      <div className="bg-[#16324F] text-white">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'स्वतंत्र सूचना पोर्टल — यह उत्तर प्रदेश सरकार की आधिकारिक वेबसाइट नहीं है।'
                : 'Independent information portal — NOT an official Government of Uttar Pradesh website.'}
            </span>
          </div>
          <span className="hidden sm:inline text-slate-200">
            {language === 'hi'
              ? `अंतिम समीक्षा: ${LAST_VERIFIED_LABEL_HI}`
              : `Last reviewed: ${LAST_VERIFIED_LABEL_EN}`}
          </span>
        </div>
      </div>

      {/* Main header bar */}
      <div className="container-editorial flex h-16 items-center justify-between gap-4">
        <Link href={homeHref} className="flex items-center gap-2.5 min-w-0">
          <img
            src="/images/logo-mark.svg"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-lg"
          />
          <span className="flex flex-col leading-tight min-w-0">
            <span className="truncate text-base font-bold text-[#14532D] sm:text-lg">
              {language === 'hi' ? SITE_NAME_HI : SITE_NAME_EN}
            </span>
            <span className="truncate text-[11px] font-medium text-[#475569]">
              upkamalyojana.online
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={language === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-1"
        >
          {PRIMARY_NAV.slice(0, 7).map((item) => {
            const href = language === 'hi' ? item.hrefHi : item.hrefEn;
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-md px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#ECFDF3] text-[#14532D]'
                    : 'text-[#172033] hover:bg-[#F1F5F9] hover:text-[#14532D]'
                }`}
              >
                {language === 'hi' ? item.labelHi : item.labelEn}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#16324F] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#14532D] whitespace-nowrap"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{language === 'hi' ? 'होम' : 'Home'}</span>
          </Link>

          <Link
            href={switchHref}
            hrefLang={targetLang}
            onClick={() => trackLanguageSwitch(language, targetLang, switchHref)}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 text-sm font-semibold text-[#16324F] transition-colors hover:border-[#14532D] hover:bg-[#F8FAFC] whitespace-nowrap"
          >
            <Globe className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
            <span>{language === 'hi' ? 'English' : 'हिन्दी'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              drawerOpen
                ? language === 'hi'
                  ? 'मेनू बंद करें'
                  : 'Close menu'
                : language === 'hi'
                  ? 'मेनू खोलें'
                  : 'Open menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#CBD5E1] text-[#172033] lg:hidden hover:bg-[#F1F5F9]"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {drawerOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label={language === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile navigation'}
          className="border-t border-[#E2E8F0] bg-white lg:hidden"
        >
          <div className="container-editorial py-3 flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => {
              const href = language === 'hi' ? item.hrefHi : item.hrefEn;
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#ECFDF3] text-[#14532D]'
                      : 'text-[#172033] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {language === 'hi' ? item.labelHi : item.labelEn}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
