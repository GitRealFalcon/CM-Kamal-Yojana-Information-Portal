import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { createServiceSupabase, createAnonSupabase } from '@/lib/supabase';

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const statusFilter = searchParams.get('status')?.trim() || '';
  const serviceFilter = searchParams.get('service')?.trim() || '';

  let query = db
    .from('csc_enquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(500);

  if (statusFilter && statusFilter !== 'all') {
    query = query.eq('status', statusFilter);
  }
  if (serviceFilter && serviceFilter !== 'all') {
    query = query.eq('service_slug', serviceFilter);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: 'Failed to load enquiries.' }, { status: 500 });
  }

  const enquiries = (data ?? []).map((r) => ({
    id: String(r.id),
    customerName: String(r.customer_name),
    phone: String(r.phone),
    serviceSlug: String(r.service_slug),
    serviceName: String(r.service_name),
    preferredContact: r.preferred_contact === 'call' ? 'call' : 'whatsapp',
    message: String(r.message ?? ''),
    consentGiven: Boolean(r.consent_given),
    status: String(r.status),
    internalNotes: String(r.internal_notes ?? ''),
    sourcePage: String(r.source_page ?? '/'),
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));

  // Compute summary stats from all rows when unfiltered, or fetch counts directly
  const { data: allStatuses } = await db.from('csc_enquiries').select('status');
  const stats = {
    total: allStatuses?.length ?? 0,
    new: 0,
    contacted: 0,
    in_progress: 0,
    completed: 0,
    cancelled: 0,
  };
  for (const row of allStatuses ?? []) {
    const s = String(row.status) as keyof typeof stats;
    if (s in stats && s !== 'total') {
      stats[s] += 1;
    }
  }

  return NextResponse.json({ enquiries, stats });
}
