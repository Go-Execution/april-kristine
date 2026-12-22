'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ARTWORKS, formatUSD, getWorkById } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import ArtworkCard from '@/components/ArtworkCard';

export default function ProductClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const work = getWorkById(searchParams.get('id'));
  const { isInCart, addToCart } = useStore();

  const added = isInCart(work.id);
  const hasPrice = work.price !== null;
  const priceLabel = hasPrice ? formatUSD(work.price) : 'Price on Request';
  const mailSub = encodeURIComponent(`Original Painting Inquiry: ${work.title}`);
  const mailBody = encodeURIComponent(
    `Hello April,\n\nI am interested in "${work.title}" (${work.dimensions}, ${work.medium}, ${priceLabel}).\n\nPlease share availability and shipping details.`
  );
  const related = ARTWORKS.filter((w) => w.category === work.category && w.id !== work.id).slice(0, 3);

  return (
    <section className="section section--linen watermark-linen">
      <div className="container">
        <nav className="breadcrumb" style={{ color: 'var(--ink-muted)', marginBottom: '2rem' }} aria-label="Breadcrumb">
          <Link href="/" style={{ color: 'var(--turquoise-deep)' }}>
            Home
          </Link>{' '}
          <span>/</span>{' '}
          <Link href="/shop" style={{ color: 'var(--turquoise-deep)' }}>
            Shop
          </Link>{' '}
          <span>/</span>{' '}
          <Link
            href={`/category?cat=${encodeURIComponent(work.category)}`}
            style={{ color: 'var(--turquoise-deep)' }}
          >
            {work.categoryLabel}
          </Link>{' '}
          <span>/</span> <span>{work.title}</span>
        </nav>

        <div className="pdp-grid">
          <div className="pdp-frame">
            <img src={work.image} alt={`${work.title} — ${work.medium}`} />
            <div className="pdp-zoom-note">
              <span>{work.categoryLabel}</span>
              <span>1 / 1 Original Canvas</span>
            </div>
          </div>

          <div className="pdp-info">
            <Link
              href={`/category?cat=${encodeURIComponent(work.category)}`}
              className="eyebrow"
              style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
            >
              {work.categoryLabel}
            </Link>
            <h1 className="pdp-info__title">{work.title}</h1>
            <div className="pdp-info__price">
              {priceLabel}
              <small>Strictly 1 of 1 &middot; Non-Duplicated</small>
            </div>
            <p className="pdp-info__story">{work.story}</p>

            <div className="pdp-specs">
              <div>
                <span>Medium</span>
                <strong>{work.medium}</strong>
              </div>
              <div>
                <span>Dimensions</span>
                <strong>{work.dimensions}</strong>
              </div>
              <div>
                <span>Year Created</span>
                <strong>{work.year}</strong>
              </div>
              <div>
                <span>Edition</span>
                <strong>1 of 1 Original (No Prints)</strong>
              </div>
            </div>

            <div className="pdp-actions">
              {hasPrice ? (
                <>
                  <button type="button" className="btn btn--turquoise btn--full" onClick={() => addToCart(work.id)}>
                    {added ? 'In Collector Bag — Open Bag ✓' : 'Add Original to Cart'}
                  </button>
                  <div className="pdp-actions__row">
                    <button
                      type="button"
                      className="btn btn--maroon btn--full"
                      onClick={() => {
                        addToCart(work.id, { openDrawer: false });
                        router.push('/checkout');
                      }}
                    >
                      Acquire Now &rarr;
                    </button>
                    <a
                      href={`mailto:apriltsosie@hotmail.com?subject=${mailSub}&body=${mailBody}`}
                      className="btn btn--outline-dark btn--full"
                    >
                      Email April
                    </a>
                  </div>
                </>
              ) : (
                <a
                  href={`mailto:apriltsosie@hotmail.com?subject=${mailSub}&body=${mailBody}`}
                  className="btn btn--turquoise btn--full"
                >
                  Inquire with April for Price &amp; Availability &rarr;
                </a>
              )}
            </div>

            <div className="pdp-assurance">
              <div>
                <strong>Complimentary Insured Shipping:</strong> Archival fine-art packaging with full transit coverage
                across the U.S.
              </div>
              <div>
                <strong>Certificate of Authenticity:</strong> Hand-signed provenance &amp; non-duplication guarantee
                from April Kristine Nona Tsosie.
              </div>
              <div>
                <strong>Payment Methods:</strong> Credit/Debit Card, Apple Pay, PayPal, or Direct Gallery Wire.
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--ink-border)' }}>
          <div className="journal-block__head">
            <h2 className="subsection-title">More From This Series</h2>
            <Link href={`/category?cat=${encodeURIComponent(work.category)}`} className="text-action">
              View Full Series &rarr;
            </Link>
          </div>
          <div className="gallery-grid gallery-grid--uniform">
            {related.map((item) => (
              <ArtworkCard key={item.id} work={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
