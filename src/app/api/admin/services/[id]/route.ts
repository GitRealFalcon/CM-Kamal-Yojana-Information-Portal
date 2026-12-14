import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { createServiceSupabase, createAnonSupabase } from '@/lib/supabase';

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

  const { error } = await db.from('csc_services').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: 'Failed to delete service.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
