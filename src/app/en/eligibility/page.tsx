import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { EligibilityChecker } from '@/components/EligibilityChecker';
import { BeneficiaryCategories } from '@/components/BeneficiaryCategories';
import { getBeneficiaryCategories, getSources } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Eligibility Criteria & Checker — CM Kamal Yojana',
  description:
    'Reported eligibility conditions, potential beneficiary categories, and a privacy-first preliminary eligibility checker with zero data collection.',
  path: '/en/eligibility/',
  language: 'en',
  alternateHiPath: '/hi/patrata/',
  alternateEnPath: '/en/eligibility/',
});

export default function EnglishEligibilityPage() {
  const categories = getBeneficiaryCategories();
  const sources = getSources();

  return (
    <PortalShell language="en" alternateHref="/hi/patrata/">
      <div className="container-editorial py-10 space-y-10">
        <div>
          <Breadcrumb
            items={[
              { name: 'Home', path: '/en/' },
              { name: 'Eligibility', path: '/en/eligibility/' },
            ]}
          />
          <div className="mb-3">
            <VerificationBadge status="reported" language="en" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            Eligibility Criteria &amp; Preliminary Checker
          </h1>
          <p className="text-base text-[#475569] max-w-3xl">
            This checker reflects reported baseline criteria for informational understanding only.
            Final eligibility rules await official Government Order publication.
          </p>
        </div>

        <EligibilityChecker language="en" />

        <section>
          <h2 className="text-2xl font-bold text-[#16324F] mb-4">
            Potential Beneficiary Categories
          </h2>
          <BeneficiaryCategories categories={categories} sources={sources} language="en" />
        </section>
      </div>
    </PortalShell>
  );
}
