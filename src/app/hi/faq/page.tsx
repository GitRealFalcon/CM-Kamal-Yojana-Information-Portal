import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FaqAccordion } from '@/components/FaqAccordion';
import { getFaqs } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'अक्सर पूछे जाने वाले प्रश्न (FAQ) — सीएम कमल योजना',
  description:
    'सीएम कमल योजना, अनुदान बनाम बैंक ऋण, पात्रता और आधिकारिक पोर्टल से जुड़े आम सवालों के स्पष्ट और निष्पक्ष उत्तर।',
  path: '/hi/faq/',
  language: 'hi',
  alternateHiPath: '/hi/faq/',
  alternateEnPath: '/en/faq/',
});

export default function HindiFaqPage() {
  const faqs = getFaqs('hi');

  return (
    <PortalShell language="hi" alternateHref="/en/faq/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'मुख्य पृष्ठ', path: '/hi/' },
            { name: 'FAQ', path: '/hi/faq/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
          अक्सर पूछे जाने वाले प्रश्न (FAQ)
        </h1>
        <p className="text-base text-[#475569] mb-8">
          सभी उत्तर उपलब्ध आधिकारिक स्रोतों और प्रमुख समाचार रिपोर्टों के सत्यापन स्तर के साथ दिए गए हैं।
        </p>

        <FaqAccordion items={faqs} language="hi" />
      </div>
    </PortalShell>
  );
}
