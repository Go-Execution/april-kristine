import { NextResponse } from 'next/server';
import { createPublicClient } from '@/lib/supabase/server';

export async function GET(
  request: Request,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');

  if (!orderId || !token) {
    return NextResponse.json({ error: 'Order ID and receipt token are required' }, { status: 400 });
  }

  const supabase = createPublicClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Database is not configured' }, { status: 500 });
  }

  const { data, error } = await supabase.rpc('get_order_receipt', {
    p_order_id: orderId,
    p_receipt_token: token
  });

  if (error || !data) {
    return NextResponse.json({ error: 'Order receipt not found' }, { status: 404 });
  }

  return NextResponse.json({ order: data }, { headers: { 'Cache-Control': 'no-store' } });
}
