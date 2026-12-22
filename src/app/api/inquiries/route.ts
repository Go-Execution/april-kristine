import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createPublicClient } from '@/lib/supabase/server';

const InquirySchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Valid email is required').max(180),
  phone: z.string().trim().max(40).optional().default(''),
  inquiryType: z.string().trim().min(1).max(120),
  mediumPreference: z.string().trim().max(120).optional().default(''),
  canvasTier: z.string().trim().max(160).optional().default(''),
  message: z.string().trim().min(1, 'Message is required').max(4000),
  subscribe: z.boolean().optional().default(false)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = InquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid inquiry fields' },
        { status: 400 }
      );
    }

    const supabase = createPublicClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Database is not configured' }, { status: 500 });
    }

    const d = parsed.data;
    const { error } = await supabase.from('inquiries').insert({
      name: d.name,
      email: d.email.toLowerCase(),
      phone: d.phone,
      inquiry_type: d.inquiryType,
      medium_preference: d.mediumPreference,
      canvas_tier: d.canvasTier,
      message: d.message
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (d.subscribe) {
      await supabase.rpc('subscribe_collector', {
        p_name: d.name,
        p_email: d.email,
        p_interests: [d.inquiryType],
        p_source: 'inquiry_form'
      });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
