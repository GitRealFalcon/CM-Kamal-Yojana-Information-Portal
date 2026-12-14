import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock, Mail, Lock } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink, type SiteSettings } from '@/lib/business';

interface CscFooterProps {
  settings: SiteSettings;
}

export function CscFooter({ settings }: CscFooterProps) {
  const telHref = buildTelLink(settings.phone);
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'नमस्ते City Connect! मुझे आपकी सेवाओं की जानकारी चाहिए।',
  );

  return (
    <footer className="mt-16 border-t border-slate-200 bg-[#0F2A44] text-slate-100 pb-20 lg:pb-0">
      <div className="container-editorial py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B] text-[#0F2A44] font-bold text-lg">
                CC
              </div>
              <div>
                <p className="text-lg font-bold text-white">{settings.centreName}</p>
                <p className="text-xs text-slate-300">
                  Common Service Centre (CSC) · Moradabad
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-200 max-w-md mb-4">
              मुरादाबाद में छात्रों, परिवारों, किसानों और स्थानीय नागरिकों के लिए विश्वसनीय डिजिटल सेवा केंद्र।
              यह एक स्थानीय सेवा व्यवसाय है — कोई सरकारी कार्यालय या आधिकारिक सरकारी पोर्टल नहीं।
            </p>
            <p className="text-xs text-slate-300">
              संचालक / Owner: <strong className="text-white">{settings.ownerName}</strong>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#F59E0B] mb-3">त्वरित लिंक / Links</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-slate-200 hover:text-white hover:underline">होम / Home</Link></li>
              <li><Link href="/services/" className="text-slate-200 hover:text-white hover:underline">सेवाएं / Services</Link></li>
              <li><Link href="/up-kamal-yojana/" className="text-amber-200 font-semibold hover:text-white hover:underline">APPLY CM KAMAL YOJANA</Link></li>
              <li><Link href="/enquiry/" className="text-slate-200 hover:text-white hover:underline">सेवा पूछताछ / Enquiry</Link></li>
              <li><Link href="/about/" className="text-slate-200 hover:text-white hover:underline">हमारे बारे में / About Us</Link></li>
              <li><Link href="/contact/" className="text-slate-200 hover:text-white hover:underline">संपर्क करें / Contact Us</Link></li>
              <li><Link href="/privacy-policy/" className="text-slate-200 hover:text-white hover:underline">गोपनीयता नीति / Privacy</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#F59E0B] mb-3">संपर्क जानकारी / Contact</h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <a href={telHref} className="hover:underline font-medium text-white">
                  +91 {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  WhatsApp पर चैट करें
                </a>
              </li>
              {settings.email ? (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <a href={`mailto:${settings.email}`} className="hover:underline">
                    {settings.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#F59E0B] mt-0.5" aria-hidden="true" />
                <span>{settings.addressHi}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#F59E0B] mt-0.5" aria-hidden="true" />
                <span>{settings.businessHoursHi}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-5 flex flex-col gap-2 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {settings.centreName} CSC · Owner: {settings.ownerName} · Moradabad, UP.
          </p>
          <div className="flex items-center gap-4">
            <span>cityconnectmbd.com</span>
            <Link href="/admin/" className="inline-flex items-center gap-1 hover:text-white">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
