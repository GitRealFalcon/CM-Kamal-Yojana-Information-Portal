import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { getSources } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { OFFICIAL_SCHEME_NAME, OFFICIAL_SCHEME_NAME_HI } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'योजना जानकारी — मुख्यमंत्री कमल योजना',
  description:
    'मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (सीएम कमल योजना) का उद्देश्य, घोषणा पृष्ठभूमि और आधिकारिक स्रोत स्थिति।',
  path: '/hi/yojana/',
  language: 'hi',
  alternateHiPath: '/hi/yojana/',
  alternateEnPath: '/en/scheme/',
});

export default function HindiSchemePage() {
  const sources = getSources();

  return (
    <PortalShell language="hi" alternateHref="/en/scheme/">
      <div className="container-editorial py-10">
        <Breadcrumb
          items={[
            { name: 'मुख्य पृष्ठ', path: '/hi/' },
            { name: 'योजना जानकारी', path: '/hi/yojana/' },
          ]}
        />

        <header className="mb-8 max-w-3xl">
          <div className="mb-3">
            <VerificationBadge status="reported" language="hi" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            मुख्यमंत्री कमल योजना: परिचय व उद्देश्य
          </h1>
          <p className="text-base sm:text-lg text-[#475569]">
            {OFFICIAL_SCHEME_NAME_HI} ({OFFICIAL_SCHEME_NAME}) उत्तर प्रदेश की महिलाओं को
            स्वरोजगार व आर्थिक आत्मनिर्भरता से जोड़ने के लिए घोषित पहल के रूप में रिपोर्ट की गई है।
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <img
              src="/images/scheme-overview.jpg"
              alt="अपना छोटा व्यवसाय संचालित करती उत्तर प्रदेश की महिला"
              className="w-full rounded-xl border border-[#E2E8F0] aspect-[16/9] object-cover"
            />
            <div className="prose-editorial">
              <h2>योजना की पृष्ठभूमि</h2>
              <p>
                दिसंबर 2026 में आकाशवाणी समाचार, द हिंदू, द इंडियन एक्सप्रेस और मिंट सहित प्रमुख
                राष्ट्रीय समाचार स्रोतों ने उत्तर प्रदेश में इस महिला-केंद्रित स्वरोजगार योजना की
                जानकारी प्रकाशित की है।
              </p>
              <h2>लक्ष्य और संरचना</h2>
              <ul>
                <li>3 करोड़ से अधिक संभावित महिला मतदाताओं तक चरणबद्ध पहुंच का लक्ष्य (रिपोर्ट के अनुसार)।</li>
                <li>दो किस्तों में ₹20,000 का संभावित प्रारंभिक अनुदान (₹10,000 + ₹10,000)।</li>
                <li>व्यवसाय विस्तार के लिए ₹5 लाख से ₹10 लाख तक ब्याज-मुक्त व गारंटी-मुक्त बैंक ऋण का प्रावधान (बैंक ऋण चुकाना अनिवार्य होता है)।</li>
              </ul>
              <blockquote>
                ध्यान दें: इस पृष्ठ पर दी गई सभी योजना-विशिष्ट शर्तें मीडिया रिपोर्टों पर आधारित हैं।
                अंतिम नियम केवल उत्तर प्रदेश सरकार के आधिकारिक शासनादेश (GO) के माध्यम से ही मान्य होंगे।
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/hi/labh/"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
              >
                लाभ व ऋण संरचना देखें
              </Link>
              <Link
                href="/hi/patrata/"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#16324F] bg-white px-5 text-sm font-semibold text-[#16324F] hover:bg-[#EFF4F9]"
              >
                पात्रता जांचें
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h2 className="text-base font-bold text-[#16324F] mb-3">संदर्भ स्रोत</h2>
            <ul className="space-y-3 text-sm">
              {sources.map((src) => (
                <li key={src.id} className="border-b border-[#E2E8F0] pb-3 last:border-b-0 last:pb-0">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#14532D] underline"
                  >
                    <span>{src.titleHi ?? src.title}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="text-xs text-[#475569] mt-0.5">{src.issuingAuthority}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </PortalShell>
  );
}
