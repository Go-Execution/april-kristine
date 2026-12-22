import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createPublicClient } from '@/lib/supabase/server';

const CreateOrderSchema = z.object({
  collectorName: z.string().trim().min(1, 'Full name is required').max(120),
  collectorEmail: z.string().trim().email('Valid email is required').max(180),
  collectorPhone: z.string().trim().min(5, 'Phone number is required').max(40),
  deliveryMethod: z.string().trim().min(1).max(120),
  address: z.string().trim().min(5, 'Delivery address is required').max(300),
  paymentMethod: z.string().trim().min(1).max(80),
  note: z.string().trim().max(1000).optional().default(''),
  artworkIds: z.array(z.string().trim().min(1)).min(1, 'At least one artwork is required').max(20)
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = CreateOrderSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid checkout fields' },
        { status: 400 }
      );
    }

    const supabase = createPublicClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Database is not configured' }, { status: 500 });
    }

    const d = parsed.data;
    const uniqueIds = Array.from(new Set(d.artworkIds));

    const { data, error } = await supabase.rpc('create_artwork_order', {
      p_collector_name: d.collectorName,
      p_collector_email: d.collectorEmail,
      p_collector_phone: d.collectorPhone,
      p_delivery_method: d.deliveryMethod,
      p_shipping_address: d.address,
      p_payment_method: d.paymentMethod,
      p_note: d.note,
      p_artwork_ids: uniqueIds
    });

    if (error) {
      const isUnavailable = error.code === 'P0001' || error.message?.includes('no longer available');
      return NextResponse.json(
        { error: error.message || 'Could not complete acquisition' },
        { status: isUnavailable ? 409 : 400 }
      );
    }

    return NextResponse.json({ order: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
