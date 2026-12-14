import Link from 'next/link';
import { ExternalLink, Globe } from 'lucide-react';
import type { Language } from '@/lib/schemas';
import {
  CONTACT_EMAIL,
  POLICY_LINKS,
  PRIMARY_NAV,
  SITE_NAME_EN,
  SITE_NAME_HI,
} from '@/lib/site';

interface SiteFooterProps {
  language: Language;
}

export function SiteFooter({ language }: SiteFooterProps) {
  const isHi = language === 'hi';

  return (
    <footer className="mt-16 border-t border-[#E2E8F0] bg-[#16324F] text-slate-100 no-print">
      <div className="container-editorial py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src="/images/logo-mark.svg"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg"
              />
              <div>
                <p className="text-base font-bold text-white">
                  {isHi ? SITE_NAME_HI : SITE_NAME_EN}
                </p>
                <p className="text-xs text-slate-300">upkamalyojana.online</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-200 max-w-md">
              {isHi
                ? 'यह एक स्वतंत्र संपादकीय सूचना पोर्टल है। इसका उत्तर प्रदेश सरकार, किसी मंत्रालय या किसी राजनीतिक दल से कोई संबंध नहीं है। यहां कोई आवेदन जमा नहीं होता और न ही व्यक्तिगत दस्तावेज मांगे जाते हैं।'
                : 'An independent editorial information portal. Not affiliated with the Government of Uttar Pradesh, any ministry, or any political party. We never accept government applications or collect personal documents.'}
            </p>
            <p className="mt-3 text-xs text-slate-300">
              {isHi ? 'संपर्क: ' : 'Contact: '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline hover:text-[#F59E0B]"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-[#F59E0B] mb-3">
              {isHi ? 'मुख्य अनुभाग' : 'Guides'}
            </h2>
            <ul className="space-y-2 text-sm">
              {PRIMARY_NAV.slice(1).map((item) => (
                <li key={item.hrefEn}>
                  <Link
                    href={isHi ? item.hrefHi : item.hrefEn}
                    className="text-slate-200 hover:text-white hover:underline"
                  >
                    {isHi ? item.labelHi : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-[#F59E0B] mb-3">
              {isHi ? 'नीतियाँ' : 'Policies'}
            </h2>
            <ul className="space-y-2 text-sm">
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-200 hover:text-white hover:underline"
                  >
                    {isHi ? link.labelHi : link.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#F59E0B] mb-3">
              {isHi ? 'सत्यापित सरकारी स्रोत' : 'Official UP Sources'}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://cmkamal.up.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white hover:underline"
                >
                  <span>cmkamal.up.gov.in</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://up.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white hover:underline"
                >
                  <span>up.gov.in</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://upcmo.up.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white hover:underline"
                >
                  <span>upcmo.up.nic.in</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              <Link href="/hi/" className="text-sm text-slate-200 hover:text-white hover:underline">
                हिन्दी
              </Link>
              <span className="text-slate-400">/</span>
              <Link href="/en/" className="text-sm text-slate-200 hover:text-white hover:underline">
                English
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-5 flex flex-col gap-2 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {isHi ? SITE_NAME_HI : SITE_NAME_EN} (upkamalyojana.online).{' '}
            {isHi ? 'स्वतंत्र सूचना पोर्टल।' : 'Independent information portal.'}
          </p>
          <p>
            {isHi
              ? 'गोपनीयता: यह साइट आधार, बैंक खाता या ओटीपी एकत्र नहीं करती।'
              : 'Privacy: This site never collects Aadhaar, bank numbers, or OTPs.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
