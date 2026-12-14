import { cookies } from 'next/headers';
import { createAnonSupabase, createServiceSupabase, isSupabaseConfigured } from './supabase';

export const ADMIN_COOKIE_NAME = 'cc_admin_session';

export interface AdminSession {
  userId: string;
  email: string;
  fullName: string;
  role: 'admin';
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured()) return null;

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const anon = createAnonSupabase();
  if (!anon) return null;

  const { data: userData, error: userError } = await anon.auth.getUser(token);
  if (userError || !userData.user) return null;

  const db = createServiceSupabase() ?? anon;
  const { data: profile, error: profileError } = await db
    .from('csc_profiles')
    .select('full_name, role')
    .eq('id', userData.user.id)
    .single();

  if (profileError || !profile || profile.role !== 'admin') return null;

  return {
    userId: userData.user.id,
    email: userData.user.email ?? '',
    fullName: profile.full_name || 'Admin',
    role: 'admin',
  };
}

export function adminCookieOptions(maxAgeSeconds = 60 * 60 * 8) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: maxAgeSeconds,
  };
}
