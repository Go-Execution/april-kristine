'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { formatUSD } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import BrandLogo from '@/components/BrandLogo';

interface DbCategory {
  slug: string;
  name: string;
}

interface DbArtwork {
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

interface DbOrder {
  order_id: string;
  collector_name: string;
  collector_email: string;
  collector_phone: string;
  delivery_method: string;
  shipping_address: string;
  payment_method: string;
  payment_status: 'pending' | 'invoice_sent' | 'paid' | 'cancelled';
  note: string;
  total_cents: number;
  created_at: string;
  order_items?: Array<{
    id: number;
    artwork_id: string;
    title_snapshot: string;
    dimensions_snapshot: string;
    price_cents: number;
  }>;
}

interface DbInquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  inquiry_type: string;
  medium_preference: string;
  canvas_tier: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  created_at: string;
}

interface DbSubscriber {
  id: number;
  name: string;
  email: string;
  interests: string[];
  source: string;
  subscribed_at: string;
}

interface DbExhibition {
  id: number;
  status_type: 'live' | 'upcoming' | 'archive';
  status_badge: string;
  dates: string;
  title: string;
  location: string;
  note: string;
}

interface DbJournalPost {
  id: string;
  tag: string;
  date_label: string;
  read_time: string;
  title: string;
  excerpt: string;
}

type AdminTab = 'artworks' | 'orders' | 'inquiries' | 'subscribers' | 'content';

export default function AdminDashboardClient({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const { showToast } = useStore();

  const [tab, setTab] = useState<AdminTab>('artworks');
  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [artworks, setArtworks] = useState<DbArtwork[]>([]);
  const [orders, setOrders] = useState<DbOrder[]>([]);
  const [inquiries, setInquiries] = useState<DbInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<DbSubscriber[]>([]);
  const [exhibitions, setExhibitions] = useState<DbExhibition[]>([]);
  const [journalPosts, setJournalPosts] = useState<DbJournalPost[]>([]);

  // Product Upload / Create Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [categorySlug, setCategorySlug] = useState('manhattan');
  const [medium, setMedium] = useState('Acrylic on Canvas');
  const [dimensions, setDimensions] = useState('');
  const [year, setYear] = useState('2026');
  const [priceStr, setPriceStr] = useState('');
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<'available' | 'reserved' | 'sold'>('available');
  const [imageUrl, setImageUrl] = useState('');
  const [story, setStory] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingArtwork, setSavingArtwork] = useState(false);

  // Content quick-add state
  const [exTitle, setExTitle] = useState('');
  const [exBadge, setExBadge] = useState('Upcoming');
  const [exType, setExType] = useState<'live' | 'upcoming' | 'archive'>('upcoming');
  const [exDates, setExDates] = useState('');
  const [exLocation, setExLocation] = useState('');
  const [exNote, setExNote] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [artRes, ordRes, inqRes, subRes, cntRes] = await Promise.all([
        fetch('/api/admin/artworks', { cache: 'no-store' }),
        fetch('/api/admin/orders', { cache: 'no-store' }),
        fetch('/api/admin/inquiries', { cache: 'no-store' }),
        fetch('/api/admin/subscribers', { cache: 'no-store' }),
        fetch('/api/admin/content', { cache: 'no-store' })
      ]);

      if (artRes.status === 401 || artRes.status === 403) {
        router.push('/admin/login');
        return;
      }

      const [artJson, ordJson, inqJson, subJson, cntJson] = await Promise.all([
        artRes.json(),
        ordRes.json(),
        inqRes.json(),
        subRes.json(),
        cntRes.json()
      ]);

      setCategories(artJson.categories || []);
      setArtworks(artJson.artworks || []);
      setOrders(ordJson.orders || []);
      setInquiries(inqJson.inquiries || []);
      setSubscribers(subJson.subscribers || []);
      setExhibitions(cntJson.exhibitions || []);
      setJournalPosts(cntJson.journalPosts || []);
    } catch {
      showToast('Failed to load studio data.');
    } finally {
      setLoading(false);
    }
  }, [router, showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const resetArtworkForm = () => {
    setEditingId(null);
    setTitle('');
    setCategorySlug(categories[0]?.slug || 'manhattan');
    setMedium('Acrylic on Canvas');
    setDimensions('');
    setYear('2026');
    setPriceStr('');
    setFeatured(false);
    setStatus('available');
    setImageUrl('');
    setStory('');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Image upload failed');
        return;
      }
      setImageUrl(data.imageUrl);
      showToast('Image uploaded to Supabase Storage!');
    } catch {
      showToast('Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveArtwork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dimensions.trim() || !imageUrl.trim() || !story.trim()) {
      showToast('Please fill in Title, Dimensions, Image, and Story.');
      return;
    }

    setSavingArtwork(true);
    const parsedPrice = priceStr.trim() === '' ? null : Number(priceStr);
    const payload = {
      title: title.trim(),
      category_slug: categorySlug,
      medium: medium.trim(),
      dimensions: dimensions.trim(),
      year: year.trim(),
      price: parsedPrice === null || Number.isNaN(parsedPrice) ? null : parsedPrice,
      featured,
      status,
      image_url: imageUrl.trim(),
      story: story.trim()
    };

    try {
      const res = await fetch(
        editingId ? `/api/admin/artworks/${encodeURIComponent(editingId)}` : '/api/admin/artworks',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not save artwork');
        return;
      }
      showToast(editingId ? 'Artwork updated!' : 'New artwork published to shop!');
      resetArtworkForm();
      await loadAll();
    } finally {
      setSavingArtwork(false);
    }
  };

  const startEditArtwork = (work: DbArtwork) => {
    setEditingId(work.id);
    setTitle(work.title);
    setCategorySlug(work.category_slug);
    setMedium(work.medium);
    setDimensions(work.dimensions);
    setYear(work.year);
    setPriceStr(work.price_cents === null ? '' : String(Math.round(work.price_cents / 100)));
    setFeatured(work.featured);
    setStatus(work.status);
    setImageUrl(work.image_url);
    setStory(work.story);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickStatusChange = async (id: string, nextStatus: 'available' | 'reserved' | 'sold') => {
    const res = await fetch(`/api/admin/artworks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus })
    });
    if (res.ok) {
      showToast(`Artwork marked ${nextStatus}.`);
      loadAll();
    }
  };

  const deleteArtwork = async (id: string, workTitle: string) => {
    if (!window.confirm(`Delete "${workTitle}" from the catalog?`)) return;
    const res = await fetch(`/api/admin/artworks/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Artwork deleted.');
      loadAll();
    }
  };

  const updateOrderStatus = async (orderId: string, paymentStatus: DbOrder['payment_status']) => {
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, paymentStatus })
    });
    if (res.ok) {
      showToast(`Order ${orderId} updated to ${paymentStatus}.`);
      loadAll();
    }
  };

  const updateInquiryStatus = async (id: number, nextStatus: DbInquiry['status']) => {
    const res = await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: nextStatus })
    });
    if (res.ok) {
      showToast('Inquiry status updated.');
      loadAll();
    }
  };

  const handleAddExhibition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exTitle.trim() || !exDates.trim() || !exLocation.trim() || !exNote.trim()) {
      showToast('Fill all exhibition fields.');
      return;
    }
    const res = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'exhibition',
        status_type: exType,
        status_badge: exBadge,
        dates: exDates,
        title: exTitle,
        location: exLocation,
        note: exNote,
        cta_label: exType === 'live' ? 'View Works' : 'Get Invite',
        cta_action: exType === 'live' ? 'shop' : 'email'
      })
    });
    if (res.ok) {
      showToast('Exhibition added!');
      setExTitle('');
      setExDates('');
      setExLocation('');
      setExNote('');
      loadAll();
    }
  };

  const deleteContent = async (kind: 'exhibition' | 'journal', id: string | number) => {
    const res = await fetch(`/api/admin/content?kind=${kind}&id=${encodeURIComponent(String(id))}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      showToast('Entry deleted.');
      loadAll();
    }
  };

  return (
    <section className="admin-shell watermark-linen">
      <div className="container">
        <div className="admin-header-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <BrandLogo variant="card" />
            <div>
              <span className="eyebrow">Supabase Studio Backend</span>
              <h1 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                April Kristine Studio Admin
              </h1>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                Signed in as <strong>{adminEmail}</strong>
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn--outline-dark btn--sm" onClick={loadAll}>
              Refresh Data
            </button>
            <button type="button" className="btn btn--maroon btn--sm" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="admin-stats-row">
          <div className="admin-stat-card">
            <span>Total Artworks</span>
            <strong>{artworks.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Orders / Reservations</span>
            <strong>{orders.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Inquiries &amp; Commissions</span>
            <strong>{inquiries.filter((i) => i.status === 'new').length} New</strong>
          </div>
          <div className="admin-stat-card">
            <span>Email List Subscribers</span>
            <strong>{subscribers.length}</strong>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs" role="tablist">
          {(
            [
              { id: 'artworks', label: `Artworks & Upload (${artworks.length})` },
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'inquiries', label: `Inquiries (${inquiries.length})` },
              { id: 'subscribers', label: `Email List (${subscribers.length})` },
              { id: 'content', label: `Exhibitions & Journal` }
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              className={`filter-chip ${tab === t.id ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="studio-form">Loading studio records from Supabase...</div>
        ) : (
          <>
            {/* TAB 1: ARTWORKS & UPLOAD */}
            {tab === 'artworks' && (
              <div className="admin-grid-2">
                <form className="studio-form" onSubmit={handleSaveArtwork}>
                  <h2 className="studio-form__title">
                    {editingId ? 'Edit Artwork' : 'Upload New Original Artwork'}
                  </h2>

                  <div className="form-group">
                    <label htmlFor="artFile">Upload Artwork Photo (Supabase Storage)</label>
                    <input
                      type="file"
                      id="artFile"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileUpload}
                    />
                    {uploadingImage && (
                      <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--turquoise-deep)' }}>
                        Uploading image to Supabase Storage...
                      </p>
                    )}
                    {imageUrl && (
                      <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                        <img src={imageUrl} alt="Artwork preview" className="admin-thumb" />
                        <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', wordBreak: 'break-all' }}>
                          {imageUrl}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="artImageUrl">Or Image URL *</label>
                    <input
                      type="text"
                      id="artImageUrl"
                      required
                      placeholder="https://... or /assets/artworks/..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="artTitle">Title *</label>
                    <input
                      type="text"
                      id="artTitle"
                      required
                      placeholder="e.g. Desert Horizon Vessel"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="artCat">Category / Series *</label>
                      <select
                        id="artCat"
                        value={categorySlug}
                        onChange={(e) => setCategorySlug(e.target.value)}
                      >
                        {categories.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="artYear">Year *</label>
                      <input
                        type="text"
                        id="artYear"
                        required
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="artMedium">Medium *</label>
                      <input
                        type="text"
                        id="artMedium"
                        required
                        placeholder="Acrylic on Canvas or Ceramic Sculpture"
                        value={medium}
                        onChange={(e) => setMedium(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="artDims">Dimensions *</label>
                      <input
                        type="text"
                        id="artDims"
                        required
                        placeholder='e.g. 24" × 30" × 1.5"'
                        value={dimensions}
                        onChange={(e) => setDimensions(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="artPrice">Price USD (blank = Price on Request)</label>
                      <input
                        type="number"
                        id="artPrice"
                        min="0"
                        step="1"
                        placeholder="e.g. 800"
                        value={priceStr}
                        onChange={(e) => setPriceStr(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="artStatus">1/1 Availability Status</label>
                      <select
                        id="artStatus"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as DbArtwork['status'])}
                      >
                        <option value="available">Available</option>
                        <option value="reserved">Reserved</option>
                        <option value="sold">Sold</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="artStory">Artwork Story / Provenance Note *</label>
                    <textarea
                      id="artStory"
                      rows={3}
                      required
                      placeholder="Describe the piece, inspiration, or materials..."
                      value={story}
                      onChange={(e) => setStory(e.target.value)}
                    />
                  </div>

                  <label className="checkbox-field">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                    />
                    <span>Feature this original work on the Home Page</span>
                  </label>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button type="submit" className="btn btn--turquoise btn--full" disabled={savingArtwork}>
                      {savingArtwork ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Artwork to Shop'}
                    </button>
                    {editingId && (
                      <button type="button" className="btn btn--outline-dark" onClick={resetArtworkForm}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Work</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {artworks.map((w) => (
                        <tr key={w.id}>
                          <td>
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                              <img src={w.image_url} alt={w.title} className="admin-thumb" />
                              <div>
                                <strong>{w.title}</strong>
                                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                                  {w.dimensions} &middot; {w.year}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>{w.price_cents === null ? 'On Request' : formatUSD(Math.round(w.price_cents / 100))}</td>
                          <td>
                            <select
                              aria-label={`Status for ${w.title}`}
                              value={w.status}
                              onChange={(e) => quickStatusChange(w.id, e.target.value as DbArtwork['status'])}
                              style={{ padding: '4px 6px', fontSize: '0.78rem' }}
                            >
                              <option value="available">Available</option>
                              <option value="reserved">Reserved</option>
                              <option value="sold">Sold</option>
                            </select>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button
                                type="button"
                                className="btn btn--outline-dark btn--sm"
                                onClick={() => startEditArtwork(w)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn--ghost-dark btn--sm"
                                onClick={() => deleteArtwork(w.id, w.title)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: ORDERS */}
            {tab === 'orders' && (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Collector</th>
                      <th>Artworks</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '2.5rem' }}>
                          No orders placed yet.
                        </td>
                      </tr>
                    ) : (
                      orders.map((o) => (
                        <tr key={o.order_id}>
                          <td>
                            <strong>{o.order_id}</strong>
                            <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                              {new Date(o.created_at).toLocaleDateString()} &middot; {o.payment_method}
                            </div>
                          </td>
                          <td>
                            <strong>{o.collector_name}</strong>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                              {o.collector_email} &middot; {o.collector_phone}
                              <br />
                              {o.delivery_method}: {o.shipping_address}
                            </div>
                          </td>
                          <td>
                            {(o.order_items || []).map((it) => (
                              <div key={it.id} style={{ fontSize: '0.82rem' }}>
                                {it.title_snapshot} ({it.dimensions_snapshot})
                              </div>
                            ))}
                          </td>
                          <td>
                            <strong>{formatUSD(Math.round(o.total_cents / 100))}</strong>
                          </td>
                          <td>
                            <select
                              value={o.payment_status}
                              onChange={(e) => updateOrderStatus(o.order_id, e.target.value as DbOrder['payment_status'])}
                              style={{ padding: '5px 8px', fontSize: '0.8rem' }}
                            >
                              <option value="invoice_sent">Invoice Sent (Reserved)</option>
                              <option value="pending">Pending</option>
                              <option value="paid">Paid (Marks Sold)</option>
                              <option value="cancelled">Cancelled (Release)</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 3: INQUIRIES */}
            {tab === 'inquiries' && (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>From</th>
                      <th>Type &amp; Details</th>
                      <th>Message</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.length === 0 ? (
                      <tr>
                        <td colSpan={4} style={{ textAlign: 'center', padding: '2.5rem' }}>
                          No contact or commission inquiries yet.
                        </td>
                      </tr>
                    ) : (
                      inquiries.map((inq) => (
                        <tr key={inq.id}>
                          <td>
                            <strong>{inq.name}</strong>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                              {inq.email}
                              {inq.phone ? ` · ${inq.phone}` : ''}
                            </div>
                          </td>
                          <td>
                            <strong>{inq.inquiry_type}</strong>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                              {inq.canvas_tier || inq.medium_preference || 'General'}
                            </div>
                          </td>
                          <td style={{ maxWidth: '380px' }}>{inq.message}</td>
                          <td>
                            <select
                              value={inq.status}
                              onChange={(e) => updateInquiryStatus(inq.id, e.target.value as DbInquiry['status'])}
                              style={{ padding: '5px 8px', fontSize: '0.8rem' }}
                            >
                              <option value="new">New</option>
                              <option value="replied">Replied</option>
                              <option value="archived">Archived</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 4: SUBSCRIBERS */}
            {tab === 'subscribers' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                  <a href="/api/admin/subscribers?format=csv" className="btn btn--turquoise btn--sm">
                    Download Email List CSV &darr;
                  </a>
                </div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Interests</th>
                        <th>Source</th>
                        <th>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '2.5rem' }}>
                            No email list subscribers yet.
                          </td>
                        </tr>
                      ) : (
                        subscribers.map((s) => (
                          <tr key={s.id}>
                            <td>
                              <strong>{s.name}</strong>
                            </td>
                            <td>{s.email}</td>
                            <td>{(s.interests || []).join(', ') || 'All'}</td>
                            <td>{s.source}</td>
                            <td>{new Date(s.subscribed_at).toLocaleDateString()}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: EXHIBITIONS & JOURNAL */}
            {tab === 'content' && (
              <div className="admin-grid-2">
                <form className="studio-form" onSubmit={handleAddExhibition}>
                  <h2 className="studio-form__title">Add Exhibition Notice</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="exType">Status Type</label>
                      <select
                        id="exType"
                        value={exType}
                        onChange={(e) => setExType(e.target.value as DbExhibition['status_type'])}
                      >
                        <option value="live">Current Showcase</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="archive">Past / Archive</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="exBadge">Badge Text</label>
                      <input id="exBadge" value={exBadge} onChange={(e) => setExBadge(e.target.value)} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="exDates">Dates</label>
                    <input
                      id="exDates"
                      placeholder="e.g. May 12 – June 30, 2026"
                      value={exDates}
                      onChange={(e) => setExDates(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="exTitle">Exhibition Title</label>
                    <input id="exTitle" value={exTitle} onChange={(e) => setExTitle(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="exLoc">Gallery / City</label>
                    <input id="exLoc" value={exLocation} onChange={(e) => setExLocation(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="exNote">Summary Note</label>
                    <textarea id="exNote" rows={3} value={exNote} onChange={(e) => setExNote(e.target.value)} required />
                  </div>
                  <button type="submit" className="btn btn--turquoise btn--full">
                    Add Exhibition
                  </button>
                </form>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Exhibitions ({exhibitions.length})</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {exhibitions.map((ex) => (
                          <tr key={ex.id}>
                            <td>
                              <strong>{ex.title}</strong>
                              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                                {ex.status_badge} &middot; {ex.dates} &middot; {ex.location}
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--ghost-dark btn--sm"
                                onClick={() => deleteContent('exhibition', ex.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Studio Journal Essays ({journalPosts.length})</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {journalPosts.map((jp) => (
                          <tr key={jp.id}>
                            <td>
                              <strong>{jp.title}</strong>
                              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                                {jp.tag} &middot; {jp.date_label}
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn--ghost-dark btn--sm"
                                onClick={() => deleteContent('journal', jp.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
