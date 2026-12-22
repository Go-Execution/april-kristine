import { NextResponse } from 'next/server';
import { fetchCatalogFromSupabase, fetchContentFromSupabase } from '@/lib/catalog-server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  const id = searchParams.get('id');
  const includeContent = searchParams.get('content') === '1';

  const { categories, artworks } = await fetchCatalogFromSupabase();

  let list = artworks;
  if (id) {
    list = list.filter((w) => w.id === id);
  }
  if (category && category !== 'all') {
    list = list.filter((w) => w.category === category);
  }
  if (featured === 'true') {
    list = list.filter((w) => w.featured);
  }

  const payload: Record<string, unknown> = { categories, artworks: list };
  if (includeContent) {
    const content = await fetchContentFromSupabase();
    payload.exhibitions = content.exhibitions;
    payload.journalPosts = content.journalPosts;
  }

  return NextResponse.json(payload, {
    headers: { 'Cache-Control': 'no-store' }
  });
}
