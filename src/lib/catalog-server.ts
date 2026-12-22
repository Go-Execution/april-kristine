import {
  ARTWORKS as FALLBACK_ARTWORKS,
  CATEGORIES as FALLBACK_CATEGORIES,
  EXHIBITIONS as FALLBACK_EXHIBITIONS,
  JOURNAL_POSTS as FALLBACK_JOURNAL_POSTS,
  type Artwork,
  type CategoryInfo,
  type CategorySlug,
  type ExhibitionItem,
  type JournalPost
} from '@/data/catalog';
import { createPublicClient } from '@/lib/supabase/server';

interface DbCategoryRow {
  slug: string;
  name: string;
  short_name: string;
  tagline: string;
  description: string;
}

interface DbArtworkRow {
  id: string;
  title: string;
  category_slug: string;
  medium: string;
  dimensions: string;
  year: string;
  price_cents: number | null;
  featured: boolean;
  status: 'available' | 'reserved' | 'sold';
  image_url: string;
  story: string;
}

interface DbExhibitionRow {
  id: number;
  status_type: 'live' | 'upcoming' | 'archive';
  status_badge: string;
  dates: string;
  title: string;
  location: string;
  note: string;
  cta_label: string;
  cta_action: 'shop' | 'email' | 'contact';
}

interface DbJournalRow {
  id: string;
  tag: string;
  date_label: string;
  read_time: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
}

export function mapArtworkRow(row: DbArtworkRow, catMap: Map<string, CategoryInfo>): Artwork {
  const cat = catMap.get(row.category_slug);
  return {
    id: row.id,
    title: row.title,
    category: (row.category_slug as CategorySlug) || 'manhattan',
    categoryLabel: cat?.name || row.category_slug,
    medium: row.medium,
    dimensions: row.dimensions,
    year: row.year,
    price: row.price_cents === null ? null : Math.round(row.price_cents / 100),
    featured: Boolean(row.featured),
    status: row.status || 'available',
    image: row.image_url,
    story: row.story
  };
}

export async function fetchCatalogFromSupabase(): Promise<{
  categories: CategoryInfo[];
  artworks: Artwork[];
}> {
  const supabase = createPublicClient();
  if (!supabase) {
    return { categories: FALLBACK_CATEGORIES, artworks: FALLBACK_ARTWORKS };
  }

  try {
    const [{ data: catRows, error: catErr }, { data: artRows, error: artErr }] = await Promise.all([
      supabase.from('categories').select('*').order('sort_order', { ascending: true }),
      supabase.from('artworks').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false })
    ]);

    if (catErr || artErr || !catRows?.length) {
      return { categories: FALLBACK_CATEGORIES, artworks: FALLBACK_ARTWORKS };
    }

    const categories: CategoryInfo[] = (catRows as DbCategoryRow[]).map((c) => ({
      slug: c.slug as CategorySlug,
      name: c.name,
      shortName: c.short_name,
      tagline: c.tagline,
      description: c.description
    }));
    const catMap = new Map(categories.map((c) => [c.slug, c]));
    const artworks = ((artRows || []) as DbArtworkRow[]).map((row) => mapArtworkRow(row, catMap));

    return { categories, artworks };
  } catch {
    return { categories: FALLBACK_CATEGORIES, artworks: FALLBACK_ARTWORKS };
  }
}

export async function fetchContentFromSupabase(): Promise<{
  exhibitions: ExhibitionItem[];
  journalPosts: JournalPost[];
}> {
  const supabase = createPublicClient();
  if (!supabase) {
    return { exhibitions: FALLBACK_EXHIBITIONS, journalPosts: FALLBACK_JOURNAL_POSTS };
  }

  try {
    const [{ data: exRows, error: exErr }, { data: jRows, error: jErr }] = await Promise.all([
      supabase.from('exhibitions').select('*').order('sort_order', { ascending: true }),
      supabase.from('journal_posts').select('*').order('published_at', { ascending: false })
    ]);

    if (exErr || jErr) {
      return { exhibitions: FALLBACK_EXHIBITIONS, journalPosts: FALLBACK_JOURNAL_POSTS };
    }

    const exhibitions: ExhibitionItem[] =
      exRows && exRows.length
        ? (exRows as DbExhibitionRow[]).map((r) => ({
            id: String(r.id),
            statusType: r.status_type,
            statusBadge: r.status_badge,
            dates: r.dates,
            title: r.title,
            location: r.location,
            note: r.note,
            ctaLabel: r.cta_label,
            ctaAction: r.cta_action
          }))
        : FALLBACK_EXHIBITIONS;

    const journalPosts: JournalPost[] =
      jRows && jRows.length
        ? (jRows as DbJournalRow[]).map((r) => ({
            id: r.id,
            tag: r.tag,
            date: r.date_label,
            readTime: r.read_time,
            title: r.title,
            excerpt: r.excerpt,
            paragraphs: Array.isArray(r.paragraphs) ? r.paragraphs : []
          }))
        : FALLBACK_JOURNAL_POSTS;

    return { exhibitions, journalPosts };
  } catch {
    return { exhibitions: FALLBACK_EXHIBITIONS, journalPosts: FALLBACK_JOURNAL_POSTS };
  }
}
