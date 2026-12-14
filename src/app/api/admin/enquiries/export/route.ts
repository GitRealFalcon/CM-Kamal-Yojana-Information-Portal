import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { createServiceSupabase, createAnonSupabase } from '@/lib/supabase';

function escapeCsvCell(value: unknown): string {
  let str = String(value ?? '').replace(/\r?\n/g, ' ');
  // Neutralize spreadsheet formula injection
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  const { data, error } = await db
    .from('csc_enquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5000);

  if (error) {
    return NextResponse.json({ error: 'Failed to export enquiries.' }, { status: 500 });
  }

  const headers = [
    'ID',
    'Created At',
    'Customer Name',
    'Phone',
    'Service',
    'Preferred Contact',
    'Status',
    'Message',
    'Internal Notes',
    'Source Page',
  ];

  const rows = (data ?? []).map((r) =>
    [
      r.id,
      r.created_at,
      r.customer_name,
      r.phone,
      r.service_name,
      r.preferred_contact,
      r.status,
      r.message,
      r.internal_notes,
      r.source_page,
    ]
      .map(escapeCsvCell)
      .join(','),
  );

  const csv = [headers.join(','), ...rows].join('\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="city-connect-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
