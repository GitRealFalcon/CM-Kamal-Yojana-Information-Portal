import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { EligibilityChecker } from '@/components/EligibilityChecker';
import { BeneficiaryCategories } from '@/components/BeneficiaryCategories';
import { getBeneficiaryCategories, getSources } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'पात्रता नियम एवं प्रारंभिक जांच — सीएम कमल योजना',
  description:
    'उत्तर प्रदेश सीएम कमल योजना की संभावित पात्रता शर्तें, लाभार्थी श्रेणियां और बिना किसी व्यक्तिगत डेटा संग्रह के सुरक्षित प्रारंभिक पात्रता जांच।',
  path: '/hi/patrata/',
  language: 'hi',
  alternateHiPath: '/hi/patrata/',
  alternateEnPath: '/en/eligibility/',
});

export default function HindiEligibilityPage() {
  const categories = getBeneficiaryCategories();
  const sources = getSources();

  return (
    <PortalShell language="hi" alternateHref="/en/eligibility/">
      <div className="container-editorial py-10 space-y-10">
        <div>
          <Breadcrumb
            items={[
              { name: 'मुख्य पृष्ठ', path: '/hi/' },
              { name: 'पात्रता', path: '/hi/patrata/' },
            ]}
          />
          <div className="mb-3">
            <VerificationBadge status="reported" language="hi" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            सीएम कमल योजना पात्रता नियम व श्रेणियां
          </h1>
          <p className="text-base text-[#475569] max-w-3xl">
            नीचे दी गई प्रारंभिक जांच मीडिया रिपोर्टों के आधार पर केवल सामान्य समझ के लिए है।
            अंतिम पात्रता मानदंड आधिकारिक शासनादेश (GO) में निर्धारित होंगे।
          </p>
        </div>

        <EligibilityChecker language="hi" />

        <section>
          <h2 className="text-2xl font-bold text-[#16324F] mb-4">संभावित लाभार्थी श्रेणियों का विवरण</h2>
          <BeneficiaryCategories categories={categories} sources={sources} language="hi" />
        </section>
      </div>
    </PortalShell>
  );
}
