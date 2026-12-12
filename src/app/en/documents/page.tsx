import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DocumentChecklist } from '@/components/DocumentChecklist';
import { VerificationBadge } from '@/components/VerificationBadge';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Required Documents Checklist (Printable) — CM Kamal Yojana',
  description:
    'Indicative printable checklist of documents typically reported for CM Kamal Yojana, awaiting final Government Order confirmation.',
  path: '/en/documents/',
  language: 'en',
  alternateHiPath: '/hi/documents/',
  alternateEnPath: '/en/documents/',
});

export default function EnglishDocumentsPage() {
  return (
    <PortalShell language="en" alternateHref="/hi/documents/">
      <div className="container-editorial py-10 max-w-4xl space-y-8">
        <div>
          <Breadcrumb
            items={[
              { name: 'Home', path: '/en/' },
              { name: 'Documents', path: '/en/documents/' },
            ]}
          />
          <div className="mb-3">
            <VerificationBadge status="awaiting_confirmation" language="en" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            Indicative Required Documents Checklist
          </h1>
          <p className="text-base text-[#475569]">
            Use this printable checklist to organize documents ahead of official guidelines. Never
            upload Aadhaar, bank passbooks, or OTPs to unverified third-party websites.
          </p>
        </div>

        <img
          src="/images/documents-checklist.jpg"
          alt="Organized deep-green folder and blank checklist notebook on a warm desk"
          className="w-full max-w-2xl rounded-xl border border-[#E2E8F0] aspect-[4/3] object-cover"
        />

        <DocumentChecklist language="en" />
      </div>
    </PortalShell>
  );
}
