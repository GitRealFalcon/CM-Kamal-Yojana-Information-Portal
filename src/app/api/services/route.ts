import { NextResponse } from 'next/server';
import { getPublicServices } from '@/lib/csc-data';
import { getAdminSession } from '@/lib/auth';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get('all') === '1';
  if (includeAll) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const services = await getPublicServices({ includeInactive: true });
    return NextResponse.json({ services });
  }
  const services = await getPublicServices();
  return NextResponse.json({ services });
}
