import type { Language, VerificationStatus } from './schemas';

export const SITE_URL = 'https://upkamalyojana.online';
export const SITE_NAME_HI = 'मुख्यमंत्री कमल योजना';
export const SITE_NAME_EN = 'CM Kamal Yojana';
export const OFFICIAL_SCHEME_NAME = 'Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana';
export const OFFICIAL_SCHEME_NAME_HI = 'मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना';
export const OFFICIAL_PORTAL_URL = 'https://cmkamal.up.gov.in/';
export const LAST_VERIFIED_DATE = '2026-12-14';
export const LAST_VERIFIED_LABEL_HI = '14 दिसंबर 2026';
export const LAST_VERIFIED_LABEL_EN = '14 December 2026';
export const CONTACT_EMAIL = 'editorial@upkamalyojana.online';
export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || 'ca-pub-4999820798366261';
export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || 'GTM-PRT4G58C';

export interface NavItem {
  labelHi: string;
  labelEn: string;
  hrefHi: string;
  hrefEn: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { labelHi: 'मुख्य पृष्ठ', labelEn: 'Home', hrefHi: '/hi/', hrefEn: '/en/' },
  { labelHi: 'योजना जानकारी', labelEn: 'Scheme', hrefHi: '/hi/yojana/', hrefEn: '/en/scheme/' },
  { labelHi: 'पात्रता', labelEn: 'Eligibility', hrefHi: '/hi/patrata/', hrefEn: '/en/eligibility/' },
  { labelHi: 'लाभ व राशि', labelEn: 'Benefits', hrefHi: '/hi/labh/', hrefEn: '/en/benefits/' },
  { labelHi: 'दस्तावेज', labelEn: 'Documents', hrefHi: '/hi/documents/', hrefEn: '/en/documents/' },
  { labelHi: 'आवेदन प्रक्रिया', labelEn: 'How to Apply', hrefHi: '/hi/aavedan-prakriya/', hrefEn: '/en/how-to-apply/' },
  { labelHi: 'ताजा अपडेट', labelEn: 'Updates', hrefHi: '/hi/latest-updates/', hrefEn: '/en/latest-updates/' },
  { labelHi: 'FAQ', labelEn: 'FAQ', hrefHi: '/hi/faq/', hrefEn: '/en/faq/' },
];

export const ROUTE_MAP_HI_TO_EN: Record<string, string> = {
  '/hi/': '/en/',
  '/hi/yojana/': '/en/scheme/',
  '/hi/patrata/': '/en/eligibility/',
  '/hi/labh/': '/en/benefits/',
  '/hi/documents/': '/en/documents/',
  '/hi/aavedan-prakriya/': '/en/how-to-apply/',
  '/hi/latest-updates/': '/en/latest-updates/',
  '/hi/faq/': '/en/faq/',
};

export const ROUTE_MAP_EN_TO_HI: Record<string, string> = Object.fromEntries(
  Object.entries(ROUTE_MAP_HI_TO_EN).map(([hi, en]) => [en, hi]),
);

export function getAlternatePath(pathname: string, targetLang: Language): string {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (targetLang === 'en') {
    return ROUTE_MAP_HI_TO_EN[normalized] ?? '/en/';
  }
  return ROUTE_MAP_EN_TO_HI[normalized] ?? '/hi/';
}

export const VERIFICATION_LABELS: Record<
  VerificationStatus,
  { hi: string; en: string; descHi: string; descEn: string; className: string }
> = {
  verified: {
    hi: 'आधिकारिक रूप से सत्यापित',
    en: 'Verified',
    descHi: 'आधिकारिक सरकारी आदेश या पोर्टल द्वारा समर्थित।',
    descEn: 'Supported by an authoritative government source.',
    className: 'bg-[#ECFDF3] text-[#14532D] border-[#BBF7D0]',
  },
  reported: {
    hi: 'मीडिया रिपोर्ट के अनुसार',
    en: 'Reported',
    descHi: 'प्रमुख समाचार स्रोतों में रिपोर्ट किया गया; अंतिम सरकारी आदेश (GO) की प्रतीक्षा है।',
    descEn: 'Reported by major news sources; awaiting final Government Order confirmation.',
    className: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  },
  awaiting_confirmation: {
    hi: 'आधिकारिक पुष्टि लंबित',
    en: 'Awaiting confirmation',
    descHi: 'इस विवरण पर अभी कोई अंतिम आधिकारिक अधिसूचना उपलब्ध नहीं है।',
    descEn: 'No final official notification is available for this detail yet.',
    className: 'bg-[#EFF4F9] text-[#16324F] border-[#CBD5E1]',
  },
  outdated: {
    hi: 'पुराना विवरण',
    en: 'Outdated',
    descHi: 'यह जानकारी नई अधिसूचना द्वारा अपडेट या प्रतिस्थापित हो चुकी है।',
    descEn: 'Superseded by a newer announcement or notice.',
    className: 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]',
  },
};

export const POLICY_LINKS = [
  { href: '/about-us/', labelHi: 'हमारे बारे में', labelEn: 'About Us' },
  { href: '/contact/', labelHi: 'संपर्क करें', labelEn: 'Contact' },
  { href: '/editorial-policy/', labelHi: 'संपादकीय नीति', labelEn: 'Editorial Policy' },
  { href: '/corrections-policy/', labelHi: 'सुधार नीति', labelEn: 'Corrections Policy' },
  { href: '/privacy-policy/', labelHi: 'गोपनीयता नीति', labelEn: 'Privacy Policy' },
  { href: '/disclaimer/', labelHi: 'अस्वीकरण', labelEn: 'Disclaimer' },
];
