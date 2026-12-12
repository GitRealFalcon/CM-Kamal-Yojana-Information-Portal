import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FaqAccordion } from '@/components/FaqAccordion';
import { getFaqs } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions — CM Kamal Yojana',
  description:
    'Honest, source-backed answers to common questions about CM Kamal Yojana grants, loans, eligibility, and official portal status.',
  path: '/en/faq/',
  language: 'en',
  alternateHiPath: '/hi/faq/',
  alternateEnPath: '/en/faq/',
});

export default function EnglishFaqPage() {
  const faqs = getFaqs('en');

  return (
    <PortalShell language="en" alternateHref="/hi/faq/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home', path: '/en/' },
            { name: 'FAQ', path: '/en/faq/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-base text-[#475569] mb-8">
          Each answer displays its verification status based on authoritative government sources
          versus established media reporting.
        </p>

        <FaqAccordion items={faqs} language="en" />
      </div>
    </PortalShell>
  );
}
