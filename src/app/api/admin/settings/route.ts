import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { SettingsUpdateSchema, sanitizeText } from '@/lib/csc-schemas';
import { createServiceSupabase, createAnonSupabase } from '@/lib/supabase';

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = SettingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid settings.' }, { status: 400 });
  }

  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  const s = parsed.data;
  const { error } = await db.from('csc_settings').upsert({
    id: 'default',
    centre_name: sanitizeText(s.centreName, 80),
    owner_name: sanitizeText(s.ownerName, 80),
    phone: s.phone,
    whatsapp: s.whatsapp,
    email: s.email,
    website_url: s.websiteUrl,
    address_hi: sanitizeText(s.addressHi, 300),
    address_en: sanitizeText(s.addressEn, 300),
    google_maps_url: s.googleMapsUrl,
    google_business_profile_url: s.googleBusinessProfileUrl,
    business_hours_hi: sanitizeText(s.businessHoursHi, 200),
    business_hours_en: sanitizeText(s.businessHoursEn, 200),
    hero_headline_hi: sanitizeText(s.heroHeadlineHi, 200),
    hero_headline_en: sanitizeText(s.heroHeadlineEn, 200),
    hero_subtitle_hi: sanitizeText(s.heroSubtitleHi, 400),
    hero_subtitle_en: sanitizeText(s.heroSubtitleEn, 400),
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return NextResponse.json({ error: 'Failed to update settings.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
