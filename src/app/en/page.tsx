import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { HomePage } from '@/components/HomePage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'CM Kamal Yojana — Independent Information Portal | upkamalyojana.online',
  description:
    'Independent English guide to Uttar Pradesh CM Kamal Yojana: ₹20,000 reported grant vs. ₹5–10 lakh bank loan, eligibility, documents, and official sources.',
  path: '/en/',
  language: 'en',
  alternateHiPath: '/hi/',
  alternateEnPath: '/en/',
});

export default function EnglishHomePage() {
  return (
    <PortalShell language="en" alternateHref="/hi/">
      <HomePage language="en" />
    </PortalShell>
  );
}
