import {
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  type CscService,
  type ServiceCategory,
  type SiteSettings,
} from './business';
import { createAnonSupabase, createServiceSupabase } from './supabase';

function mapSettingsRow(row: Record<string, unknown>): SiteSettings {
  return {
    id: String(row.id ?? 'default'),
    centreName: String(row.centre_name ?? DEFAULT_SETTINGS.centreName),
    ownerName: String(row.owner_name ?? DEFAULT_SETTINGS.ownerName),
    phone: String(row.phone ?? DEFAULT_SETTINGS.phone),
    whatsapp: String(row.whatsapp ?? DEFAULT_SETTINGS.whatsapp),
    email: String(row.email ?? ''),
    websiteUrl: String(row.website_url ?? DEFAULT_SETTINGS.websiteUrl),
    addressHi: String(row.address_hi ?? DEFAULT_SETTINGS.addressHi),
    addressEn: String(row.address_en ?? DEFAULT_SETTINGS.addressEn),
    googleMapsUrl: String(row.google_maps_url ?? ''),
    googleBusinessProfileUrl: String(row.google_business_profile_url ?? ''),
    businessHoursHi: String(row.business_hours_hi ?? DEFAULT_SETTINGS.businessHoursHi),
    businessHoursEn: String(row.business_hours_en ?? DEFAULT_SETTINGS.businessHoursEn),
    heroHeadlineHi: String(row.hero_headline_hi ?? DEFAULT_SETTINGS.heroHeadlineHi),
    heroHeadlineEn: String(row.hero_headline_en ?? DEFAULT_SETTINGS.heroHeadlineEn),
    heroSubtitleHi: String(row.hero_subtitle_hi ?? DEFAULT_SETTINGS.heroSubtitleHi),
    heroSubtitleEn: String(row.hero_subtitle_en ?? DEFAULT_SETTINGS.heroSubtitleEn),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export function mapServiceRow(row: Record<string, unknown>): CscService {
  return {
    id: String(row.id),
    slug: String(row.slug),
    category: row.category as ServiceCategory,
    titleHi: String(row.title_hi),
    titleEn: String(row.title_en),
    descriptionHi: String(row.description_hi),
    descriptionEn: String(row.description_en),
    iconName: String(row.icon_name ?? 'FileText'),
    requiresAuthorizationNote: Boolean(row.requires_authorization_note),
    authorizationNoteHi: String(row.authorization_note_hi ?? ''),
    authorizationNoteEn: String(row.authorization_note_en ?? ''),
    isActive: Boolean(row.is_active),
    isPopular: Boolean(row.is_popular),
    sortOrder: Number(row.sort_order ?? 100),
  };
}

export async function getPublicSettings(): Promise<SiteSettings> {
  const client = createServiceSupabase() ?? createAnonSupabase();
  if (!client) return DEFAULT_SETTINGS;

  try {
    const { data, error } = await client
      .from('csc_settings')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();
    if (error || !data) return DEFAULT_SETTINGS;
    return mapSettingsRow(data as Record<string, unknown>);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getPublicServices(options?: {
  includeInactive?: boolean;
}): Promise<CscService[]> {
  const client = createServiceSupabase() ?? createAnonSupabase();
  if (!client) {
    return options?.includeInactive
      ? DEFAULT_SERVICES
      : DEFAULT_SERVICES.filter((s) => s.isActive);
  }

  try {
    let query = client.from('csc_services').select('*').order('sort_order', { ascending: true });
    if (!options?.includeInactive) {
      query = query.eq('is_active', true);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return options?.includeInactive
        ? DEFAULT_SERVICES
        : DEFAULT_SERVICES.filter((s) => s.isActive);
    }
    return data.map((row) => mapServiceRow(row as Record<string, unknown>));
  } catch {
    return options?.includeInactive
      ? DEFAULT_SERVICES
      : DEFAULT_SERVICES.filter((s) => s.isActive);
  }
}

export async function getServiceBySlug(slug: string): Promise<CscService | null> {
  const services = await getPublicServices();
  return services.find((s) => s.slug === slug) ?? null;
}
