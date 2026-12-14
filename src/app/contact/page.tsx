import { Phone, MessageCircle, MapPin, Clock, Mail, User, ExternalLink } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink } from '@/lib/business';
import { getPublicServices, getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';
import { EnquiryForm } from '@/components/csc/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata = buildCscMetadata({
  title: 'Contact City Connect CSC — Moradabad | 9760440055',
  description:
    'Contact City Connect CSC in Moradabad. Owner: MOHD KASEEM. Call or WhatsApp 9760440055 for PAN card, online forms, certificates, and digital services.',
  path: '/contact/',
  lang: 'hi',
});

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getPublicSettings(),
    getPublicServices(),
  ]);
  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे आपसे संपर्क करना है।',
  );

  return (
    <CscShell settings={settings}>
      <section className="container-editorial py-10 md:py-14">
        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2A44] mb-2">
            संपर्क करें / Contact Us
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            किसी भी सेवा जानकारी, आवश्यक दस्तावेज़ सूची या उपलब्धता की पुष्टि के लिए संपर्क करें।
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">केंद्र / संचालक</p>
                  <p className="font-bold text-[#0F2A44]">{settings.centreName} CSC</p>
                  <p className="text-sm text-slate-700">{settings.ownerName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">मोबाइल / कॉल</p>
                  <a href={telHref} className="text-base font-bold text-[#0F4C81] hover:underline">
                    +91 {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">WhatsApp</p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#15803D] hover:underline"
                  >
                    WhatsApp पर संदेश भेजें →
                  </a>
                </div>
              </div>

              {settings.email ? (
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">ईमेल</p>
                    <a href={`mailto:${settings.email}`} className="text-sm text-[#0F4C81] hover:underline">
                      {settings.email}
                    </a>
                  </div>
                </div>
              ) : null}

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">पता / Address</p>
                  <p className="text-sm text-slate-800">{settings.addressHi}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{settings.addressEn}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">कार्य समय / Business Hours</p>
                  <p className="text-sm text-slate-800">{settings.businessHoursHi}</p>
                </div>
              </div>

              {settings.googleMapsUrl ? (
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#0F4C81] px-4 text-sm font-semibold text-[#0F4C81] hover:bg-blue-50"
                >
                  <span>Google Maps में खोलें</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              {settings.googleBusinessProfileUrl ? (
                <a
                  href={settings.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm services={services} settings={settings} sourcePage="/contact/" />
          </div>
        </div>
      </section>
    </CscShell>
  );
}
