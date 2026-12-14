import Link from 'next/link';
import { Phone, MessageCircle, ShieldCheck, Users, CheckCircle2 } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink } from '@/lib/business';
import { getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';

export const dynamic = 'force-dynamic';

export const metadata = buildCscMetadata({
  title: 'About City Connect CSC — MOHD KASEEM | Moradabad',
  description:
    'Learn about City Connect, a local Common Service Centre (CSC) in Moradabad led by MOHD KASEEM providing digital citizen services and customer support.',
  path: '/about/',
  lang: 'hi',
});

export default async function AboutPage() {
  const settings = await getPublicSettings();
  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे आपकी सेवाओं की जानकारी चाहिए।',
  );

  return (
    <CscShell settings={settings}>
      <section className="container-editorial py-10 md:py-14 max-w-4xl space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2A44] mb-3">
            हमारे बारे में / About {settings.centreName}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            <strong>{settings.centreName}</strong> मुरादाबाद, उत्तर प्रदेश में स्थित एक स्थानीय Common Service Centre (CSC) और डिजिटल सेवा केंद्र है।
            इसका संचालन <strong>{settings.ownerName}</strong> द्वारा किया जाता है।
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <Users className="h-6 w-6 text-[#0F4C81] mb-2" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#0F2A44] mb-1">स्थानीय सेवा केंद्र</h2>
            <p className="text-sm text-slate-600">
              छात्रों, किसानों, पेंशनधारकों और स्थानीय नागरिकों को डिजिटल सेवाओं में सहज सहायता।
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <CheckCircle2 className="h-6 w-6 text-[#0F4C81] mb-2" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#0F2A44] mb-1">पारदर्शी प्रक्रिया</h2>
            <p className="text-sm text-slate-600">
              हम केवल वही सेवाएं दर्शाते हैं जो उपलब्ध या प्राधिकरण के अधीन होती हैं — कोई भ्रामक दावा नहीं।
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="h-6 w-6 text-[#0F4C81] mb-2" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#0F2A44] mb-1">ग्राहक सुरक्षा</h2>
            <p className="text-sm text-slate-600">
              वेबसाइट के पूछताछ फॉर्म में कोई आधार, OTP, पासवर्ड या बैंक PIN नहीं लिया जाता।
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-xl font-bold text-[#0F2A44]">हमसे जुड़ें / Get in Touch</h2>
          <p className="text-sm text-slate-600">
            किसी भी ऑनलाइन फॉर्म, प्रमाण पत्र या सेवा उपलब्धता की पुष्टि के लिए सीधे कॉल या WhatsApp करें।
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={telHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C81] px-5 text-sm font-semibold text-white hover:bg-[#0B3A63]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#15803D] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/services/"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              सेवाएं देखें
            </Link>
          </div>
        </div>
      </section>
    </CscShell>
  );
}
