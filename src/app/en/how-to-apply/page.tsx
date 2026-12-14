import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { buildMetadata } from '@/lib/seo';
import { OFFICIAL_PORTAL_URL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'How to Apply, cmkamal.up.gov.in & Fraud Safety — CM Kamal Yojana',
  description:
    'Guidance on the reportedly launched cmkamal.up.gov.in portal, Dec 14–22 campaign, Gram Secretariat & CSC facilitation, and avoiding fake websites.',
  path: '/en/how-to-apply/',
  language: 'en',
  alternateHiPath: '/hi/aavedan-prakriya/',
  alternateEnPath: '/en/how-to-apply/',
});

export default function EnglishApplyPage() {
  return (
    <PortalShell language="en" alternateHref="/hi/aavedan-prakriya/">
      <div className="container-editorial py-10 max-w-4xl space-y-8">
        <div>
          <Breadcrumb
            items={[
              { name: 'Home', path: '/en/' },
              { name: 'How to Apply', path: '/en/how-to-apply/' },
            ]}
          />
          <div className="mb-3">
            <VerificationBadge status="reported" language="en" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            How to Apply &amp; Official Portal Guidance
          </h1>
          <p className="text-base text-[#475569]">
            Major news reports on 14 December 2026 state that the UP government launched the official portal{' '}
            <a
              href={OFFICIAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#14532D] underline"
            >
              cmkamal.up.gov.in
            </a>
            . Reports cite a Dec 14–22 campaign (with several outlets listing Dec 15 as the start of portal-assisted submissions).
          </p>
        </div>

        <div className="rounded-xl border-2 border-[#14532D] bg-[#ECFDF3] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-[#14532D]">Official Government Portal (Reported)</p>
            <p className="text-xs text-[#172033]">
              This independent site (upkamalyojana.online) does not accept forms. Use only the .up.gov.in portal or authorized centres.
            </p>
          </div>
          <a
            href={OFFICIAL_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-source="cmkamal-official-portal"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
          >
            <span>Open cmkamal.up.gov.in</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#7F1D1D]">
            <strong>Fake Website Warning: </strong>
            No private website — including upkamalyojana.online — can submit a government
            application on your behalf. Never pay registration fees or share Aadhaar, bank details, or OTPs online. Report cyber fraud to <strong>1930</strong>.
          </p>
        </div>

        <picture>
          <source
            srcSet="/images/application-process-480.avif 480w, /images/application-process.avif 800w"
            sizes="(max-width: 1023px) 100vw, 800px"
            type="image/avif"
          />
          <source
            srcSet="/images/application-process-480.webp 480w, /images/application-process.webp 800w"
            sizes="(max-width: 1023px) 100vw, 800px"
            type="image/webp"
          />
          <img
            src="/images/application-process.jpg"
            alt="Facilitator guiding a woman through an information booklet at a local community desk"
            width={800}
            height={450}
            className="w-full rounded-xl border border-[#E2E8F0] aspect-[16/9] object-cover"
          />
        </picture>

        <div className="prose-editorial">
          <h2>Reported Application Pathway</h2>
          <ol>
            <li><strong>Prepare documents:</strong> Aadhaar card, UP Voter ID (or Form 6 receipt if voter-list entry is pending), DBT-enabled bank passbook, and photos.</li>
            <li><strong>Visit an authorized centre:</strong> Gram Panchayat Secretariats, Common Service Centres (CSCs), or designated urban local body offices.</li>
            <li><strong>Check campaign dates:</strong> Reports describe Phase 1 (Dec 14–15) and Phase 2 (Dec 21–22, 2026), with some outlets citing Dec 15 as portal submission start.</li>
            <li><strong>Collect an acknowledgement slip:</strong> Keep your reference number/receipt and retain original documents.</li>
          </ol>
          <p>
            Track official state notifications via{' '}
            <a href={OFFICIAL_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              cmkamal.up.gov.in
            </a>{' '}
            and{' '}
            <a href="https://up.gov.in/" target="_blank" rel="noopener noreferrer">
              up.gov.in
            </a>
            . Read more:{' '}
            <Link href="/en/articles/official-portal-launch-application-process/">Official Portal Launch</Link>,{' '}
            <Link href="/en/articles/application-process-step-by-step/">Step-by-Step Process</Link>, and{' '}
            <Link href="/en/articles/avoid-fake-websites-fraud-guide/">Fraud Safety Guide</Link>.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
