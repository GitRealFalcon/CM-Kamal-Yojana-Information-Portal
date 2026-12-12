import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'How to Apply & Fraud Safety — CM Kamal Yojana',
  description:
    'Guidance on reported offline facilitation via Gram Sachivalayas and CSCs, plus how to avoid fake registration websites.',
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
            <VerificationBadge status="awaiting_confirmation" language="en" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            How to Apply: Official Portal Status &amp; Reported Steps
          </h1>
          <p className="text-base text-[#475569]">
            As of 12 December 2026, no dedicated official online registration portal for CM Kamal
            Yojana has been confirmed.
          </p>
        </div>

        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#7F1D1D]">
            <strong>Fake Website Warning: </strong>
            No private website — including upkamalyojana.online — can submit a government
            application on your behalf. Never pay registration fees or share OTPs online.
          </p>
        </div>

        <img
          src="/images/application-process.jpg"
          alt="Facilitator guiding a woman through an information booklet at a local community desk"
          className="w-full rounded-xl border border-[#E2E8F0] aspect-[16/9] object-cover"
        />

        <div className="prose-editorial">
          <h2>Reported Application Pathway</h2>
          <ol>
            <li><strong>Wait for the official Government Order (GO):</strong> Final dates and forms will be announced officially.</li>
            <li><strong>Check authorized local offices:</strong> Reports point to offline camps via Gram Sachivalayas, Common Service Centres (CSCs), and urban local bodies.</li>
            <li><strong>Carry organized copies:</strong> Bring documents only to verified official counters.</li>
            <li><strong>Collect an acknowledgment receipt:</strong> Keep proof whenever an offline form is submitted.</li>
          </ol>
          <p>
            Track official state notifications exclusively via{' '}
            <a
              href="https://up.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1"
            >
              <span>up.gov.in</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            . Also read our{' '}
            <Link href="/en/articles/avoid-fake-websites-fraud-guide/">fraud safety guide</Link>.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
