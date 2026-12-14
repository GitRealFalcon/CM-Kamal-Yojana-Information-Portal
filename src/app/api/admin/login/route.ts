import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, adminCookieOptions } from '@/lib/auth';
import { AdminLoginSchema } from '@/lib/csc-schemas';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createAnonSupabase, createServiceSupabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase authentication is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.' },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin_login:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please wait a minute.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = AdminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid credentials.' },
      { status: 400 },
    );
  }

  const anon = createAnonSupabase();
  if (!anon) {
    return NextResponse.json({ error: 'Auth service unavailable.' }, { status: 503 });
  }

  const { data, error } = await anon.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.session || !data.user) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const db = createServiceSupabase() ?? anon;
  const { data: profile } = await db
    .from('csc_profiles')
    .select('role, full_name')
    .eq('id', data.user.id)
    .maybeSingle();

  if (!profile || profile.role !== 'admin') {
    return NextResponse.json({ error: 'You do not have administrator access.' }, { status: 403 });
  }

  const response = NextResponse.json({
    ok: true,
    admin: { email: data.user.email, fullName: profile.full_name || 'Admin' },
  });
  response.cookies.set(ADMIN_COOKIE_NAME, data.session.access_token, adminCookieOptions());
  return response;
}
