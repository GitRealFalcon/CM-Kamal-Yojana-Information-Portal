import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { getSources } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { OFFICIAL_SCHEME_NAME } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Scheme Overview — CM Kamal Yojana',
  description:
    'Background, objectives, reported scope, and source verification status for Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana.',
  path: '/en/scheme/',
  language: 'en',
  alternateHiPath: '/hi/yojana/',
  alternateEnPath: '/en/scheme/',
});

export default function EnglishSchemePage() {
  const sources = getSources();

  return (
    <PortalShell language="en" alternateHref="/hi/yojana/">
      <div className="container-editorial py-10">
        <Breadcrumb
          items={[
            { name: 'Home', path: '/en/' },
            { name: 'Scheme Overview', path: '/en/scheme/' },
          ]}
        />

        <header className="mb-8 max-w-3xl">
          <div className="mb-3">
            <VerificationBadge status="reported" language="en" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            CM Kamal Yojana: Scheme Overview &amp; Background
          </h1>
          <p className="text-base sm:text-lg text-[#475569]">
            {OFFICIAL_SCHEME_NAME} is reported as a major Uttar Pradesh women’s self-employment and
            financial independence initiative.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <img
              src="/images/scheme-overview.jpg"
              alt="Indian woman small-shop owner reviewing her business notebook"
              className="w-full rounded-xl border border-[#E2E8F0] aspect-[16/9] object-cover"
            />
            <div className="prose-editorial">
              <h2>Reported Background</h2>
              <p>
                In December 2026, national outlets including Akashvani News, The Hindu, The Indian
                Express, and Mint reported details of the UP women’s entrepreneurship initiative.
              </p>
              <h2>Key Reported Pillars</h2>
              <ul>
                <li>Target reach of over 3 crore women voters across Uttar Pradesh (reported).</li>
                <li>Phased ₹20,000 initial grant reported in two ₹10,000 instalments.</li>
                <li>Collateral-free, interest-free bank loans of ₹5 lakh to ₹10 lakh for scaling enterprises (repayable loan principal).</li>
              </ul>
              <blockquote>
                Verification notice: Scheme-specific parameters on this page are based on established
                media reports. Authoritative rules take effect only through official Government Orders (GOs).
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/en/benefits/"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
              >
                Explore Benefits &amp; Loans
              </Link>
              <Link
                href="/en/eligibility/"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#16324F] bg-white px-5 text-sm font-semibold text-[#16324F] hover:bg-[#EFF4F9]"
              >
                Check Eligibility
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h2 className="text-base font-bold text-[#16324F] mb-3">Referenced Sources</h2>
            <ul className="space-y-3 text-sm">
              {sources.map((src) => (
                <li key={src.id} className="border-b border-[#E2E8F0] pb-3 last:border-b-0 last:pb-0">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#14532D] underline"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="text-xs text-[#475569] mt-0.5">{src.issuingAuthority}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </PortalShell>
  );
}
