import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { EnquiryUpdateSchema, sanitizeText } from '@/lib/csc-schemas';
import { createServiceSupabase, createAnonSupabase } from '@/lib/supabase';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: 'Missing enquiry ID.' }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = EnquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid update.' }, { status: 400 });
  }

  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (parsed.data.status !== undefined) patch.status = parsed.data.status;
  if (parsed.data.internalNotes !== undefined) {
    patch.internal_notes = sanitizeText(parsed.data.internalNotes, 1000);
  }

  const { error } = await db.from('csc_enquiries').update(patch).eq('id', id);
  if (error) {
    return NextResponse.json({ error: 'Failed to update enquiry.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  const { error } = await db.from('csc_enquiries').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: 'Failed to delete enquiry.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
