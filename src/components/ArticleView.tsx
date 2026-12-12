import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Calendar, UserCheck, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import type { Article, GovernmentSource } from '@/lib/schemas';
import { buildArticleJsonLd } from '@/lib/seo';
import { Breadcrumb } from './Breadcrumb';
import { JsonLd } from './JsonLd';
import { VerificationBadge } from './VerificationBadge';
import { AdSlot } from './AdSlot';
import { ArticleViewTracker } from './ArticleViewTracker';

interface ArticleViewProps {
  article: Article;
  sources: GovernmentSource[];
  related: Article[];
}

function extractHeadings(markdown: string): string[] {
  return markdown
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => line.replace(/^##\s+/, '').trim());
}

export function ArticleView({ article, sources, related }: ArticleViewProps) {
  const isHi = article.language === 'hi';
  const headings = extractHeadings(article.content);
  const homePath = isHi ? '/hi/' : '/en/';

  return (
    <div className="container-editorial py-8">
      <JsonLd data={buildArticleJsonLd(article)} />
      <ArticleViewTracker
        slug={article.slug}
        title={article.title}
        language={article.language}
        verificationStatus={article.verificationStatus}
      />

      <Breadcrumb
        items={[
          { name: isHi ? 'मुख्य पृष्ठ' : 'Home', path: homePath },
          {
            name: isHi ? 'लेख' : 'Articles',
            path: isHi ? '/hi/latest-updates/' : '/en/latest-updates/',
          },
          { name: article.title, path: `/${article.language}/articles/${article.slug}/` },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8 min-w-0">
          <header className="mb-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <VerificationBadge status={article.verificationStatus} language={article.language} />
              <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi
                  ? `${article.readingTimeMinutes} मिनट पठन`
                  : `${article.readingTimeMinutes} min read`}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-[#16324F] sm:text-4xl leading-tight mb-3">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-4">
              {article.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#E2E8F0] py-3 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                {isHi ? `अद्यतन: ${article.updatedAt}` : `Updated: ${article.updatedAt}`}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                {article.author}
              </span>
              {article.reviewer ? (
                <span>
                  {isHi ? `समीक्षक: ${article.reviewer}` : `Reviewed by: ${article.reviewer}`}
                </span>
              ) : null}
            </div>
          </header>

          {article.image ? (
            <div className="mb-6 overflow-hidden rounded-xl border border-[#E2E8F0]">
              <picture>
                {article.image.endsWith('.jpg') ? (
                  <>
                    <source
                      srcSet={`${article.image.replace(/\.jpg$/, '-480.avif')} 480w, ${article.image.replace(/\.jpg$/, '.avif')} 800w`}
                      sizes="(max-width: 1023px) 100vw, 66vw"
                      type="image/avif"
                    />
                    <source
                      srcSet={`${article.image.replace(/\.jpg$/, '-480.webp')} 480w, ${article.image.replace(/\.jpg$/, '.webp')} 800w`}
                      sizes="(max-width: 1023px) 100vw, 66vw"
                      type="image/webp"
                    />
                  </>
                ) : null}
                <img
                  src={article.image}
                  alt={article.imageAlt ?? article.title}
                  width={800}
                  height={450}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="h-auto w-full object-cover aspect-[16/9]"
                />
              </picture>
            </div>
          ) : null}

          {headings.length > 0 ? (
            <nav
              aria-label={isHi ? 'विषय सूची' : 'Table of contents'}
              className="mb-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <h2 className="text-sm font-bold text-[#16324F] mb-2">
                {isHi ? 'इस लेख में' : 'In this article'}
              </h2>
              <ul className="space-y-1 text-sm text-[#14532D] list-disc pl-5">
                {headings.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </nav>
          ) : null}

          <AdSlot slotId="article-intro" language={article.language} />

          <div className="prose-editorial text-base sm:text-[17px]">
            <MDXRemote source={article.content} />
          </div>

          <section className="mt-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <h2 className="text-lg font-bold text-[#16324F] mb-3">
              {isHi ? 'संदर्भित स्रोत' : 'Referenced Sources'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {sources.map((src) => (
                <li key={src.id} className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-source={src.id}
                      className="inline-flex items-center gap-1 font-semibold text-[#14532D] underline hover:text-[#16324F]"
                    >
                      <span>{isHi && src.titleHi ? src.titleHi : src.title}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <p className="text-xs text-[#475569]">
                      {src.issuingAuthority} · {src.publishedAt}
                    </p>
                  </div>
                  <VerificationBadge status={src.verificationStatus} language={article.language} />
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h2 className="text-base font-bold text-[#16324F] mb-3">
              {isHi ? 'संबंधित लेख' : 'Related Guides'}
            </h2>
            <ul className="space-y-3">
              {related.map((item) => (
                <li key={item.slug} className="border-b border-[#E2E8F0] pb-3 last:border-b-0 last:pb-0">
                  <Link
                    href={`/${item.language}/articles/${item.slug}/`}
                    className="group block"
                  >
                    <p className="text-sm font-semibold text-[#16324F] group-hover:text-[#14532D] group-hover:underline">
                      {item.title}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#14532D]">
                      <span>{isHi ? 'पढ़ें' : 'Read'}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <AdSlot slotId="article-sidebar" language={article.language} format="sidebar" />
        </aside>
      </div>
    </div>
  );
}
