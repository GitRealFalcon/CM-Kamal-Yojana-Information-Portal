import { getAdminSession } from '@/lib/auth';
import { getPublicServices, getPublicSettings } from '@/lib/csc-data';
import { isSupabaseConfigured } from '@/lib/supabase';
import { AdminLoginForm } from '@/components/csc/AdminLoginForm';
import { AdminDashboard } from '@/components/csc/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Dashboard | City Connect CSC',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    return <AdminLoginForm supabaseConfigured={isSupabaseConfigured()} />;
  }

  const [services, settings] = await Promise.all([
    getPublicServices({ includeInactive: true }),
    getPublicSettings(),
  ]);

  return (
    <AdminDashboard
      adminEmail={session.email}
      initialServices={services}
      initialSettings={settings}
    />
  );
}
