import Link from 'next/link';
import { AlertTriangle, MessageCircle } from 'lucide-react';
import {
  SERVICE_CATEGORY_LABELS,
  buildWhatsAppLink,
  type ServiceCategory,
} from '@/lib/business';
import { getPublicServices, getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';
import { ServiceIcon } from '@/components/csc/ServiceIcon';

export const dynamic = 'force-dynamic';

export const metadata = buildCscMetadata({
  title: 'CSC Services in Moradabad — सभी डिजिटल सेवाएं | City Connect',
  description:
    'Explore all CSC & digital services in Moradabad: PAN card assistance, voter ID, income/caste/domicile certificates, government job forms, bill payments, and printing.',
  path: '/services/',
  lang: 'hi',
});

const CATEGORY_ORDER: ServiceCategory[] = [
  'identity',
  'government_schemes',
  'certificates',
  'jobs_exams',
  'banking_utility',
  'document_services',
];

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([
    getPublicSettings(),
    getPublicServices(),
  ]);

  return (
    <CscShell settings={settings}>
      <section className="container-editorial py-10 md:py-14 space-y-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2A44] mb-3">
            हमारी CSC एवं डिजिटल सेवाएं / Services
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            मुरादाबाद में उपलब्ध सेवाओं की श्रेणीवार सूची। जिन सेवाओं में प्राधिकरण नोट लिखा है, उनके लिए आने से पहले कृपया कॉल करके उपलब्धता की पुष्टि करें।
          </p>
        </div>

        {CATEGORY_ORDER.map((category) => {
          const items = services.filter((s) => s.category === category);
          if (items.length === 0) return null;
          const label = SERVICE_CATEGORY_LABELS[category];

          return (
            <div key={category}>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A44] mb-4 pb-2 border-b border-slate-200">
                {label.hi} <span className="text-base font-normal text-slate-500">/ {label.en}</span>
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((srv) => (
                  <article
                    key={srv.id}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0F4C81]">
                      <ServiceIcon name={srv.iconName} className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2A44] mb-1">
                      {srv.titleHi}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mb-2">{srv.titleEn}</p>
                    <p className="text-sm text-slate-600 mb-3 flex-1">{srv.descriptionHi}</p>
                    {srv.requiresAuthorizationNote && srv.authorizationNoteHi ? (
                      <div className="mb-3 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{srv.authorizationNoteHi}</span>
                      </div>
                    ) : null}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                      <Link
                        href={`/services/${srv.slug}/`}
                        className="text-sm font-semibold text-[#0F4C81] hover:underline"
                      >
                        पूछताछ करें →
                      </Link>
                      <a
                        href={buildWhatsAppLink(
                          settings.whatsapp,
                          `नमस्ते City Connect! मुझे "${srv.titleHi}" सेवा के बारे में जानकारी चाहिए।`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </CscShell>
  );
}
