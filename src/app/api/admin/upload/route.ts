import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/supabase/server';

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Image file is required' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json({ error: 'Only JPEG, PNG, and WEBP images are supported' }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be 8 MB or smaller' }, { status: 400 });
    }

    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const baseName = (file.name || 'artwork')
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 48);
    const storagePath = `uploads/${Date.now()}-${baseName || 'artwork'}.${ext}`;

    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadErr } = await auth.supabase.storage
      .from('artworks')
      .upload(storagePath, arrayBuffer, {
        contentType: file.type,
        upsert: true
      });

    if (uploadErr) {
      return NextResponse.json({ error: uploadErr.message }, { status: 400 });
    }

    const { data: pub } = auth.supabase.storage.from('artworks').getPublicUrl(storagePath);
    return NextResponse.json({ imageUrl: pub.publicUrl, path: storagePath }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
