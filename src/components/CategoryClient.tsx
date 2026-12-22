'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import ArtworkCard from '@/components/ArtworkCard';

export default function CategoryClient() {
  const searchParams = useSearchParams();
  const { artworks, categories } = useStore();
  const catParam = searchParams.get('cat');
  const activeCat = categories.find((c) => c.slug === catParam) || categories[0];
  const works = artworks.filter((w) => w.category === activeCat.slug);
  const otherCats = categories.filter((c) => c.slug !== activeCat.slug);

  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/shop">Shop</Link> <span>/</span>{' '}
            <span>{activeCat.name}</span>
          </nav>
          <span className="eyebrow eyebrow--turquoise">{activeCat.tagline}</span>
          <h1 className="page-banner__title">{activeCat.name}</h1>
          <p className="page-banner__lead">{activeCat.description}</p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.4rem' }} aria-hidden="true"></div>
      </section>

      <section className="section section--linen watermark-linen">
        <div className="container">
          <div className="shop-toolbar">
            <div className="filter-bar" role="navigation" aria-label="Switch category">
              {categories.map((c) => {
                const count = artworks.filter((w) => w.category === c.slug).length;
                return (
                  <Link
                    key={c.slug}
                    href={`/category?cat=${encodeURIComponent(c.slug)}`}
                    className={`filter-chip ${c.slug === activeCat.slug ? 'is-active' : ''}`}
                  >
                    {c.shortName} <span className="filter-chip__num">{count}</span>
                  </Link>
                );
              })}
            </div>
            <Link href="/shop" className="text-action">
              View All Works &rarr;
            </Link>
          </div>

          <div className="gallery-grid gallery-grid--uniform">
            {works.map((work) => (
              <ArtworkCard key={work.id} work={work} />
            ))}
          </div>

          <div style={{ marginTop: '4.5rem' }}>
            <h2 className="subsection-title" style={{ marginBottom: '0.5rem' }}>
              Explore Other Series
            </h2>
            <div className="category-grid">
              {otherCats.map((c) => {
                const catWorks = artworks.filter((w) => w.category === c.slug);
                const thumb = catWorks[0]?.image || '/assets/artworks/at-the-water-in-manhattan.jpg';
                return (
                  <Link
                    key={c.slug}
                    href={`/category?cat=${encodeURIComponent(c.slug)}`}
                    className="category-card"
                  >
                    <div className="category-card__media">
                      <img src={thumb} alt={c.name} loading="lazy" />
                    </div>
                    <div className="category-card__body">
                      <span className="category-card__count">{catWorks.length} Original Works</span>
                      <h3 className="category-card__title">{c.name}</h3>
                      <p className="category-card__desc">{c.description}</p>
                      <span className="category-card__cta">Explore Series &rarr;</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
