'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { type CategorySlug } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import ArtworkCard from '@/components/ArtworkCard';

export default function ShopClient() {
  const { artworks } = useStore();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat');
  const validInitial =
    initialCat === 'manhattan' || initialCat === 'canyon-water' || initialCat === 'navajo-tapestry'
      ? initialCat
      : 'all';

  const [activeFilter, setActiveFilter] = useState<'all' | CategorySlug>(validInitial);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'year-desc'>('featured');

  const counts = useMemo(
    () => ({
      all: artworks.length,
      manhattan: artworks.filter((w) => w.category === 'manhattan').length,
      canyon: artworks.filter((w) => w.category === 'canyon-water').length,
      tapestry: artworks.filter((w) => w.category === 'navajo-tapestry').length
    }),
    [artworks]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = artworks.filter((w) => {
      const matchesCat = activeFilter === 'all' || w.category === activeFilter;
      const matchesQuery =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.dimensions.toLowerCase().includes(q) ||
        w.year.includes(q) ||
        w.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sort === 'price-asc') {
      list.sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    } else if (sort === 'price-desc') {
      list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sort === 'year-desc') {
      list.sort((a, b) => Number(b.year) - Number(a.year));
    }
    return list;
  }, [artworks, activeFilter, search, sort]);

  return (
    <section className="section section--linen watermark-linen">
      <div className="container">
        <div className="shop-toolbar">
          <div className="filter-bar" role="tablist" aria-label="Filter by series">
            <button
              type="button"
              className={`filter-chip ${activeFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Originals <span className="filter-chip__num">{counts.all}</span>
            </button>
            <button
              type="button"
              className={`filter-chip ${activeFilter === 'manhattan' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('manhattan')}
            >
              Manhattan Series <span className="filter-chip__num">{counts.manhattan}</span>
            </button>
            <button
              type="button"
              className={`filter-chip ${activeFilter === 'canyon-water' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('canyon-water')}
            >
              Canyon &amp; Water <span className="filter-chip__num">{counts.canyon}</span>
            </button>
            <button
              type="button"
              className={`filter-chip ${activeFilter === 'navajo-tapestry' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('navajo-tapestry')}
            >
              Tapestry &amp; Spirit <span className="filter-chip__num">{counts.tapestry}</span>
            </button>
          </div>

          <div className="shop-controls">
            <input
              type="search"
              className="shop-search"
              placeholder="Search title, size, year..."
              aria-label="Search artworks"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="shop-sort"
              aria-label="Sort artworks"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
            >
              <option value="featured">Sort: Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="year-desc">Year: Newest First</option>
            </select>
          </div>
        </div>

        <p className="shop-count-label">
          Showing {filtered.length} original artwork{filtered.length === 1 ? '' : 's'}
        </p>

        <div className="gallery-grid gallery-grid--uniform" aria-live="polite">
          {filtered.length > 0 ? (
            filtered.map((work) => <ArtworkCard key={work.id} work={work} />)
          ) : (
            <div
              style={{
                gridColumn: 'span 12',
                textAlign: 'center',
                padding: '3rem',
                background: 'var(--paper)',
                border: '1px solid var(--ink-border)'
              }}
            >
              <p style={{ margin: '0 0 1rem', color: 'var(--ink-muted)' }}>No paintings matched your search.</p>
              <button
                type="button"
                className="btn btn--turquoise"
                onClick={() => {
                  setActiveFilter('all');
                  setSearch('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        <div className="guarantee-strip">
          <div className="guarantee-item">
            <span className="guarantee-item__icon" aria-hidden="true">
              &#9670;
            </span>
            <div>
              <h3>Explore Category Pages</h3>
              <p>
                Browse series narratives on our{' '}
                <Link
                  href="/category?cat=manhattan"
                  style={{ color: 'var(--turquoise-bright)', textDecoration: 'underline' }}
                >
                  Category Showcase Pages
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="guarantee-item">
            <span className="guarantee-item__icon" aria-hidden="true">
              &#9670;
            </span>
            <div>
              <h3>Custom Commissions</h3>
              <p>
                Want a bespoke size?{' '}
                <Link href="/commissions" style={{ color: 'var(--turquoise-bright)', textDecoration: 'underline' }}>
                  Request a painting commission
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="guarantee-item">
            <span className="guarantee-item__icon" aria-hidden="true">
              &#9670;
            </span>
            <div>
              <h3>Direct Artist Contact</h3>
              <p>
                Questions? Email{' '}
                <a
                  href="mailto:apriltsosie@hotmail.com"
                  style={{ color: 'var(--turquoise-bright)', textDecoration: 'underline' }}
                >
                  apriltsosie@hotmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
