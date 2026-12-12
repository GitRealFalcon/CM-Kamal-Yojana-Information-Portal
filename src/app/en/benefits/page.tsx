import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FinancialTimeline } from '@/components/FinancialTimeline';
import { VerificationBadge } from '@/components/VerificationBadge';
import { getFinancialSteps } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Benefits & Financial Assistance (Grant vs. Loan) — CM Kamal Yojana',
  description:
    'Step-by-step financial timeline distinguishing the reported ₹20,000 grant from ₹5–10 lakh repayable institutional bank loans.',
  path: '/en/benefits/',
  language: 'en',
  alternateHiPath: '/hi/labh/',
  alternateEnPath: '/en/benefits/',
});

export default function EnglishBenefitsPage() {
  const steps = getFinancialSteps();

  return (
    <PortalShell language="en" alternateHref="/hi/labh/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home', path: '/en/' },
            { name: 'Benefits', path: '/en/benefits/' },
          ]}
        />
        <div className="mb-3">
          <VerificationBadge status="reported" language="en" />
        </div>
        <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
          Benefits &amp; Financial Assistance: Grant vs. Bank Loan
        </h1>
        <p className="text-base text-[#475569] mb-8">
          A transparent timeline separating non-repayable grant instalments, training stages,
          conditional milestones, and institutional bank loans.
        </p>

        <FinancialTimeline steps={steps} language="en" />
      </div>
    </PortalShell>
  );
}
