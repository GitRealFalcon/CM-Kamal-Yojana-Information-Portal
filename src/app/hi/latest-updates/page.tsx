import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { VerificationBadge } from '@/components/VerificationBadge';
import { getArticles, getUpdates } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'ताजा अपडेट और अधिसूचनाएं — सीएम कमल योजना',
  description:
    'सीएम कमल योजना से जुड़े सत्यापित और मीडिया-रिपोर्टेड अपडेट, स्रोत संदर्भ और संपादकीय लेख।',
  path: '/hi/latest-updates/',
  language: 'hi',
  alternateHiPath: '/hi/latest-updates/',
  alternateEnPath: '/en/latest-updates/',
});

export default function HindiUpdatesPage() {
  const updates = getUpdates();
  const articles = getArticles('hi');

  return (
    <PortalShell language="hi" alternateHref="/en/latest-updates/">
      <div className="container-editorial py-10 space-y-10">
        <div>
          <Breadcrumb
            items={[
              { name: 'मुख्य पृष्ठ', path: '/hi/' },
              { name: 'ताजा अपडेट', path: '/hi/latest-updates/' },
            ]}
          />
          <h1 className="text-3xl font-bold text-[#16324F] sm:text-4xl mb-2">
            ताजा अपडेट और सूचनाएं
          </h1>
          <p className="text-base text-[#475569]">
            हर अपडेट के साथ स्रोत का नाम और सत्यापन स्थिति स्पष्ट रूप से दर्ज है।
          </p>
        </div>

        <section className="space-y-4">
          {updates.map((upd) => (
            <article key={upd.id} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <VerificationBadge status={upd.verificationStatus} language="hi" />
                <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {upd.publicationDate}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#16324F] mb-2">{upd.title}</h2>
              <p className="text-sm text-[#475569] mb-3">{upd.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span>स्रोत: {upd.sourceAuthority}</span>
                {upd.articleSlugHi ? (
                  <Link
                    href={`/hi/articles/${upd.articleSlugHi}/`}
                    className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                  >
                    <span>संबंधित लेख पढ़ें</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#16324F] mb-4">सभी हिन्दी लेख</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {articles.map((art) => (
              <article key={art.slug} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <VerificationBadge status={art.verificationStatus} language="hi" />
                <h3 className="mt-3 text-base font-bold text-[#16324F]">
                  <Link href={`/hi/articles/${art.slug}/`} className="hover:text-[#14532D] hover:underline">
                    {art.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-[#475569]">{art.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PortalShell>
  );
}
