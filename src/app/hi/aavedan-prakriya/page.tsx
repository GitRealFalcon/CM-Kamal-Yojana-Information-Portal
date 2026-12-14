import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { buildMetadata } from '@/lib/seo';
import { OFFICIAL_PORTAL_URL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'आवेदन प्रक्रिया, cmkamal.up.gov.in एवं धोखाधड़ी से बचाव — सीएम कमल योजना',
  description:
    '14 दिसंबर 2026 को रिपोर्ट किए गए आधिकारिक पोर्टल cmkamal.up.gov.in, ग्राम सचिवालय व सीएससी के माध्यम से आवेदन प्रक्रिया और सुरक्षा नियम।',
  path: '/hi/aavedan-prakriya/',
  language: 'hi',
  alternateHiPath: '/hi/aavedan-prakriya/',
  alternateEnPath: '/en/how-to-apply/',
});

export default function HindiApplyPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/how-to-apply/">
      <div className="container-editorial py-10 max-w-4xl space-y-8">
        <div>
          <Breadcrumb
            items={[
              { name: 'मुख्य पृष्ठ', path: '/hi/' },
              { name: 'आवेदन प्रक्रिया', path: '/hi/aavedan-prakriya/' },
            ]}
          />
          <div className="mb-3">
            <VerificationBadge status="reported" language="hi" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            आवेदन प्रक्रिया एवं आधिकारिक पोर्टल मार्गदर्शन
          </h1>
          <p className="text-base text-[#475569]">
            14 दिसंबर 2026 की प्रमुख समाचार रिपोर्टों के अनुसार उत्तर प्रदेश सरकार ने आधिकारिक पोर्टल{' '}
            <a
              href={OFFICIAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#14532D] underline"
            >
              cmkamal.up.gov.in
            </a>{' '}
            लॉन्च किया है। अभियान अवधि 14–22 दिसंबर 2026 रिपोर्ट की गई है (कुछ रिपोर्टों में 15 दिसंबर को पोर्टल आवेदन की शुरुआत कहा गया है)।
          </p>
        </div>

        <div className="rounded-xl border-2 border-[#14532D] bg-[#ECFDF3] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-[#14532D]">आधिकारिक सरकारी पोर्टल (रिपोर्ट के अनुसार)</p>
            <p className="text-xs text-[#172033]">
              यह स्वतंत्र साइट (upkamalyojana.online) कोई फॉर्म नहीं लेती। केवल .up.gov.in पोर्टल या अधिकृत केंद्र पर जाएं।
            </p>
          </div>
          <a
            href={OFFICIAL_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-source="cmkamal-official-portal"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
          >
            <span>cmkamal.up.gov.in खोलें</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#7F1D1D]">
            <strong>फर्जी पोर्टल चेतावनी: </strong>
            इस वेबसाइट (upkamalyojana.online) सहित कोई भी निजी वेबसाइट आपका सरकारी फॉर्म जमा नहीं
            कर सकती। किसी भी अनजान लिंक पर शुल्क, आधार, बैंक खाता या OTP साझा न करें। ठगी होने पर <strong>1930</strong> पर कॉल करें।
          </p>
        </div>

        <picture>
          <source
            srcSet="/images/application-process-480.avif 480w, /images/application-process.avif 800w"
            sizes="(max-width: 1023px) 100vw, 800px"
            type="image/avif"
          />
          <source
            srcSet="/images/application-process-480.webp 480w, /images/application-process.webp 800w"
            sizes="(max-width: 1023px) 100vw, 800px"
            type="image/webp"
          />
          <img
            src="/images/application-process.jpg"
            alt="स्थानीय सामुदायिक सहायता केंद्र पर जानकारी प्राप्त करती हुई महिला"
            width={800}
            height={450}
            className="w-full rounded-xl border border-[#E2E8F0] aspect-[16/9] object-cover"
          />
        </picture>

        <div className="prose-editorial">
          <h2>कहां और कैसे आवेदन करें (रिपोर्ट के अनुसार)</h2>
          <ol>
            <li><strong>दस्तावेज तैयार रखें:</strong> आधार कार्ड, उत्तर प्रदेश वोटर आईडी (या नाम लंबित होने पर फॉर्म-6 रसीद), DBT-सक्रिय बैंक पासबुक और फोटो।</li>
            <li><strong>अधिकृत केंद्र पर जाएं:</strong> ग्राम पंचायत सचिवालय, कॉमन सर्विस सेंटर (CSC) या नगर निकाय कार्यालय।</li>
            <li><strong>अभियान तिथियां समझें:</strong> रिपोर्टों में चरण-1 (14–15 दिसंबर) व चरण-2 (21–22 दिसंबर 2026) तथा कुछ रिपोर्टों में 15 दिसंबर से ऑनलाइन प्रविष्टि शुरू होने का उल्लेख है।</li>
            <li><strong>पावती रसीद प्राप्त करें:</strong> फॉर्म जमा होने के बाद संदर्भ संख्या या रसीद अवश्य लें और मूल दस्तावेज वापस अपने पास रखें।</li>
          </ol>
          <p>
            ताजा आधिकारिक सूचना के लिए{' '}
            <a href={OFFICIAL_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              cmkamal.up.gov.in
            </a>{' '}
            और{' '}
            <a href="https://up.gov.in/" target="_blank" rel="noopener noreferrer">
              up.gov.in
            </a>{' '}
            देखें। विस्तृत लेख पढ़ें:{' '}
            <Link href="/hi/articles/adhikarik-portal-launch-aavedan-prakriya/">आधिकारिक पोर्टल लॉन्च</Link>,{' '}
            <Link href="/hi/articles/aavedan-prakriya-step-by-step/">चरण-दर-चरण प्रक्रिया</Link> और{' '}
            <Link href="/hi/articles/farzi-website-se-bachav/">धोखाधड़ी से बचाव गाइड</Link>।
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
