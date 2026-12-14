import type { Metadata } from 'next';
import { Inter, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/business';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'City Connect CSC — मुरादाबाद में डिजिटल सेवा एवं ऑनलाइन फॉर्म केंद्र',
    template: '%s | City Connect CSC Moradabad',
  },
  description:
    'City Connect is a Common Service Centre (CSC) in Moradabad, Uttar Pradesh led by MOHD KASEEM. Get assistance for PAN card, online forms, certificates, government schemes, and printing services.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

  return (
    <html lang="hi" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <head>
        {/* Consent-aware optional GTM / GA4 / Meta Pixel integration points */}
        {gtmId ? (
          <script
            id="gtm-script"
            dangerouslySetInnerHTML={{
              __html: `(function(){try{if(localStorage.getItem('cc_cookie_consent')!=='accepted')return;}catch(e){return;}(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');})();`,
            }}
          />
        ) : null}
        {ga4Id && !gtmId ? (
          <script
            id="ga4-script"
            dangerouslySetInnerHTML={{
              __html: `(function(){try{if(localStorage.getItem('cc_cookie_consent')!=='accepted')return;}catch(e){return;}var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${ga4Id}';document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4Id}',{anonymize_ip:true});})();`,
            }}
          />
        ) : null}
        {metaPixelId ? (
          <script
            id="meta-pixel-script"
            dangerouslySetInnerHTML={{
              __html: `(function(){try{if(localStorage.getItem('cc_cookie_consent')!=='accepted')return;}catch(e){return;}!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');})();`,
            }}
          />
        ) : null}
      </head>
      <body className="antialiased bg-[#F8FAFC] text-[#172033]">
        {children}
      </body>
    </html>
  );
}
