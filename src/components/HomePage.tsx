import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  Users,
  Wallet,
  ExternalLink,
  Calendar,
  BookOpen,
  ClipboardCheck,
  AlertTriangle,
} from 'lucide-react';
import type { Language } from '@/lib/schemas';
import {
  getArticles,
  getBeneficiaryCategories,
  getFaqs,
  getFinancialSteps,
  getSearchIndex,
  getSources,
  getUpdates,
} from '@/lib/content';
import {
  LAST_VERIFIED_LABEL_EN,
  LAST_VERIFIED_LABEL_HI,
  OFFICIAL_PORTAL_URL,
  OFFICIAL_SCHEME_NAME,
  OFFICIAL_SCHEME_NAME_HI,
} from '@/lib/site';
import { SearchBar } from './SearchBar';
import { VerificationBadge } from './VerificationBadge';
import { BeneficiaryCategories } from './BeneficiaryCategories';
import { FinancialTimeline } from './FinancialTimeline';
import { DocumentChecklist } from './DocumentChecklist';
import { FaqAccordion } from './FaqAccordion';
import { AdSlot } from './AdSlot';

interface HomePageProps {
  language: Language;
}

export function HomePage({ language }: HomePageProps) {
  const isHi = language === 'hi';
  const sources = getSources();
  const categories = getBeneficiaryCategories();
  const financialSteps = getFinancialSteps();
  const updates = getUpdates();
  const articles = getArticles(language);
  const faqs = getFaqs(language);
  const searchIndex = getSearchIndex();

  const links = {
    scheme: isHi ? '/hi/yojana/' : '/en/scheme/',
    eligibility: isHi ? '/hi/patrata/' : '/en/eligibility/',
    benefits: isHi ? '/hi/labh/' : '/en/benefits/',
    documents: isHi ? '/hi/documents/' : '/en/documents/',
    apply: isHi ? '/hi/aavedan-prakriya/' : '/en/how-to-apply/',
    updates: isHi ? '/hi/latest-updates/' : '/en/latest-updates/',
    faq: isHi ? '/hi/faq/' : '/en/faq/',
  };

  return (
    <div>
      {/* 1. Latest Announcement Banner */}
      <section className="border-b border-[#FDE68A] bg-[#FEF3C7] py-3">
        <div className="container-editorial flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-sm text-[#78350F]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
            <p>
              <strong>{isHi ? '14 दिसंबर 2026 ताजा अपडेट: ' : '14 Dec 2026 Update: '}</strong>
              {isHi
                ? 'मीडिया रिपोर्टों के अनुसार आधिकारिक पोर्टल cmkamal.up.gov.in लॉन्च हुआ है। अभियान: 14–22 दिसंबर (चरण-1: 14–15, चरण-2: 21–22; कुछ रिपोर्टों में 15 दिसंबर से आवेदन शुरू)।'
                : 'News reports cite the launch of official portal cmkamal.up.gov.in. Campaign: Dec 14–22 (Phase 1: 14–15, Phase 2: 21–22; some outlets cite Dec 15 as portal start).'}
            </p>
          </div>
          <Link
            href={
              isHi
                ? '/hi/articles/cm-kamal-yojana-taza-update-december-2026/'
                : '/en/articles/cm-kamal-yojana-latest-update-december-2026/'
            }
            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#92400E] underline hover:text-[#16324F]"
          >
            <span>{isHi ? 'पूरा अपडेट पढ़ें' : 'Read full update'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 3. Search Bar Strip */}
      <section className="border-b border-[#E2E8F0] bg-[#EFF4F9] py-4 no-print">
        <div className="container-editorial">
          <SearchBar items={searchIndex} language={language} />
        </div>
      </section>

      {/* 4. Hero Section */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="container-editorial py-10 md:py-14">
          <div className="grid grid-cols-1 gap-8 items-center lg:grid-cols-12">
            <div className="lg:col-span-6 min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <VerificationBadge status="reported" language={language} />
                <span className="text-xs font-medium text-[#475569]">
                  {isHi
                    ? `समीक्षा: ${LAST_VERIFIED_LABEL_HI}`
                    : `Reviewed: ${LAST_VERIFIED_LABEL_EN}`}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl lg:text-[42px] leading-tight mb-4">
                {isHi
                  ? 'मुख्यमंत्री कमल योजना की पूरी जानकारी'
                  : 'Your Independent Guide to CM Kamal Yojana'}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-6 max-w-xl">
                {isHi
                  ? 'योजना के लाभ, पात्रता, आवश्यक दस्तावेज और आवेदन प्रक्रिया को आसान भाषा और स्पष्ट स्रोत-सत्यापन के साथ समझें।'
                  : 'Understand benefits, eligibility, documents, and reported application steps in plain language with clear source verification.'}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={links.scheme}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F3F22]"
                >
                  <span>{isHi ? 'योजना विवरण देखें' : 'Read Scheme Guide'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={links.eligibility}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#16324F] bg-white px-5 text-sm font-semibold text-[#16324F] transition-colors hover:bg-[#EFF4F9]"
                >
                  <span>{isHi ? 'पात्रता जांचें' : 'Check Eligibility'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FBF7EE]">
                <picture>
                  <source
                    srcSet="/images/hero-editorial-480.avif 480w, /images/hero-editorial-640.avif 640w, /images/hero-editorial.avif 1024w"
                    sizes="(max-width: 640px) 378px, (max-width: 1023px) 92vw, 50vw"
                    type="image/avif"
                  />
                  <source
                    srcSet="/images/hero-editorial-480.webp 480w, /images/hero-editorial-640.webp 640w, /images/hero-editorial.webp 1024w"
                    sizes="(max-width: 640px) 378px, (max-width: 1023px) 92vw, 50vw"
                    type="image/webp"
                  />
                  <img
                    src="/images/hero-editorial.jpg"
                    alt={
                      isHi
                        ? 'उत्तर प्रदेश के सामुदायिक कार्यस्थल में सहयोग करती महिला उद्यमी'
                        : 'Women entrepreneurs from Uttar Pradesh collaborating in a bright community workshop'
                    }
                    width={1024}
                    height={576}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="h-auto w-full object-cover aspect-[16/9]"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Links */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-6 no-print">
        <div className="container-editorial">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { href: links.eligibility, icon: ShieldCheck, label: isHi ? 'पात्रता' : 'Eligibility' },
              { href: links.benefits, icon: Wallet, label: isHi ? 'लाभ व अनुदान' : 'Benefits & Loan' },
              { href: links.documents, icon: FileText, label: isHi ? 'दस्तावेज' : 'Documents' },
              { href: links.apply, icon: ClipboardCheck, label: isHi ? 'आवेदन प्रक्रिया' : 'How to Apply' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-[56px] items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#16324F] transition-colors hover:border-[#14532D] hover:bg-[#ECFDF3]"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Scheme Summary */}
      <section className="container-editorial py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F] mb-3">
              {isHi ? 'योजना का सारांश' : 'Scheme Summary'}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-4">
              {isHi
                ? `${OFFICIAL_SCHEME_NAME_HI} (${OFFICIAL_SCHEME_NAME}) को बोलचाल में सीएम कमल योजना कहा जा रहा है। नीचे दी गई तालिका मीडिया रिपोर्टों में उपलब्ध जानकारी और उसकी सत्यापन स्थिति स्पष्ट करती है।`
                : `${OFFICIAL_SCHEME_NAME} is widely referred to as CM Kamal Yojana. The summary table below clearly separates reported parameters from confirmed official notifications.`}
            </p>
            <picture>
              <source
                srcSet="/images/scheme-overview-480.avif 480w, /images/scheme-overview-640.avif 640w, /images/scheme-overview.avif 800w"
                sizes="(max-width: 640px) 378px, (max-width: 1023px) 92vw, 42vw"
                type="image/avif"
              />
              <source
                srcSet="/images/scheme-overview-480.webp 480w, /images/scheme-overview-640.webp 640w, /images/scheme-overview.webp 800w"
                sizes="(max-width: 640px) 378px, (max-width: 1023px) 92vw, 42vw"
                type="image/webp"
              />
              <img
                src="/images/scheme-overview.jpg"
                alt={
                  isHi
                    ? 'स्वरोजगार और व्यवसाय योजना देखती हुई महिला'
                    : 'Indian woman reviewing her small-business notebook'
                }
                width={800}
                height={450}
                className="rounded-xl border border-[#E2E8F0] w-full h-auto aspect-[16/9] object-cover"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-sm">
              <caption className="sr-only">
                {isHi ? 'सीएम कमल योजना सारांश तालिका' : 'CM Kamal Yojana Summary Table'}
              </caption>
              <thead>
                <tr className="bg-[#EFF4F9] text-left text-[#16324F]">
                  <th className="border-b border-[#E2E8F0] px-4 py-3 font-semibold">
                    {isHi ? 'विवरण' : 'Parameter'}
                  </th>
                  <th className="border-b border-[#E2E8F0] px-4 py-3 font-semibold">
                    {isHi ? 'उपलब्ध जानकारी' : 'Reported Information'}
                  </th>
                  <th className="border-b border-[#E2E8F0] px-4 py-3 font-semibold">
                    {isHi ? 'स्थिति' : 'Status'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'योजना का नाम' : 'Scheme Name'}
                  </td>
                  <td className="px-4 py-3">
                    {isHi ? OFFICIAL_SCHEME_NAME_HI : OFFICIAL_SCHEME_NAME}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'राज्य व लक्ष्य समूह' : 'State & Target'}
                  </td>
                  <td className="px-4 py-3">
                    {isHi
                      ? 'उत्तर प्रदेश की 3 करोड़+ संभावित महिला मतदाता'
                      : '3 crore+ eligible women voters in Uttar Pradesh'}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'संभावित अनुदान' : 'Direct Grant'}
                  </td>
                  <td className="px-4 py-3">
                    {isHi ? '₹20,000 (दो किस्तों में ₹10,000 + ₹10,000)' : '₹20,000 total (₹10,000 + ₹10,000)'}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'बैंक ऋण सुविधा' : 'Bank Loan Option'}
                  </td>
                  <td className="px-4 py-3">
                    {isHi
                      ? '₹5–10 लाख (ब्याज व गारंटी मुक्त ऋण — वापसी अनिवार्य)'
                      : '₹5–10 lakh (interest-free, collateral-free — repayable loan)'}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'आवेदन पोर्टल' : 'Application Portal'}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={OFFICIAL_PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#14532D] underline hover:text-[#16324F]"
                    >
                      cmkamal.up.gov.in
                    </a>
                    <span className="block text-xs text-[#475569]">
                      {isHi
                        ? '14 दिसंबर 2026 को लॉन्च होने की रिपोर्ट'
                        : 'Reportedly launched 14 Dec 2026'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'आवेदन अभियान' : 'Campaign Dates'}
                  </td>
                  <td className="px-4 py-3">
                    {isHi
                      ? '14–22 दिसंबर 2026 (कुछ रिपोर्टों में 15 दिसंबर से शुरुआत)'
                      : '14–22 Dec 2026 (some reports cite Dec 15 start)'}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#16324F]">
                    {isHi ? 'पहली किस्त का लक्ष्य' : '1st Instalment Target'}
                  </td>
                  <td className="px-4 py-3">
                    {isHi
                      ? '₹10,000 (25 दिसंबर 2026 से पहले DBT लक्ष्य)'
                      : '₹10,000 (DBT target before 25 Dec 2026)'}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge status="reported" language={language} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Official Portal Access Card (Clearly distinguished from independent site) */}
      <section className="container-editorial pb-12">
        <div className="rounded-2xl border-2 border-[#14532D] bg-[#ECFDF3] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <VerificationBadge status="reported" language={language} />
                <span className="text-xs font-semibold text-[#14532D]">
                  {isHi ? 'उत्तर प्रदेश सरकार का पोर्टल (स्वतंत्र साइट से अलग)' : 'UP Govt Portal (Separate from this site)'}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#16324F] mb-2">
                {isHi
                  ? 'आधिकारिक सीएम कमल योजना पोर्टल: cmkamal.up.gov.in'
                  : 'Official CM Kamal Yojana Portal: cmkamal.up.gov.in'}
              </h2>
              <p className="text-sm text-[#172033]">
                {isHi
                  ? 'यह वेबसाइट (upkamalyojana.online) केवल स्वतंत्र जानकारी के लिए है — यहाँ कोई फॉर्म नहीं भरा जाता। आवेदन, स्थिति व आधिकारिक निर्देशों के लिए केवल .up.gov.in पोर्टल या अपने ग्राम सचिवालय, CSC व नगर निकाय केंद्र का उपयोग करें।'
                  : 'This website (upkamalyojana.online) is purely informational — we do not accept forms or charge fees. For official rules and portal access, use only the .up.gov.in portal or authorized Gram Secretariats, CSCs, and urban local body centres.'}
              </p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <a
                href={OFFICIAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-source="cmkamal-official-portal"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0F3F22]"
              >
                <span>{isHi ? 'आधिकारिक पोर्टल खोलें' : 'Visit Official Portal'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-center text-[11px] font-medium text-[#14532D]">
                https://cmkamal.up.gov.in/
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-editorial">
        <AdSlot slotId="home-mid-1" language={language} />
      </div>

      {/* 6 & 9. Important Benefits + Financial Assistance Timeline */}
      <section className="bg-white border-y border-[#E2E8F0] py-12 below-fold-section">
        <div className="container-editorial">
          <div className="max-w-2xl mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F] mb-2">
              {isHi
                ? 'प्रमुख लाभ एवं वित्तीय सहायता के चरण'
                : 'Key Benefits & Financial Assistance Timeline'}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {isHi
                ? 'सीधे अनुदान, प्रशिक्षण, शर्त-आधारित दूसरी किस्त और बैंक ऋण को स्पष्ट रूप से अलग-अलग समझें।'
                : 'See the exact step-by-step distinction between direct grants, training, conditional support, and institutional bank loans.'}
            </p>
          </div>
          <FinancialTimeline steps={financialSteps} language={language} />

          {/* Grant vs Loan Clear Comparison */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF3] p-5">
              <h3 className="text-lg font-bold text-[#14532D] mb-2">
                {isHi ? '₹20,000 अनुदान (Grant)' : '₹20,000 Direct Grant'}
              </h3>
              <ul className="space-y-1.5 text-sm text-[#172033] list-disc pl-5">
                <li>{isHi ? 'दो किस्तों में ₹10,000 + ₹10,000 (रिपोर्ट के अनुसार)' : '₹10,000 + ₹10,000 in two instalments (reported)'}</li>
                <li>{isHi ? 'वापस नहीं करना होता (गैर-प्रतिदेय)' : 'Non-repayable assistance'}</li>
                <li>{isHi ? 'पहली किस्त 25 दिसंबर से पहले DBT लक्ष्य; दूसरी प्रशिक्षण/सत्यापन के बाद' : '1st instalment targeted before Dec 25; 2nd after training/verification'}</li>
              </ul>
            </div>
            <div className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7] p-5">
              <h3 className="text-lg font-bold text-[#92400E] mb-2">
                {isHi ? '₹5–10 लाख बैंक ऋण (Loan — मुफ्त नहीं)' : '₹5–10 Lakh Bank Loan (Repayable)'}
              </h3>
              <ul className="space-y-1.5 text-sm text-[#172033] list-disc pl-5">
                <li>{isHi ? 'संस्थागत बैंक ऋण सुविधा (बैंक शर्तों व पात्रता के अधीन)' : 'Institutional bank credit (subject to bank terms & eligibility)'}</li>
                <li>{isHi ? 'मूलधन बैंक को वापस चुकाना अनिवार्य है' : 'Principal MUST be repaid to the bank'}</li>
                <li>{isHi ? 'रिपोर्टों में ब्याज-मुक्त व गारंटी-मुक्त बताया गया; अंतिम शर्तें GO में देखें' : 'Reported interest-free & collateral-free; verify final GO terms'}</li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href={links.benefits}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <span>{isHi ? 'लाभ व ऋण की पूरी गाइड देखें' : 'View full benefits & loan guide'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Beneficiary Categories */}
      <section className="container-editorial py-12 below-fold-section">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F] mb-2">
            {isHi ? 'संभावित लाभार्थी श्रेणियां' : 'Potential Beneficiary Categories'}
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            {isHi
              ? 'केवल आधिकारिक शासनादेश (GO) में पुष्टि होने पर ही किसी श्रेणी को अंतिम स्वीकृत माना जाएगा।'
              : 'No category is treated as officially approved until confirmed by formal government guidelines.'}
          </p>
        </div>
        <BeneficiaryCategories
          categories={categories}
          sources={sources}
          language={language}
          compact
        />
      </section>

      {/* 8. Eligibility Overview */}
      <section className="bg-white border-y border-[#E2E8F0] py-12 below-fold-section">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 items-center lg:grid-cols-12">
            <div className="lg:col-span-6">
              <picture>
                <source
                  srcSet="/images/eligibility-guide-480.avif 480w, /images/eligibility-guide.avif 800w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  type="image/avif"
                />
                <source
                  srcSet="/images/eligibility-guide-480.webp 480w, /images/eligibility-guide.webp 800w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  type="image/webp"
                />
                <img
                  src="/images/eligibility-guide.jpg"
                  alt={
                    isHi
                      ? 'उत्तर प्रदेश की विविध आयु वर्ग की महिलाएं'
                      : 'Diverse women from rural and urban Uttar Pradesh'
                  }
                  width={800}
                  height={450}
                  className="rounded-xl border border-[#E2E8F0] w-full h-auto aspect-[16/9] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F] mb-3">
                {isHi ? 'पात्रता का संक्षिप्त परिचय' : 'Eligibility Overview'}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] mb-4">
                {isHi
                  ? 'प्रमुख समाचार रिपोर्टों के अनुसार उत्तर प्रदेश की 18–60 वर्ष की पंजीकृत महिला मतदाता पात्रता दायरे में आ सकती हैं, जबकि नियमित सरकारी कर्मचारी और आयकरदाता बाहर रखे जाने की संभावना है।'
                  : 'National reporting indicates UP-resident women voters aged 18–60 may qualify, while regular government employees and taxpayers are expected to be excluded.'}
              </p>
              <Link
                href={links.eligibility}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F3F22]"
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isHi ? 'निःशुल्क प्रारंभिक पात्रता जांच करें' : 'Use Preliminary Eligibility Checker'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10 & 11. Application Process + Printable Documents */}
      <section className="container-editorial py-12 below-fold-section">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#16324F] mb-3">
              {isHi ? 'आवेदन मार्गदर्शन एवं केंद्र (रिपोर्टों के अनुसार)' : 'Application Guidance & Centres (Reported)'}
            </h2>
            <p className="text-sm text-[#475569] mb-4">
              {isHi
                ? '14 दिसंबर 2026 की रिपोर्टों के अनुसार cmkamal.up.gov.in पोर्टल लॉन्च हो चुका है। अधिकांश महिलाओं के लिए अधिकृत स्थानीय केंद्रों पर आवेदन सहायता उपलब्ध बताई गई है:'
                : 'Reports on 14 December 2026 state that cmkamal.up.gov.in has launched. Assisted registration is reported through authorized local centres:'}
            </p>
            <ol className="space-y-3 text-sm text-[#172033] mb-5 list-decimal pl-5">
              <li>
                {isHi
                  ? 'आधार कार्ड, वोटर आईडी (या नाम लंबित होने पर फॉर्म-6 रसीद) व DBT-सक्रिय बैंक पासबुक तैयार रखें।'
                  : 'Keep Aadhaar, Voter ID (or Form 6 receipt if pending), and DBT-enabled bank passbook ready.'}
              </li>
              <li>
                {isHi
                  ? 'नजदीकी ग्राम पंचायत सचिवालय, कॉमन सर्विस सेंटर (CSC) या नगर निकाय केंद्र पर जाएं।'
                  : 'Visit your nearest Gram Panchayat Secretariat, CSC, or urban local body centre.'}
              </li>
              <li>
                {isHi
                  ? 'अभियान अवधि: 14–22 दिसंबर 2026 (चरण-1: 14–15, चरण-2: 21–22; कुछ रिपोर्टों में 15 से पोर्टल आवेदन शुरू)। पावती रसीद अवश्य लें।'
                  : 'Reported window: Dec 14–22, 2026 (Phase 1: 14–15, Phase 2: 21–22; some cite Dec 15 start). Always collect an acknowledgement slip.'}
              </li>
              <li>
                {isHi
                  ? 'किसी निजी वेबसाइट, अनजान लिंक या एजेंट को शुल्क, बैंक OTP या आधार की फोटो न भेजें।'
                  : 'Never pay fees or share OTPs/Aadhaar photos with private websites, unknown links, or agents.'}
              </li>
            </ol>
            <Link
              href={links.apply}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <span>{isHi ? 'आवेदन व सुरक्षा गाइड पढ़ें' : 'Read full application & safety guide'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <DocumentChecklist language={language} />
          </div>
        </div>
      </section>

      {/* 12. Latest Updates */}
      <section className="bg-white border-y border-[#E2E8F0] py-12 below-fold-section">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F]">
                {isHi ? 'ताजा अपडेट और सूचनाएं' : 'Latest Updates & Notices'}
              </h2>
            </div>
            <Link
              href={links.updates}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <span>{isHi ? 'सभी अपडेट देखें' : 'View all updates'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {updates.map((upd) => {
              const artSlug = isHi ? upd.articleSlugHi : upd.articleSlugEn;
              return (
                <article
                  key={upd.id}
                  className="flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <VerificationBadge status={upd.verificationStatus} language={language} />
                    <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {upd.publicationDate}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#16324F] mb-2">
                    {isHi ? upd.title : upd.titleEn}
                  </h3>
                  <p className="text-sm text-[#475569] mb-4">
                    {isHi ? upd.summary : upd.summaryEn}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#475569]">{upd.sourceAuthority}</span>
                    {artSlug ? (
                      <Link
                        href={`/${language}/articles/${artSlug}/`}
                        className="font-semibold text-[#14532D] hover:underline"
                      >
                        {isHi ? 'पढ़ें →' : 'Read →'}
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Detailed Information Articles */}
      <section className="container-editorial py-12 below-fold-section">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F] mb-1">
            {isHi ? 'विस्तृत जानकारी वाले लेख' : 'Detailed Editorial Guides'}
          </h2>
          <p className="text-sm text-[#475569]">
            {isHi
              ? 'स्रोत संदर्भ, अंतिम समीक्षा तिथि और सत्यापन स्थिति के साथ लिखे गए लेख।'
              : 'In-depth guides published with source citations, verification labels, and review dates.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {articles.map((art) => (
            <article
              key={art.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
            >
              {art.image ? (
                <picture>
                  {art.image.endsWith('.jpg') ? (
                    <>
                      <source
                        srcSet={`${art.image.replace(/\.jpg$/, '-480.avif')} 480w, ${art.image.replace(/\.jpg$/, '.avif')} 800w`}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        type="image/avif"
                      />
                      <source
                        srcSet={`${art.image.replace(/\.jpg$/, '-480.webp')} 480w, ${art.image.replace(/\.jpg$/, '.webp')} 800w`}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        type="image/webp"
                      />
                    </>
                  ) : null}
                  <img
                    src={art.image}
                    alt={art.imageAlt ?? art.title}
                    width={800}
                    height={450}
                    className="h-44 w-full object-cover border-b border-[#E2E8F0]"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <VerificationBadge status={art.verificationStatus} language={language} />
                  <span className="text-xs text-[#475569]">{art.updatedAt}</span>
                </div>
                <h3 className="text-base font-bold text-[#16324F] mb-2">
                  <Link href={`/${language}/articles/${art.slug}/`} className="hover:text-[#14532D] hover:underline">
                    {art.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#475569] mb-4 line-clamp-3">{art.description}</p>
                <Link
                  href={`/${language}/articles/${art.slug}/`}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? 'पूरा लेख पढ़ें' : 'Read full guide'}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 14. Frequently Asked Questions */}
      <section className="bg-white border-y border-[#E2E8F0] py-12 below-fold-section">
        <div className="container-editorial max-w-4xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#16324F]">
              {isHi ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
            </h2>
            <Link
              href={links.faq}
              className="text-sm font-semibold text-[#14532D] hover:underline"
            >
              {isHi ? 'सभी प्रश्न देखें' : 'See all FAQs'}
            </Link>
          </div>
          <FaqAccordion items={faqs} language={language} />
        </div>
      </section>

      {/* 15. Official Government Sources & Disclaimer */}
      <section className="container-editorial py-12">
        <h2 className="text-2xl font-bold text-[#16324F] mb-4">
          {isHi ? 'सत्यापित सरकारी स्रोत एवं प्रमुख संदर्भ' : 'Official Government Sources & References'}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-8">
          {sources.map((src) => (
            <div
              key={src.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-4"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D] underline hover:text-[#16324F]"
                >
                  <span>{isHi && src.titleHi ? src.titleHi : src.title}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
                <VerificationBadge status={src.verificationStatus} language={language} />
              </div>
              <p className="text-xs text-[#475569]">
                {src.issuingAuthority} · {isHi ? `समीक्षा: ${src.accessedAt}` : `Accessed: ${src.accessedAt}`}
              </p>
            </div>
          ))}
        </div>

        {/* Important Fraud Prevention Notice */}
        <div className="mb-5 rounded-xl border-2 border-[#FECACA] bg-[#FEF2F2] p-5 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-[#991B1B] mt-0.5" aria-hidden="true" />
          <div className="text-sm text-[#7F1D1D]">
            <strong>{isHi ? 'धोखाधड़ी से सावधान: ' : 'Important Fraud-Prevention Notice: '}</strong>
            {isHi
              ? 'यह वेबसाइट कोई आधार नंबर, OTP, बैंक खाता या आवेदन शुल्क नहीं लेती। केवल .gov.in / .nic.in डोमेन और अधिकृत सरकारी केंद्रों पर भरोसा करें। साइबर ठगी की स्थिति में तुरंत 1930 पर कॉल करें।'
              : 'This website never collects Aadhaar numbers, OTPs, bank accounts, or registration fees. Trust only .gov.in / .nic.in domains and authorized government centres. Call 1930 immediately to report cyber fraud.'}
          </div>
        </div>

        <div className="rounded-xl border border-[#CBD5E1] bg-[#EFF4F9] p-5 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-[#16324F] mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#172033]">
            <strong>{isHi ? 'स्वतंत्र पोर्टल अस्वीकरण: ' : 'Independent Portal Disclaimer: '}</strong>
            {isHi
              ? 'upkamalyojana.online किसी भी सरकारी विभाग या मंत्रालय से संबद्ध नहीं है। अंतिम नियम, आवेदन तिथियां और अनुदान शर्तें केवल उत्तर प्रदेश सरकार के आधिकारिक शासनादेश (GO) के माध्यम से ही मान्य मानी जाएंगी।'
              : 'upkamalyojana.online is not affiliated with any government department or ministry. Final rules, application dates, and benefit terms are authoritative only as published in official Government Orders (GOs).'}
          </p>
        </div>
      </section>
    </div>
  );
}
