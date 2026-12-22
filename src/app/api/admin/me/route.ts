import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ authenticated: false, error: auth.error }, { status: auth.status });
  }
  return NextResponse.json({
    authenticated: true,
    user: { id: auth.user.id, email: auth.user.email, role: auth.user.app_metadata?.role }
  });
}
