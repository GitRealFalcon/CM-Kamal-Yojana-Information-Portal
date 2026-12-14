import { getPublicServices, getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';
import { EnquiryForm } from '@/components/csc/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata = buildCscMetadata({
  title: 'Service Enquiry — सेवा अनुरोध | City Connect CSC Moradabad',
  description:
    'Submit a service enquiry to City Connect CSC in Moradabad for PAN card, online forms, certificates, government schemes, or document services.',
  path: '/enquiry/',
  lang: 'hi',
});

export default async function EnquiryPage() {
  const [settings, services] = await Promise.all([
    getPublicSettings(),
    getPublicServices(),
  ]);

  return (
    <CscShell settings={settings}>
      <section className="container-editorial py-10 md:py-14 max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2A44] mb-2">
            ऑनलाइन सेवा पूछताछ / Service Enquiry
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            अपना नाम, मोबाइल नंबर और आवश्यक सेवा चुनें। हमारी टीम कॉल या WhatsApp से संपर्क करेगी।
          </p>
        </div>

        <EnquiryForm services={services} settings={settings} sourcePage="/enquiry/" />
      </section>
    </CscShell>
  );
}
