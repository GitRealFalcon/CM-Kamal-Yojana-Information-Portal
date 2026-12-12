import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { buildMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy / गोपनीयता नीति — CM Kamal Yojana Portal',
  description:
    'Privacy policy, cookie notice, and advertising disclosure for upkamalyojana.online. We do not collect Aadhaar, bank accounts, or OTPs.',
  path: '/privacy-policy/',
  language: 'en',
});

export default function PrivacyPolicyPage() {
  return (
    <PortalShell language="en" alternateHref="/hi/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home', path: '/en/' },
            { name: 'Privacy Policy', path: '/privacy-policy/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] mb-2">Privacy Policy &amp; Cookie Disclosure</h1>
        <p className="text-sm text-[#475569] mb-6">Last updated: 12 December 2026</p>
        <div className="prose-editorial space-y-4">
          <h2>Information We Do NOT Collect</h2>
          <p>
            upkamalyojana.online does <strong>not</strong> ask for, collect, or store Aadhaar
            numbers, bank account details, PAN cards, voter ID photos, phone numbers, or OTPs. The
            preliminary eligibility checker runs entirely inside your browser with zero storage.
          </p>
          <h2>Analytics &amp; Cookies</h2>
          <p>
            We may use privacy-respecting analytics (such as Google Analytics 4) to understand
            overall traffic trends and improve readability. Cookies may be used by third-party
            services strictly for analytics or advertising consent preferences.
          </p>
          <h2>Advertising Disclosure (Google AdSense)</h2>
          <p>
            In the future, this website may display advertisements served by Google AdSense or
            authorized partners to support independent editorial maintenance. Advertisements are
            never placed inside eligibility results or disguised as official government buttons.
            Third-party vendors may use cookies to serve ads based on prior visits. You may manage
            ad personalization via Google Ad Settings.
          </p>
          <h2>Contact</h2>
          <p>
            For privacy questions, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
