import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DocumentChecklist } from '@/components/DocumentChecklist';
import { VerificationBadge } from '@/components/VerificationBadge';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'आवश्यक दस्तावेज सूची (प्रिंट करने योग्य) — सीएम कमल योजना',
  description:
    'आधार, वोटर आईडी, बैंक पासबुक व निवास प्रमाण सहित सीएम कमल योजना के लिए संभावित दस्तावेजों की प्रिंट करने योग्य चेकलिस्ट।',
  path: '/hi/documents/',
  language: 'hi',
  alternateHiPath: '/hi/documents/',
  alternateEnPath: '/en/documents/',
});

export default function HindiDocumentsPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/documents/">
      <div className="container-editorial py-10 max-w-4xl space-y-8">
        <div>
          <Breadcrumb
            items={[
              { name: 'मुख्य पृष्ठ', path: '/hi/' },
              { name: 'दस्तावेज', path: '/hi/documents/' },
            ]}
          />
          <div className="mb-3">
            <VerificationBadge status="awaiting_confirmation" language="hi" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            आवश्यक दस्तावेजों की संभावित सूची
          </h1>
          <p className="text-base text-[#475569]">
            यह चेकलिस्ट मीडिया रिपोर्टों के आधार पर केवल तैयारी के लिए दी गई है। कृपया किसी भी निजी
            वेबसाइट या व्हाट्सऐप नंबर पर अपने दस्तावेजों की फोटो या ओटीपी साझा न करें।
          </p>
        </div>

        <img
          src="/images/documents-checklist.jpg"
          alt="सुव्यवस्थित दस्तावेज फ़ोल्डर और चेकलिस्ट नोटबुक"
          className="w-full max-w-2xl rounded-xl border border-[#E2E8F0] aspect-[4/3] object-cover"
        />

        <DocumentChecklist language="hi" />
      </div>
    </PortalShell>
  );
}
