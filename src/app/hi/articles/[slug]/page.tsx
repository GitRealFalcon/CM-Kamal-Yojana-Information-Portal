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
  return getArticles('hi').map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug('hi', slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/hi/articles/${article.slug}/`,
    language: 'hi',
    alternateHiPath: `/hi/articles/${article.slug}/`,
    alternateEnPath: article.translationSlug ? `/en/articles/${article.translationSlug}/` : '/en/',
    image: article.image,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function HindiArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug('hi', slug);
  if (!article) notFound();

  const sources = getSourcesByIds(article.sources);
  const related = getRelatedArticles(article);
  const alternateHref = article.translationSlug
    ? `/en/articles/${article.translationSlug}/`
    : '/en/';

  return (
    <PortalShell language="hi" alternateHref={alternateHref}>
      <ArticleView article={article} sources={sources} related={related} />
    </PortalShell>
  );
}
