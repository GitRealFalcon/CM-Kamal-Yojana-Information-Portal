import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
  ShieldCheck,
  Users,
  Zap,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import {
  DEFAULT_FAQS,
  buildTelLink,
  buildWhatsAppLink,
} from '@/lib/business';
import { getPublicServices, getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';
import { ServiceIcon } from '@/components/csc/ServiceIcon';
import { EnquiryForm } from '@/components/csc/EnquiryForm';

export const dynamic = 'force-static';

export const metadata = buildCscMetadata({
  title: 'City Connect CSC — मुरादाबाद में डिजिटल सेवा एवं ऑनलाइन फॉर्म केंद्र',
  description:
    'CSC Centre in Moradabad, Uttar Pradesh. PAN card assistance, online form filling, income/caste/domicile certificates, government scheme applications, bill payments, and document services. Call 9760440055.',
  path: '/',
  lang: 'hi',
});

export default async function HomePage() {
  const [settings, services] = await Promise.all([
    getPublicSettings(),
    getPublicServices(),
  ]);

  const popularServices = services.filter((s) => s.isPopular).slice(0, 6);
  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे आपकी CSC / डिजिटल सेवा की जानकारी चाहिए।',
  );

  return (
    <CscShell settings={settings}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2A44] via-[#0F4C81] to-[#135C9B] text-white">
        <div className="container-editorial py-12 md:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-amber-200 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>Common Service Centre (CSC) · मुरादाबाद, उत्तर प्रदेश</span>
              </div>

              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl mb-4">
                {settings.heroHeadlineHi}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed mb-7 max-w-2xl">
                {settings.heroSubtitleHi}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={telHref}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 text-sm font-bold text-[#0F2A44] shadow-sm transition-colors hover:bg-amber-400"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>कॉल करें: {settings.phone}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp पर बात करें</span>
                </a>
                <Link
                  href="/up-kamal-yojana/"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#0F2A44] shadow-sm transition-colors hover:bg-amber-50"
                >
                  <span>APPLY CM KAMAL YOJANA</span>
                  <ArrowRight className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>सभी सेवाएं देखें</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-200 mb-3">
                  त्वरित जानकारी / Centre Info
                </p>
                <ul className="space-y-3 text-sm text-slate-100">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>केंद्र का नाम: <strong className="text-white">{settings.centreName} CSC</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>संचालक / Owner: <strong className="text-white">{settings.ownerName}</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>सेवा क्षेत्र: <strong className="text-white">मुरादाबाद, उत्तर प्रदेश</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>{settings.businessHoursHi}</span>
                  </li>
                </ul>
                <Link
                  href="/enquiry/"
                  className="mt-5 inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-[#0F2A44] hover:bg-slate-100"
                >
                  <span>ऑनलाइन पूछताछ भेजें</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="container-editorial py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A44]">
              लोकप्रिय डिजिटल सेवाएं / Popular Services
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              छात्रों, परिवारों और स्थानीय नागरिकों के लिए उपयोगी सेवाएं।
            </p>
          </div>
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:underline"
          >
            <span>सभी {services.length} सेवाएं देखें</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((srv) => (
            <div
              key={srv.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0F4C81]">
                <ServiceIcon name={srv.iconName} className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F2A44] mb-1.5">
                {srv.titleHi}
              </h3>
              <p className="text-xs font-medium text-slate-500 mb-2">{srv.titleEn}</p>
              <p className="text-sm text-slate-600 mb-4 flex-1">{srv.descriptionHi}</p>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <Link
                  href={`/services/${srv.slug}/`}
                  className="text-sm font-semibold text-[#0F4C81] hover:underline"
                >
                  विवरण व पूछताछ →
                </Link>
                <a
                  href={buildWhatsAppLink(
                    settings.whatsapp,
                    `नमस्ते City Connect! मुझे "${srv.titleHi}" सेवा के लिए जानकारी चाहिए।`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#15803D] hover:underline"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose City Connect */}
      <section className="border-y border-slate-200 bg-white py-12 md:py-16">
        <div className="container-editorial">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A44] mb-2">
              City Connect क्यों चुनें?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              पारदर्शी जानकारी, सुरक्षित डेटा हैंडलिंग और मुरादाबाद में व्यक्तिगत सहायता।
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Users,
                title: 'स्थानीय व सीधी सहायता',
                desc: 'संचालक MOHD KASEEM के नेतृत्व में स्थानीय ग्राहकों के लिए सीधा मार्गदर्शन।',
              },
              {
                icon: Zap,
                title: 'तेज़ व आसान संपर्क',
                desc: 'एक क्लिक में कॉल, WhatsApp या ऑनलाइन पूछताछ सुविधा।',
              },
              {
                icon: ShieldCheck,
                title: 'गोपनीयता व सुरक्षा',
                desc: 'हमारी वेबसाइट पर आधार, OTP या बैंक PIN कभी नहीं मांगा जाता।',
              },
              {
                icon: CheckCircle2,
                title: 'सही जानकारी',
                desc: 'जो सेवाएं प्राधिकरण के अधीन हैं, उनकी स्पष्ट पूर्व-पुष्टि की जाती है।',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <Icon className="h-6 w-6 text-[#0F4C81] mb-3" aria-hidden="true" />
                  <h3 className="text-base font-bold text-[#0F2A44] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Generation Enquiry Section */}
      <section className="container-editorial py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A44]">
              संपर्क व स्थान / Contact &amp; Location
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              किसी भी ऑनलाइन फॉर्म, प्रमाण पत्र या डिजिटल सेवा की जानकारी के लिए आज ही संपर्क करें या फॉर्म भरें।
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 text-sm text-slate-700">
              <p><strong>केंद्र:</strong> {settings.centreName} CSC</p>
              <p><strong>संचालक:</strong> {settings.ownerName}</p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
                <a href={telHref} className="font-semibold text-[#0F4C81] hover:underline">
                  +91 {settings.phone}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#0F4C81] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{settings.addressHi}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-[#0F4C81] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{settings.businessHoursHi}</span>
              </p>
              {settings.googleMapsUrl ? (
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F4C81] underline"
                >
                  Google Maps पर रास्ता देखें →
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm services={services} settings={settings} sourcePage="/" compact />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200 bg-white py-12 md:py-16">
        <div className="container-editorial max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A44] mb-6">
            अक्सर पूछे जाने वाले प्रश्न / FAQs
          </h2>
          <div className="space-y-3">
            {DEFAULT_FAQS.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm sm:text-base font-semibold text-[#0F2A44]">
                  <span>{faq.questionHi}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm text-slate-700 leading-relaxed">{faq.answerHi}</p>
                <p className="mt-1.5 text-xs text-slate-500">{faq.answerEn}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </CscShell>
  );
}
