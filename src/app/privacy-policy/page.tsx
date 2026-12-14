import { getPublicSettings } from '@/lib/csc-data';
import { buildCscMetadata } from '@/lib/csc-seo';
import { CscShell } from '@/components/csc/CscShell';

export const dynamic = 'force-dynamic';

export const metadata = buildCscMetadata({
  title: 'Privacy Policy — गोपनीयता नीति | City Connect CSC',
  description:
    'Privacy policy and customer consent notice for City Connect CSC Moradabad (cityconnectmbd.com).',
  path: '/privacy-policy/',
  lang: 'hi',
});

export default async function PrivacyPolicyPage() {
  const settings = await getPublicSettings();

  return (
    <CscShell settings={settings}>
      <article className="container-editorial py-10 md:py-14 max-w-3xl prose-editorial">
        <h1>गोपनीयता नीति / Privacy Policy</h1>
        <p className="text-sm text-slate-500">Last updated: 14 December 2026</p>

        <h2>1. हम क्या जानकारी एकत्र करते हैं</h2>
        <p>
          जब आप हमारी वेबसाइट पर पूछताछ फॉर्म भरते हैं, तो हम केवल आपका नाम, मोबाइल नंबर, चयनित सेवा,
          पसंदीदा संपर्क माध्यम, संक्षिप्त संदेश और आपकी सहमति (consent) सुरक्षित रूप से संग्रहीत करते हैं।
        </p>

        <h2>2. हम क्या एकत्र नहीं करते</h2>
        <p>
          हम इस वेबसाइट के सामान्य पूछताछ फॉर्म के माध्यम से कभी भी <strong>आधार नंबर, OTP, पासवर्ड, बैंक खाता PIN या अनावश्यक पहचान दस्तावेज़</strong> नहीं मांगते। कृपया इन्हें किसी ऑनलाइन फॉर्म में न लिखें।
        </p>

        <h2>3. जानकारी का उपयोग</h2>
        <p>
          आपकी जानकारी का उपयोग केवल आपके द्वारा अनुरोधित सेवा के संबंध में कॉल या WhatsApp द्वारा संपर्क करने के लिए किया जाता है। हम ग्राहक डेटा को किसी तीसरे पक्ष को नहीं बेचते।
        </p>

        <h2>4. कुकीज़ और एनालिटिक्स</h2>
        <p>
          वैकल्पिक एनालिटिक्स (GA4/GTM/Meta Pixel) केवल आपकी कुकी सहमति देने पर ही सक्रिय होते हैं और इनमें कोई व्यक्तिगत पहचान जानकारी (नाम/फोन) नहीं भेजी जाती।
        </p>

        <h2>5. संपर्क करें</h2>
        <p>
          डेटा हटाने या किसी गोपनीयता प्रश्न के लिए <strong>{settings.ownerName}</strong> ({settings.centreName} CSC) से{' '}
          <strong>+91 {settings.phone}</strong> पर संपर्क करें।
        </p>
      </article>
    </CscShell>
  );
}
