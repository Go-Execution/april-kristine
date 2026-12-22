import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const ExhibitionSchema = z.object({
  kind: z.literal('exhibition'),
  status_type: z.enum(['live', 'upcoming', 'archive']),
  status_badge: z.string().trim().min(1).max(60),
  dates: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  location: z.string().trim().min(1).max(200),
  note: z.string().trim().min(1).max(600),
  cta_label: z.string().trim().min(1).max(60).optional().default('View Works'),
  cta_action: z.enum(['shop', 'email', 'contact']).optional().default('shop')
});

const JournalSchema = z.object({
  kind: z.literal('journal'),
  tag: z.string().trim().min(1).max(60),
  date_label: z.string().trim().min(1).max(60),
  read_time: z.string().trim().min(1).max(40),
  title: z.string().trim().min(1).max(200),
  excerpt: z.string().trim().min(1).max(500),
  paragraphs: z.array(z.string().trim().min(1)).min(1)
});

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const [{ data: exhibitions, error: exErr }, { data: journalPosts, error: jErr }] = await Promise.all([
    auth.supabase.from('exhibitions').select('*').order('sort_order', { ascending: true }).order('id', { ascending: false }),
    auth.supabase.from('journal_posts').select('*').order('published_at', { ascending: false })
  ]);

  if (exErr || jErr) {
    return NextResponse.json({ error: exErr?.message || jErr?.message }, { status: 400 });
  }

  return NextResponse.json({ exhibitions, journalPosts }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    if (body?.kind === 'exhibition') {
      const parsed = ExhibitionSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid exhibition' }, { status: 400 });
      }
      const { kind: _k, ...row } = parsed.data;
      const { data, error } = await auth.supabase.from('exhibitions').insert(row).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ exhibition: data }, { status: 201 });
    }

    if (body?.kind === 'journal') {
      const parsed = JournalSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid journal post' }, { status: 400 });
      }
      const { kind: _k, ...row } = parsed.data;
      const id = `post-${Date.now()}`;
      const { data, error } = await auth.supabase
        .from('journal_posts')
        .insert({ id, ...row })
        .select()
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ post: data }, { status: 201 });
    }

    return NextResponse.json({ error: 'Unknown content kind' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const kind = searchParams.get('kind');
  const id = searchParams.get('id');
  if (!kind || !id) {
    return NextResponse.json({ error: 'kind and id are required' }, { status: 400 });
  }

  if (kind === 'exhibition') {
    const { error } = await auth.supabase.from('exhibitions').delete().eq('id', Number(id));
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  } else if (kind === 'journal') {
    const { error } = await auth.supabase.from('journal_posts').delete().eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  } else {
    return NextResponse.json({ error: 'Invalid kind' }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
