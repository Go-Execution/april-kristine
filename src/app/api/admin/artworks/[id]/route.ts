import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/supabase/server';

const UpdateArtworkSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  category_slug: z.string().trim().min(1).optional(),
  medium: z.string().trim().min(1).max(160).optional(),
  dimensions: z.string().trim().min(1).max(120).optional(),
  year: z.string().trim().min(4).max(16).optional(),
  price: z.number().nonnegative().nullable().optional(),
  featured: z.boolean().optional(),
  status: z.enum(['available', 'reserved', 'sold']).optional(),
  image_url: z.string().trim().min(1).max(500).optional(),
  story: z.string().trim().min(1).max(2000).optional()
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = UpdateArtworkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid update payload' }, { status: 400 });
    }

    const d = parsed.data;
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (d.title !== undefined) updates.title = d.title;
    if (d.category_slug !== undefined) updates.category_slug = d.category_slug;
    if (d.medium !== undefined) updates.medium = d.medium;
    if (d.dimensions !== undefined) updates.dimensions = d.dimensions;
    if (d.year !== undefined) updates.year = d.year;
    if (d.price !== undefined) updates.price_cents = d.price === null ? null : Math.round(d.price * 100);
    if (d.featured !== undefined) updates.featured = d.featured;
    if (d.status !== undefined) updates.status = d.status;
    if (d.image_url !== undefined) updates.image_url = d.image_url;
    if (d.story !== undefined) updates.story = d.story;

    const { data, error } = await auth.supabase
      .from('artworks')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ artwork: data });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await context.params;
  const { error } = await auth.supabase.from('artworks').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
