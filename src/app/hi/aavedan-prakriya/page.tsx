import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert, ExternalLink } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'आवेदन प्रक्रिया एवं धोखाधड़ी से बचाव — सीएम कमल योजना',
  description:
    'ग्राम सचिवालय व सीएससी के माध्यम से संभावित ऑफलाइन आवेदन प्रक्रिया की जानकारी और फर्जी वेबसाइटों से सुरक्षा के नियम।',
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
            <VerificationBadge status="awaiting_confirmation" language="hi" />
          </div>
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-3">
            आवेदन प्रक्रिया: क्या अभी ऑनलाइन फॉर्म खुले हैं?
          </h1>
          <p className="text-base text-[#475569]">
            12 दिसंबर 2026 तक उत्तर प्रदेश सरकार की ओर से किसी अलग समर्पित ऑनलाइन आवेदन वेबसाइट की
            आधिकारिक पुष्टि नहीं हुई है।
          </p>
        </div>

        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#7F1D1D]">
            <strong>फर्जी पोर्टल चेतावनी: </strong>
            इस वेबसाइट (upkamalyojana.online) सहित कोई भी निजी वेबसाइट आपका सरकारी फॉर्म जमा नहीं
            कर सकती। किसी भी अनजान लिंक पर शुल्क न दें और न ही बैंक ओटीपी साझा करें।
          </p>
        </div>

        <img
          src="/images/application-process.jpg"
          alt="स्थानीय सामुदायिक सहायता केंद्र पर जानकारी प्राप्त करती हुई महिला"
          className="w-full rounded-xl border border-[#E2E8F0] aspect-[16/9] object-cover"
        />

        <div className="prose-editorial">
          <h2>संभावित आवेदन चरण (रिपोर्ट के अनुसार)</h2>
          <ol>
            <li><strong>आधिकारिक शासनादेश (GO) की प्रतीक्षा करें:</strong> अंतिम नियम व तिथि केवल सरकारी अधिसूचना में जारी होगी।</li>
            <li><strong>स्थानीय केंद्र से संपर्क करें:</strong> रिपोर्टों के अनुसार ग्राम सचिवालय, कॉमन सर्विस सेंटर (CSC) या शहरी निकाय कार्यालय में शिविर लग सकते हैं।</li>
            <li><strong>दस्तावेज जांच कर लें:</strong> केवल अपनी सुरक्षित प्रति लेकर अधिकृत केंद्र पर ही जाएं।</li>
            <li><strong>रसीद प्राप्त करें:</strong> यदि कोई ऑफलाइन आवेदन जमा होता है, तो पावती/रसीद अवश्य लें।</li>
          </ol>
          <p>
            ताजा आधिकारिक सूचना के लिए केवल{' '}
            <a
              href="https://up.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1"
            >
              <span>up.gov.in</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>{' '}
            की जांच करें। हमारी{' '}
            <Link href="/hi/articles/farzi-website-se-bachav/">धोखाधड़ी से बचाव गाइड</Link> अवश्य पढ़ें।
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
