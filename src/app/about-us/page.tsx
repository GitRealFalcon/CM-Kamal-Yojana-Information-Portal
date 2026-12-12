import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { buildMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'About Us / हमारे बारे में — CM Kamal Yojana Portal',
  description:
    'Learn about upkamalyojana.online, an independent bilingual information portal covering UP CM Kamal Yojana with transparent source verification.',
  path: '/about-us/',
  language: 'hi',
});

export default function AboutPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home / मुख्य पृष्ठ', path: '/hi/' },
            { name: 'About Us / हमारे बारे में', path: '/about-us/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] mb-4">
          हमारे बारे में / About Us
        </h1>
        <div className="prose-editorial space-y-4">
          <p>
            <strong>upkamalyojana.online</strong> एक स्वतंत्र, द्विभाषी (हिन्दी व अंग्रेज़ी) सूचना पोर्टल है।
            हमारा उद्देश्य उत्तर प्रदेश की मुख्यमंत्री कमल योजना (कर्मशील आत्मनिर्भर महिला लाभ योजना) से
            जुड़ी जानकारी को सरल भाषा और स्पष्ट स्रोत-सत्यापन के साथ पाठकों तक पहुँचाना है।
          </p>
          <h2>We Are Not a Government Website</h2>
          <p>
            This portal is operated independently for public awareness and educational purposes. It
            is <strong>not affiliated with</strong> the Government of Uttar Pradesh, the Chief
            Minister’s Office, or any political organization.
          </p>
          <h2>What We Do</h2>
          <ul>
            <li>Clearly separate <strong>Verified</strong> official orders from <strong>Reported</strong> news coverage.</li>
            <li>Distinguish non-repayable grants from repayable institutional bank loans.</li>
            <li>Warn readers against phishing sites, fake registration links, and OTP scams.</li>
          </ul>
          <p>
            Editorial contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
