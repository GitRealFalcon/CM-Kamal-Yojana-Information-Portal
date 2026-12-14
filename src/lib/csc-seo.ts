import type { Metadata } from 'next';
import { SITE_URL, type CscService, type SiteSettings } from './business';

export function buildCscMetadata(options: {
  title: string;
  description: string;
  path: string;
  lang?: 'hi' | 'en';
  alternateHi?: string;
  alternateEn?: string;
}): Metadata {
  const canonical = `${SITE_URL}${options.path}`;
  const languages: Record<string, string> = {};
  if (options.alternateHi) languages['hi-IN'] = `${SITE_URL}${options.alternateHi}`;
  if (options.alternateEn) languages['en-IN'] = `${SITE_URL}${options.alternateEn}`;
  languages['x-default'] = `${SITE_URL}${options.alternateHi ?? '/'}`;

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: 'website',
      locale: options.lang === 'en' ? 'en_IN' : 'hi_IN',
      url: canonical,
      siteName: 'City Connect CSC — Moradabad',
      title: options.title,
      description: options.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: options.description,
    },
  };
}

/**
 * LocalBusiness structured data with ONLY accurate, verified fields.
 * Intentionally omits ratings, reviews, unverified street addresses, or government affiliation.
 */
export function buildLocalBusinessJsonLd(settings: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${settings.centreName} CSC`,
    description:
      'Common Service Centre (CSC) and digital citizen service centre in Moradabad, Uttar Pradesh providing online form filling, PAN card assistance, certificate services, and document support.',
    url: settings.websiteUrl || SITE_URL,
    telephone: `+91-${settings.phone}`,
    ...(settings.email ? { email: settings.email } : {}),
    founder: {
      '@type': 'Person',
      name: settings.ownerName,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Moradabad',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: 'Moradabad',
    },
    ...(settings.googleMapsUrl ? { hasMap: settings.googleMapsUrl } : {}),
  };
}

export function buildServiceJsonLd(service: CscService, settings: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.titleEn,
    alternateName: service.titleHi,
    description: service.descriptionEn,
    provider: {
      '@type': 'LocalBusiness',
      name: `${settings.centreName} CSC`,
      telephone: `+91-${settings.phone}`,
      areaServed: 'Moradabad, Uttar Pradesh',
    },
    areaServed: {
      '@type': 'City',
      name: 'Moradabad',
    },
    url: `${SITE_URL}/services/${service.slug}/`,
  };
}
