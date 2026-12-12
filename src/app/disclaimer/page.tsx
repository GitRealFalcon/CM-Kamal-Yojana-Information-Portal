import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Disclaimer / अस्वीकरण — CM Kamal Yojana Portal',
  description:
    'Independent publisher disclaimer confirming that upkamalyojana.online is not affiliated with the Government of Uttar Pradesh.',
  path: '/disclaimer/',
  language: 'hi',
});

export default function DisclaimerPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home / मुख्य पृष्ठ', path: '/hi/' },
            { name: 'Disclaimer / अस्वीकरण', path: '/disclaimer/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] mb-4">अस्वीकरण / Disclaimer</h1>
        <div className="prose-editorial space-y-4">
          <p>
            <strong>upkamalyojana.online</strong> एक स्वतंत्र सूचना वेबसाइट है। यह उत्तर प्रदेश सरकार,
            किसी राज्य या केंद्रीय मंत्रालय, या किसी राजनीतिक दल से संबद्ध नहीं है।
          </p>
          <p>
            <strong>No Government Affiliation:</strong> This website is not an official government
            portal. We do not use official government emblems or seals, do not accept government
            scheme applications, and do not charge any fee.
          </p>
          <p>
            While we strive for accuracy by labeling every item as <em>Verified</em>,{' '}
            <em>Reported</em>, <em>Awaiting confirmation</em>, or <em>Outdated</em>, readers must
            always confirm final rules, eligibility, amounts, and deadlines directly through
            official Government of Uttar Pradesh notifications at{' '}
            <a href="https://up.gov.in/" target="_blank" rel="noopener noreferrer">
              up.gov.in
            </a>
            .
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
