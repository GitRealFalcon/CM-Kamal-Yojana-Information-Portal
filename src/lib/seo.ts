import type { Metadata } from 'next';
import { SITE_NAME_EN, SITE_NAME_HI, SITE_URL } from './site';
import type { Article, Language } from './schemas';

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  language: Language;
  alternateHiPath?: string;
  alternateEnPath?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildMetadata(options: MetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${options.path}`;
  const ogImage = options.image ? `${SITE_URL}${options.image}` : `${SITE_URL}/images/og-banner.jpg`;
  const siteName = options.language === 'hi' ? SITE_NAME_HI : SITE_NAME_EN;

  const languages: Record<string, string> = {};
  if (options.alternateHiPath) {
    languages['hi-IN'] = `${SITE_URL}${options.alternateHiPath}`;
  }
  if (options.alternateEnPath) {
    languages['en-IN'] = `${SITE_URL}${options.alternateEnPath}`;
  }
  languages['x-default'] = `${SITE_URL}${options.alternateHiPath ?? '/hi/'}`;

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      type: options.type ?? 'website',
      locale: options.language === 'hi' ? 'hi_IN' : 'en_IN',
      url: canonicalUrl,
      siteName,
      title: options.title,
      description: options.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: options.title,
        },
      ],
      ...(options.type === 'article' && options.publishedTime
        ? {
            publishedTime: options.publishedTime,
            modifiedTime: options.modifiedTime ?? options.publishedTime,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: options.description,
      images: [ogImage],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CM Kamal Yojana Information Portal',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-mark.svg`,
    description:
      'Independent bilingual editorial information portal covering Uttar Pradesh CM Kamal Yojana (Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana). Not affiliated with the Government of Uttar Pradesh.',
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CM Kamal Yojana — upkamalyojana.online',
    url: SITE_URL,
    inLanguage: ['hi-IN', 'en-IN'],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildArticleJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    inLanguage: article.language === 'hi' ? 'hi-IN' : 'en-IN',
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'CM Kamal Yojana Information Portal',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-mark.svg`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/${article.language}/articles/${article.slug}/`,
    image: article.image ? `${SITE_URL}${article.image}` : `${SITE_URL}/images/og-banner.jpg`,
  };
}
