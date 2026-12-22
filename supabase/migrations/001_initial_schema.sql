-- ============================================================================
-- APRIL KRISTINE NONA TSOSIE — E-COMMERCE & STUDIO ADMIN SCHEMA
-- ============================================================================

-- Helper for admin role check via app_metadata (never user_metadata)
CREATE OR REPLACE FUNCTION public.is_studio_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT COALESCE((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', FALSE);
$$;

-- 1. Categories
CREATE TABLE IF NOT EXISTS public.categories (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "categories_public_read" ON public.categories;
CREATE POLICY "categories_public_read" ON public.categories
  FOR SELECT TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "categories_admin_insert" ON public.categories;
CREATE POLICY "categories_admin_insert" ON public.categories
  FOR INSERT TO authenticated
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "categories_admin_update" ON public.categories;
CREATE POLICY "categories_admin_update" ON public.categories
  FOR UPDATE TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "categories_admin_delete" ON public.categories;
CREATE POLICY "categories_admin_delete" ON public.categories
  FOR DELETE TO authenticated
  USING (public.is_studio_admin());

-- 2. Artworks (Strictly 1/1 Original Works)
CREATE TABLE IF NOT EXISTS public.artworks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category_slug TEXT NOT NULL REFERENCES public.categories(slug) ON UPDATE CASCADE,
  medium TEXT NOT NULL,
  dimensions TEXT NOT NULL,
  year TEXT NOT NULL,
  price_cents INTEGER CHECK (price_cents IS NULL OR price_cents >= 0),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
  image_url TEXT NOT NULL,
  story TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_artworks_category ON public.artworks(category_slug);
CREATE INDEX IF NOT EXISTS idx_artworks_status ON public.artworks(status);

ALTER TABLE public.artworks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "artworks_public_read" ON public.artworks;
CREATE POLICY "artworks_public_read" ON public.artworks
  FOR SELECT TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "artworks_admin_insert" ON public.artworks;
CREATE POLICY "artworks_admin_insert" ON public.artworks
  FOR INSERT TO authenticated
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "artworks_admin_update" ON public.artworks;
CREATE POLICY "artworks_admin_update" ON public.artworks
  FOR UPDATE TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "artworks_admin_delete" ON public.artworks;
CREATE POLICY "artworks_admin_delete" ON public.artworks
  FOR DELETE TO authenticated
  USING (public.is_studio_admin());

-- 3. Orders & Order Items
CREATE TABLE IF NOT EXISTS public.orders (
  order_id TEXT PRIMARY KEY,
  receipt_token TEXT NOT NULL DEFAULT gen_random_uuid()::TEXT,
  collector_name TEXT NOT NULL,
  collector_email TEXT NOT NULL,
  collector_phone TEXT NOT NULL,
  delivery_method TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'invoice_sent', 'paid', 'cancelled')),
  note TEXT NOT NULL DEFAULT '',
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES public.orders(order_id) ON DELETE CASCADE,
  artwork_id TEXT NOT NULL REFERENCES public.artworks(id) ON UPDATE CASCADE,
  title_snapshot TEXT NOT NULL,
  medium_snapshot TEXT NOT NULL,
  dimensions_snapshot TEXT NOT NULL,
  image_snapshot TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  UNIQUE (order_id, artwork_id)
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "orders_admin_select" ON public.orders;
CREATE POLICY "orders_admin_select" ON public.orders
  FOR SELECT TO authenticated
  USING (public.is_studio_admin());

DROP POLICY IF EXISTS "orders_admin_update" ON public.orders;
CREATE POLICY "orders_admin_update" ON public.orders
  FOR UPDATE TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "order_items_admin_select" ON public.order_items;
CREATE POLICY "order_items_admin_select" ON public.order_items
  FOR SELECT TO authenticated
  USING (public.is_studio_admin());

-- 4. Subscribers ("Add to Email List")
CREATE TABLE IF NOT EXISTS public.subscribers (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  interests TEXT[] NOT NULL DEFAULT '{}',
  source TEXT NOT NULL DEFAULT 'email_list_drawer',
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "subscribers_admin_select" ON public.subscribers;
CREATE POLICY "subscribers_admin_select" ON public.subscribers
  FOR SELECT TO authenticated
  USING (public.is_studio_admin());

DROP POLICY IF EXISTS "subscribers_admin_delete" ON public.subscribers;
CREATE POLICY "subscribers_admin_delete" ON public.subscribers
  FOR DELETE TO authenticated
  USING (public.is_studio_admin());

-- 5. Inquiries (Contact & Commissions)
CREATE TABLE IF NOT EXISTS public.inquiries (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  inquiry_type TEXT NOT NULL,
  medium_preference TEXT NOT NULL DEFAULT '',
  canvas_tier TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "inquiries_public_insert" ON public.inquiries;
CREATE POLICY "inquiries_public_insert" ON public.inquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(trim(name)) >= 1
    AND length(trim(email)) >= 3
    AND position('@' in email) > 1
    AND length(trim(message)) >= 1
  );

DROP POLICY IF EXISTS "inquiries_admin_select" ON public.inquiries;
CREATE POLICY "inquiries_admin_select" ON public.inquiries
  FOR SELECT TO authenticated
  USING (public.is_studio_admin());

DROP POLICY IF EXISTS "inquiries_admin_update" ON public.inquiries;
CREATE POLICY "inquiries_admin_update" ON public.inquiries
  FOR UPDATE TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "inquiries_admin_delete" ON public.inquiries;
CREATE POLICY "inquiries_admin_delete" ON public.inquiries
  FOR DELETE TO authenticated
  USING (public.is_studio_admin());

-- 6. Exhibitions & Studio Journal
CREATE TABLE IF NOT EXISTS public.exhibitions (
  id BIGSERIAL PRIMARY KEY,
  status_type TEXT NOT NULL CHECK (status_type IN ('live', 'upcoming', 'archive')),
  status_badge TEXT NOT NULL,
  dates TEXT NOT NULL,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  note TEXT NOT NULL,
  cta_label TEXT NOT NULL DEFAULT 'View Works',
  cta_action TEXT NOT NULL DEFAULT 'shop' CHECK (cta_action IN ('shop', 'email', 'contact')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.exhibitions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "exhibitions_public_read" ON public.exhibitions;
CREATE POLICY "exhibitions_public_read" ON public.exhibitions
  FOR SELECT TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "exhibitions_admin_all" ON public.exhibitions;
CREATE POLICY "exhibitions_admin_all" ON public.exhibitions
  FOR ALL TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

CREATE TABLE IF NOT EXISTS public.journal_posts (
  id TEXT PRIMARY KEY,
  tag TEXT NOT NULL,
  date_label TEXT NOT NULL,
  read_time TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  paragraphs JSONB NOT NULL DEFAULT '[]'::JSONB,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.journal_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "journal_public_read" ON public.journal_posts;
CREATE POLICY "journal_public_read" ON public.journal_posts
  FOR SELECT TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "journal_admin_all" ON public.journal_posts;
CREATE POLICY "journal_admin_all" ON public.journal_posts
  FOR ALL TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- 7. Grants for Data API
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.categories, public.artworks, public.exhibitions, public.journal_posts TO anon, authenticated;
GRANT INSERT ON public.inquiries TO anon, authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.inquiries_id_seq TO anon, authenticated;
GRANT ALL ON public.categories, public.artworks, public.orders, public.order_items, public.subscribers, public.inquiries, public.exhibitions, public.journal_posts TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- 8. Controlled RPCs (SECURITY DEFINER with strict search_path = '')

-- 8a. Safe upsert subscriber without granting public SELECT on subscribers
CREATE OR REPLACE FUNCTION public.subscribe_collector(
  p_name TEXT,
  p_email TEXT,
  p_interests TEXT[] DEFAULT '{}',
  p_source TEXT DEFAULT 'email_list_drawer'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_email TEXT := lower(trim(p_email));
  v_name TEXT := trim(p_name);
BEGIN
  IF length(v_name) < 1 OR position('@' in v_email) < 2 THEN
    RAISE EXCEPTION 'Valid name and email are required' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.subscribers (name, email, interests, source)
  VALUES (v_name, v_email, COALESCE(p_interests, '{}'), COALESCE(NULLIF(trim(p_source), ''), 'email_list_drawer'))
  ON CONFLICT (email) DO UPDATE
    SET name = EXCLUDED.name,
        interests = EXCLUDED.interests,
        subscribed_at = NOW();

  RETURN jsonb_build_object('ok', TRUE, 'email', v_email);
END;
$$;

-- 8b. Atomic 1/1 Order Creation (locks artworks FOR UPDATE to prevent double-selling)
CREATE OR REPLACE FUNCTION public.create_artwork_order(
  p_collector_name TEXT,
  p_collector_email TEXT,
  p_collector_phone TEXT,
  p_delivery_method TEXT,
  p_shipping_address TEXT,
  p_payment_method TEXT,
  p_note TEXT,
  p_artwork_ids TEXT[]
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_order_id TEXT;
  v_receipt_token TEXT;
  v_total_cents INTEGER := 0;
  v_found_count INTEGER := 0;
  v_expected_count INTEGER := COALESCE(array_length(p_artwork_ids, 1), 0);
  v_row RECORD;
  v_items JSONB := '[]'::JSONB;
  v_created_at TIMESTAMPTZ := NOW();
BEGIN
  IF v_expected_count = 0 THEN
    RAISE EXCEPTION 'Cart cannot be empty' USING ERRCODE = '22023';
  END IF;

  -- Lock requested artworks in consistent order to prevent race conditions
  FOR v_row IN
    SELECT id, title, medium, dimensions, image_url, price_cents, status
    FROM public.artworks
    WHERE id = ANY(p_artwork_ids)
    ORDER BY id
    FOR UPDATE
  LOOP
    v_found_count := v_found_count + 1;
    IF v_row.status <> 'available' THEN
      RAISE EXCEPTION 'Artwork "%" is no longer available (%)', v_row.title, v_row.status USING ERRCODE = 'P0001';
    END IF;
    IF v_row.price_cents IS NULL THEN
      RAISE EXCEPTION 'Artwork "%" is Price on Request and requires direct studio inquiry', v_row.title USING ERRCODE = '22023';
    END IF;
    v_total_cents := v_total_cents + v_row.price_cents;
  END LOOP;

  IF v_found_count <> v_expected_count THEN
    RAISE EXCEPTION 'One or more artworks could not be found' USING ERRCODE = 'P0002';
  END IF;

  v_order_id := 'AKNT-' || LPAD((FLOOR(RANDOM() * 900000 + 100000))::INTEGER::TEXT, 6, '0');
  v_receipt_token := gen_random_uuid()::TEXT;

  INSERT INTO public.orders (
    order_id, receipt_token, collector_name, collector_email, collector_phone,
    delivery_method, shipping_address, payment_method, payment_status, note, total_cents, created_at
  ) VALUES (
    v_order_id, v_receipt_token, trim(p_collector_name), lower(trim(p_collector_email)), trim(p_collector_phone),
    trim(p_delivery_method), trim(p_shipping_address), trim(p_payment_method), 'invoice_sent', COALESCE(trim(p_note), ''), v_total_cents, v_created_at
  );

  INSERT INTO public.order_items (
    order_id, artwork_id, title_snapshot, medium_snapshot, dimensions_snapshot, image_snapshot, price_cents
  )
  SELECT
    v_order_id, id, title, medium, dimensions, image_url, price_cents
  FROM public.artworks
  WHERE id = ANY(p_artwork_ids);

  UPDATE public.artworks
  SET status = 'reserved', updated_at = NOW()
  WHERE id = ANY(p_artwork_ids);

  SELECT jsonb_agg(
    jsonb_build_object(
      'id', artwork_id,
      'title', title_snapshot,
      'medium', medium_snapshot,
      'dimensions', dimensions_snapshot,
      'image', image_snapshot,
      'price', ROUND(price_cents / 100.0)::INTEGER
    )
  )
  INTO v_items
  FROM public.order_items
  WHERE order_id = v_order_id;

  RETURN jsonb_build_object(
    'orderId', v_order_id,
    'receiptToken', v_receipt_token,
    'createdAt', v_created_at,
    'collectorName', trim(p_collector_name),
    'collectorEmail', lower(trim(p_collector_email)),
    'collectorPhone', trim(p_collector_phone),
    'deliveryMethod', trim(p_delivery_method),
    'address', trim(p_shipping_address),
    'paymentMethod', trim(p_payment_method),
    'paymentStatus', 'invoice_sent',
    'note', COALESCE(trim(p_note), ''),
    'total', ROUND(v_total_cents / 100.0)::INTEGER,
    'items', COALESCE(v_items, '[]'::JSONB)
  );
END;
$$;

-- 8c. Token-gated order receipt lookup for /thank-you
CREATE OR REPLACE FUNCTION public.get_order_receipt(
  p_order_id TEXT,
  p_receipt_token TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_order public.orders%ROWTYPE;
  v_items JSONB;
BEGIN
  SELECT * INTO v_order
  FROM public.orders
  WHERE order_id = p_order_id AND receipt_token = p_receipt_token;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  SELECT jsonb_agg(
    jsonb_build_object(
      'id', artwork_id,
      'title', title_snapshot,
      'medium', medium_snapshot,
      'dimensions', dimensions_snapshot,
      'image', image_snapshot,
      'price', ROUND(price_cents / 100.0)::INTEGER
    )
  )
  INTO v_items
  FROM public.order_items
  WHERE order_id = v_order.order_id;

  RETURN jsonb_build_object(
    'orderId', v_order.order_id,
    'createdAt', v_order.created_at,
    'collectorName', v_order.collector_name,
    'collectorEmail', v_order.collector_email,
    'collectorPhone', v_order.collector_phone,
    'deliveryMethod', v_order.delivery_method,
    'address', v_order.shipping_address,
    'paymentMethod', v_order.payment_method,
    'paymentStatus', v_order.payment_status,
    'note', v_order.note,
    'total', ROUND(v_order.total_cents / 100.0)::INTEGER,
    'items', COALESCE(v_items, '[]'::JSONB)
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.subscribe_collector(TEXT, TEXT, TEXT[], TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.create_artwork_order(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT[]) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_order_receipt(TEXT, TEXT) TO anon, authenticated;

-- 9. Storage Bucket & Policies for Admin Artwork Uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('artworks', 'artworks', TRUE, 8388608, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE
  SET public = TRUE,
      file_size_limit = 8388608,
      allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "artworks_bucket_public_read" ON storage.objects;
CREATE POLICY "artworks_bucket_public_read" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'artworks');

DROP POLICY IF EXISTS "artworks_bucket_admin_insert" ON storage.objects;
CREATE POLICY "artworks_bucket_admin_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'artworks' AND public.is_studio_admin());

DROP POLICY IF EXISTS "artworks_bucket_admin_update" ON storage.objects;
CREATE POLICY "artworks_bucket_admin_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'artworks' AND public.is_studio_admin())
  WITH CHECK (bucket_id = 'artworks' AND public.is_studio_admin());

DROP POLICY IF EXISTS "artworks_bucket_admin_delete" ON storage.objects;
CREATE POLICY "artworks_bucket_admin_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'artworks' AND public.is_studio_admin());


-- 8d. Admin Order Status Transition (syncs 1/1 artwork status automatically)
CREATE OR REPLACE FUNCTION public.admin_update_order_status(
  p_order_id TEXT,
  p_payment_status TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.is_studio_admin() THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  IF p_payment_status NOT IN ('pending', 'invoice_sent', 'paid', 'cancelled') THEN
    RAISE EXCEPTION 'Invalid payment status' USING ERRCODE = '22023';
  END IF;

  UPDATE public.orders
  SET payment_status = p_payment_status, updated_at = NOW()
  WHERE order_id = p_order_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order not found' USING ERRCODE = 'P0002';
  END IF;

  IF p_payment_status = 'paid' THEN
    UPDATE public.artworks
    SET status = 'sold', updated_at = NOW()
    WHERE id IN (SELECT artwork_id FROM public.order_items WHERE order_id = p_order_id);
  ELSIF p_payment_status = 'cancelled' THEN
    UPDATE public.artworks
    SET status = 'available', updated_at = NOW()
    WHERE id IN (SELECT artwork_id FROM public.order_items WHERE order_id = p_order_id)
      AND status = 'reserved';
  END IF;

  RETURN jsonb_build_object('ok', TRUE, 'orderId', p_order_id, 'paymentStatus', p_payment_status);
END;
$$;

GRANT EXECUTE ON FUNCTION public.admin_update_order_status(TEXT, TEXT) TO authenticated;
