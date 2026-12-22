import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const CreateArtworkSchema = z.object({
  id: z.string().trim().min(2).max(120).optional(),
  title: z.string().trim().min(1, 'Title is required').max(160),
  category_slug: z.string().trim().min(1, 'Category is required'),
  medium: z.string().trim().min(1, 'Medium is required').max(160),
  dimensions: z.string().trim().min(1, 'Dimensions are required').max(120),
  year: z.string().trim().min(4).max(16),
  price: z.number().nonnegative().nullable(),
  featured: z.boolean().optional().default(false),
  status: z.enum(['available', 'reserved', 'sold']).optional().default('available'),
  image_url: z.string().trim().min(1, 'Artwork image is required').max(500),
  story: z.string().trim().min(1, 'Story/description is required').max(2000)
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 72);
}

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const [{ data: categories, error: catErr }, { data: artworks, error: artErr }] = await Promise.all([
    auth.supabase.from('categories').select('*').order('sort_order', { ascending: true }),
    auth.supabase.from('artworks').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false })
  ]);

  if (catErr || artErr) {
    return NextResponse.json({ error: catErr?.message || artErr?.message }, { status: 400 });
  }

  return NextResponse.json({ categories, artworks }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const parsed = CreateArtworkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid artwork data' }, { status: 400 });
    }

    const d = parsed.data;
    const baseSlug = slugify(d.id || d.title) || `work-${Date.now()}`;

    // Ensure unique ID if duplicate title is uploaded
    const { data: existing } = await auth.supabase.from('artworks').select('id').eq('id', baseSlug).maybeSingle();
    const id = existing ? `${baseSlug}-${Math.floor(100 + Math.random() * 900)}` : baseSlug;

    const { data, error } = await auth.supabase
      .from('artworks')
      .insert({
        id,
        title: d.title,
        category_slug: d.category_slug,
        medium: d.medium,
        dimensions: d.dimensions,
        year: d.year,
        price_cents: d.price === null ? null : Math.round(d.price * 100),
        featured: d.featured,
        status: d.status,
        image_url: d.image_url,
        story: d.story,
        sort_order: 0
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ artwork: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
