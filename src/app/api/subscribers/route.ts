import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createPublicClient } from '@/lib/supabase/server';

const SubscriberSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Valid email address is required').max(180),
  interests: z.array(z.string().trim().max(80)).max(10).optional().default([]),
  source: z.string().trim().max(60).optional().default('email_list_drawer')
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = SubscriberSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid subscriber details' },
        { status: 400 }
      );
    }

    const supabase = createPublicClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Database is not configured' }, { status: 500 });
    }

    const { data, error } = await supabase.rpc('subscribe_collector', {
      p_name: parsed.data.name,
      p_email: parsed.data.email,
      p_interests: parsed.data.interests,
      p_source: parsed.data.source
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
