'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import { createBrowserSupabase } from '@/lib/supabase';

interface AdminLoginFormProps {
  supabaseConfigured: boolean;
  onSignedIn?: (email: string) => void;
}

export function AdminLoginForm({ supabaseConfigured, onSignedIn }: AdminLoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const db = createBrowserSupabase();
    if (!db) {
      setError('Supabase is not configured yet.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: signInError } = await db.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError || !data.user) {
        setError('Invalid email or password.');
        return;
      }

      const { data: profile } = await db
        .from('csc_profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle();

      if (profile?.role !== 'admin') {
        await db.auth.signOut();
        setError('You do not have administrator access.');
        return;
      }

      if (onSignedIn) {
        onSignedIn(data.user.email || email.trim());
      } else {
        window.location.reload();
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C81] text-white">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#0F2A44]">City Connect Admin</h1>
          <p className="mt-1 text-sm text-slate-600">
            Authorized owner login for lead &amp; service management
          </p>
        </div>

        {!supabaseConfigured ? (
          <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-1">
            <p className="font-bold">Supabase Setup Required</p>
            <p>
              Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in your environment, apply{' '}
              <code>docs/supabase-schema.sql</code>, and create an admin user in{' '}
              <code>csc_profiles</code>.
            </p>
          </div>
        ) : null}

        {error ? (
          <div role="alert" className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1 block text-sm font-medium text-slate-800">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-slate-300 px-3 text-sm focus:border-[#0F4C81] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-1 block text-sm font-medium text-slate-800">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-slate-300 px-3 text-sm focus:border-[#0F4C81] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !supabaseConfigured}
            className="w-full min-h-[46px] rounded-lg bg-[#0F4C81] px-4 text-sm font-semibold text-white hover:bg-[#0B3A63] disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C81] hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to City Connect website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
