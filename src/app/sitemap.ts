import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/business';
import { getPublicServices } from '@/lib/csc-data';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await getPublicServices();
  const now = new Date().toISOString();

  const staticRoutes = [
    { path: '/', priority: 1.0, freq: 'weekly' as const },
    { path: '/services/', priority: 0.9, freq: 'weekly' as const },
    { path: '/up-kamal-yojana/', priority: 0.9, freq: 'daily' as const },
    { path: '/enquiry/', priority: 0.9, freq: 'monthly' as const },
    { path: '/about/', priority: 0.7, freq: 'monthly' as const },
    { path: '/contact/', priority: 0.8, freq: 'monthly' as const },
    { path: '/privacy-policy/', priority: 0.4, freq: 'yearly' as const },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...services.map((srv) => ({
      url: `${SITE_URL}/services/${srv.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
