import type { MetadataRoute } from 'next';
import { getArticles } from '@/lib/content';
import { LAST_VERIFIED_DATE, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/hi/',
    '/hi/yojana/',
    '/hi/patrata/',
    '/hi/labh/',
    '/hi/documents/',
    '/hi/aavedan-prakriya/',
    '/hi/latest-updates/',
    '/hi/faq/',
    '/en/',
    '/en/scheme/',
    '/en/eligibility/',
    '/en/benefits/',
    '/en/documents/',
    '/en/how-to-apply/',
    '/en/latest-updates/',
    '/en/faq/',
    '/about-us/',
    '/contact/',
    '/privacy-policy/',
    '/disclaimer/',
    '/editorial-policy/',
    '/corrections-policy/',
  ];

  const articleRoutes = getArticles().map((art) => ({
    url: `${SITE_URL}/${art.language}/articles/${art.slug}/`,
    lastModified: art.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: LAST_VERIFIED_DATE,
      changeFrequency: route === '/' || route === '/hi/' || route === '/en/' ? ('daily' as const) : ('weekly' as const),
      priority: route === '/' || route === '/hi/' || route === '/en/' ? 1.0 : 0.7,
    })),
    ...articleRoutes,
  ];
}
