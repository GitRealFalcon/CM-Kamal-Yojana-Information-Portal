import Link from 'next/link';
import { PortalShell } from '@/components/PortalShell';

export default function NotFoundPage() {
  return (
    <PortalShell language="hi" alternateHref="/en/">
      <section className="container-editorial py-20 text-center">
        <p className="text-sm font-semibold text-[#14532D] mb-2">404</p>
        <h1 className="text-3xl font-bold text-[#16324F] mb-3">
          पृष्ठ नहीं मिला / Page Not Found
        </h1>
        <p className="text-base text-[#475569] mb-8 max-w-lg mx-auto">
          क्षमा करें, आप जिस पृष्ठ को खोज रहे हैं वह उपलब्ध नहीं है या हटा दिया गया है।
          Sorry, the page you are looking for does not exist.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/hi/"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
          >
            हिन्दी मुख्य पृष्ठ
          </Link>
          <Link
            href="/en/"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[#16324F] bg-white px-5 text-sm font-semibold text-[#16324F] hover:bg-[#EFF4F9]"
          >
            English Home
          </Link>
        </div>
      </section>
    </PortalShell>
  );
}
