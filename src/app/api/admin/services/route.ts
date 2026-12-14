import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { ServiceUpsertSchema, sanitizeText } from '@/lib/csc-schemas';
import { createServiceSupabase, createAnonSupabase } from '@/lib/supabase';

export async function POST(request: Request) {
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

  const parsed = ServiceUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid service data.' }, { status: 400 });
  }

  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  const d = parsed.data;
  const id = d.id || `srv-${Date.now()}`;
  const { error } = await db.from('csc_services').upsert({
    id,
    slug: d.slug,
    category: d.category,
    title_hi: sanitizeText(d.titleHi, 160),
    title_en: sanitizeText(d.titleEn, 160),
    description_hi: sanitizeText(d.descriptionHi, 500),
    description_en: sanitizeText(d.descriptionEn, 500),
    icon_name: sanitizeText(d.iconName, 40),
    requires_authorization_note: d.requiresAuthorizationNote,
    authorization_note_hi: sanitizeText(d.authorizationNoteHi, 300),
    authorization_note_en: sanitizeText(d.authorizationNoteEn, 300),
    is_active: d.isActive,
    is_popular: d.isPopular,
    sort_order: d.sortOrder,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return NextResponse.json({ error: 'Failed to save service.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id }, { status: 201 });
}
