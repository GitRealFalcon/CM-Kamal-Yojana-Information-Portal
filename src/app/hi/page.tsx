import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { HomePage } from '@/components/HomePage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'मुख्यमंत्री कमल योजना की पूरी जानकारी (हिन्दी) | upkamalyojana.online',
  description:
    'उत्तर प्रदेश मुख्यमंत्री कमल योजना के लाभ, ₹20,000 संभावित अनुदान बनाम ₹5–10 लाख बैंक ऋण, पात्रता नियम, दस्तावेज और आवेदन प्रक्रिया।',
  path: '/hi/',
  language: 'hi',
  alternateHiPath: '/hi/',
  alternateEnPath: '/en/',
});

export default function HindiHomePage() {
  return (
    <PortalShell language="hi" alternateHref="/en/">
      <HomePage language="hi" />
    </PortalShell>
  );
}
