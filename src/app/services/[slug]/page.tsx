import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Phone, MessageCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink } from '@/lib/business';
import { getPublicServices, getPublicSettings, getServiceBySlug } from '@/lib/csc-data';
import { buildCscMetadata, buildServiceJsonLd } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';
import { ServiceIcon } from '@/components/csc/ServiceIcon';
import { EnquiryForm } from '@/components/csc/EnquiryForm';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  const services = await getPublicServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return buildCscMetadata({
    title: `${service.titleEn} | ${service.titleHi}`,
    description: `${service.descriptionEn} Available at City Connect CSC in Moradabad. Call 9760440055.`,
    path: `/services/${service.slug}/`,
    lang: 'hi',
  });
}

export default async function ServiceDetailPage(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const [settings, services, service] = await Promise.all([
    getPublicSettings(),
    getPublicServices(),
    getServiceBySlug(slug),
  ]);

  if (!service) notFound();

  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    `नमस्ते City Connect! मुझे "${service.titleHi}" (${service.titleEn}) सेवा के लिए सहायता चाहिए।`,
  );

  return (
    <CscShell settings={settings}>
      <JsonLd data={buildServiceJsonLd(service, settings)} />
      <section className="container-editorial py-10 md:py-14">
        <Link
          href="/services/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C81] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>सभी सेवाएं देखें / All Services</span>
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0F4C81]">
              <ServiceIcon name={service.iconName} className="h-7 w-7" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2A44]">
              {service.titleHi}
            </h1>
            <p className="text-base font-medium text-slate-500">{service.titleEn}</p>
            <p className="text-base text-slate-700 leading-relaxed">{service.descriptionHi}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{service.descriptionEn}</p>

            {service.requiresAuthorizationNote && service.authorizationNoteHi ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{service.authorizationNoteHi}</p>
                  {service.authorizationNoteEn ? (
                    <p className="mt-1 text-xs">{service.authorizationNoteEn}</p>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={telHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0F4C81] px-5 text-sm font-semibold text-white hover:bg-[#0B3A63]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>कॉल करें: {settings.phone}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#15803D] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp पर पूछें</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EnquiryForm
              services={services}
              settings={settings}
              defaultServiceSlug={service.slug}
              sourcePage={`/services/${service.slug}/`}
            />
          </div>
        </div>
      </section>
    </CscShell>
  );
}
