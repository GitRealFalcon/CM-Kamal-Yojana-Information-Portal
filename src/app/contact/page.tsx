import type { Metadata } from 'next';
import { Mail, ShieldCheck } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { buildMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Contact / संपर्क करें — CM Kamal Yojana Portal',
  description:
    'Contact the editorial team of upkamalyojana.online for factual corrections, official Government Order tips, or general editorial inquiries.',
  path: '/contact/',
  language: 'hi',
});

export default function ContactPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home / मुख्य पृष्ठ', path: '/hi/' },
            { name: 'Contact / संपर्क करें', path: '/contact/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] mb-4">
          संपर्क करें / Contact Editorial Desk
        </h1>
        <p className="text-base text-[#475569] mb-6">
          किसी तथ्यात्मक त्रुटि की सूचना, आधिकारिक शासनादेश (GO) लिंक साझा करने या संपादकीय प्रश्न के
          लिए हमसे ईमेल द्वारा संपर्क करें।
        </p>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-lg font-bold text-[#14532D] underline hover:text-[#16324F]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="rounded-lg border border-[#FDE68A] bg-[#FEF3C7] p-4 flex items-start gap-2.5 text-sm text-[#172033]">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#92400E] mt-0.5" aria-hidden="true" />
            <p>
              <strong>सुरक्षा सूचना / Privacy Reminder:</strong> कृपया ईमेल में अपना आधार नंबर, बैंक
              खाता संख्या, पासवर्ड, ओटीपी या व्यक्तिगत दस्तावेज कभी न भेजें। हम आवेदन स्वीकार नहीं करते।
            </p>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
