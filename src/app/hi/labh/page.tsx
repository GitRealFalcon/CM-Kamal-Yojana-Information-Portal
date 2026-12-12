import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FinancialTimeline } from '@/components/FinancialTimeline';
import { VerificationBadge } from '@/components/VerificationBadge';
import { getFinancialSteps } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'लाभ एवं वित्तीय सहायता (अनुदान बनाम ऋण) — सीएम कमल योजना',
  description:
    'सीएम कमल योजना के तहत संभावित ₹20,000 अनुदान किस्तों और ₹5–10 लाख बैंक ऋण का चरणबद्ध और पारदर्शी विश्लेषण।',
  path: '/hi/labh/',
  language: 'hi',
  alternateHiPath: '/hi/labh/',
  alternateEnPath: '/en/benefits/',
});

export default function HindiBenefitsPage() {
  const steps = getFinancialSteps();

  return (
    <PortalShell language="hi" alternateHref="/en/benefits/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'मुख्य पृष्ठ', path: '/hi/' },
            { name: 'लाभ व वित्तीय सहायता', path: '/hi/labh/' },
          ]}
        />
        <div className="mb-3">
          <VerificationBadge status="reported" language="hi" />
        </div>
        <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
          लाभ एवं वित्तीय सहायता: अनुदान बनाम बैंक ऋण
        </h1>
        <p className="text-base text-[#475569] mb-8">
          यह समय-रेखा (Timeline) रिपोर्ट किए गए प्रत्यक्ष अनुदान, प्रशिक्षण चरण, शर्त-आधारित दूसरी किस्त
          और संस्थागत बैंक ऋण के बीच स्पष्ट अंतर दर्शाती है।
        </p>

        <FinancialTimeline steps={steps} language="hi" />
      </div>
    </PortalShell>
  );
}
