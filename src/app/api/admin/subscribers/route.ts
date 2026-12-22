import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

function csvCell(val: unknown): string {
  const str = String(val ?? '').replace(/"/g, '""');
  return `"${str}"`;
}

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { data: subscribers, error } = await auth.supabase
    .from('subscribers')
    .select('*')
    .order('subscribed_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const { searchParams } = new URL(request.url);
  if (searchParams.get('format') === 'csv') {
    const header = ['Name', 'Email', 'Interests', 'Source', 'Subscribed At'].join(',');
    const rows = (subscribers || []).map((s) =>
      [
        csvCell(s.name),
        csvCell(s.email),
        csvCell(Array.isArray(s.interests) ? s.interests.join('; ') : ''),
        csvCell(s.source),
        csvCell(s.subscribed_at)
      ].join(',')
    );
    const csv = [header, ...rows].join('\r\n');
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="april-tsosie-email-list.csv"'
      }
    });
  }

  return NextResponse.json({ subscribers }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get('id'));
  if (!id) {
    return NextResponse.json({ error: 'Subscriber id is required' }, { status: 400 });
  }

  const { error } = await auth.supabase.from('subscribers').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
