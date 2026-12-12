import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { HomePage } from '@/components/HomePage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'मुख्यमंत्री कमल योजना की पूरी जानकारी | upkamalyojana.online',
  description:
    'उत्तर प्रदेश मुख्यमंत्री कमल योजना (कर्मशील आत्मनिर्भर महिला लाभ योजना) के लाभ, पात्रता, आवश्यक दस्तावेज और आवेदन प्रक्रिया की स्वतंत्र और स्रोत-आधारित जानकारी।',
  path: '/',
  language: 'hi',
  alternateHiPath: '/hi/',
  alternateEnPath: '/en/',
});

export default function RootPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/">
      <HomePage language="hi" />
    </PortalShell>
  );
}
