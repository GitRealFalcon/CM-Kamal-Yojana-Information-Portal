import { AdminClientGate } from '@/components/csc/AdminClientGate';

export const metadata = {
  title: 'Admin Dashboard | City Connect CSC',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminClientGate />;
}
