import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortalShell } from '@/components/PortalShell';
import { ArticleView } from '@/components/ArticleView';
import {
  getArticleBySlug,
  getArticles,
  getRelatedArticles,
  getSourcesByIds,
} from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return getArticles('en').map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug('en', slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/en/articles/${article.slug}/`,
    language: 'en',
    alternateHiPath: article.translationSlug ? `/hi/articles/${article.translationSlug}/` : '/hi/',
    alternateEnPath: `/en/articles/${article.slug}/`,
    image: article.image,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function EnglishArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug('en', slug);
  if (!article) notFound();

  const sources = getSourcesByIds(article.sources);
  const related = getRelatedArticles(article);
  const alternateHref = article.translationSlug
    ? `/hi/articles/${article.translationSlug}/`
    : '/hi/';

  return (
    <PortalShell language="en" alternateHref={alternateHref}>
      <ArticleView article={article} sources={sources} related={related} />
    </PortalShell>
  );
}
