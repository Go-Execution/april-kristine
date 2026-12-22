'use client';

import React from 'react';
import Link from 'next/link';
import { formatUSD, type Artwork } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';

export default function ArtworkCard({ work }: { work: Artwork }) {
  const { isInCart, addToCart } = useStore();
  const inBag = isInCart(work.id);
  const hasPrice = work.price !== null;
  const status = work.status || 'available';
  const isAvailable = status === 'available';
  const mailSub = encodeURIComponent(`Price Inquiry: ${work.title}`);
  const productHref = `/product?id=${encodeURIComponent(work.id)}`;

  return (
    <article className="artwork-card" data-work-id={work.id}>
      <div className="artwork-card__media">
        <Link href={productHref} className="artwork-card__img-link" aria-label={`View ${work.title}`}>
          <img
            src={work.image}
            alt={`${work.title} — ${work.medium}`}
            width={600}
            height={750}
            loading="lazy"
          />
        </Link>
        <div className="artwork-card__tags">
          <span className="tag-pill tag-pill--original">
            {status === 'sold' ? 'Sold (Collected)' : status === 'reserved' ? 'Reserved' : '1 / 1 Original'}
          </span>
          <Link
            href={`/category?cat=${encodeURIComponent(work.category)}`}
            className="tag-pill tag-pill--category tag-pill--link"
          >
            {work.categoryLabel}
          </Link>
        </div>
        <Link href={productHref} className="artwork-card__quick">
          View Product Details &rarr;
        </Link>
      </div>
      <div className="artwork-card__body">
        <h3 className="artwork-card__title">
          <Link href={productHref}>{work.title}</Link>
        </h3>
        <p className="artwork-card__meta">
          {work.medium} &middot; {work.dimensions} &middot; {work.year}
        </p>
        <p className="artwork-card__story">{work.story}</p>
        <div className="artwork-card__footer">
          <div className="artwork-card__price">
            {hasPrice ? (
              formatUSD(work.price)
            ) : (
              <span style={{ fontSize: '1.15rem' }}>Price on Request</span>
            )}
            <small>{isAvailable ? 'Non-Duplicated' : status === 'sold' ? 'Private Collection' : 'Held on Invoice'}</small>
          </div>
          <div className="artwork-card__actions">
            {!isAvailable ? (
              <button type="button" className="artwork-card__btn is-unavailable" disabled>
                {status === 'sold' ? 'Sold' : 'Reserved'}
              </button>
            ) : hasPrice ? (
              <button
                type="button"
                className={`artwork-card__btn ${inBag ? 'in-bag' : ''}`}
                onClick={() => addToCart(work.id, { workOverride: work })}
              >
                {inBag ? 'In Bag ✓' : 'Add to Cart'}
              </button>
            ) : (
              <a
                href={`mailto:apriltsosie@hotmail.com?subject=${mailSub}`}
                className="artwork-card__btn"
                style={{ display: 'inline-flex', alignItems: 'center' }}
              >
                Inquire
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
