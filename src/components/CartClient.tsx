'use client';

import React from 'react';
import Link from 'next/link';
import { formatUSD } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';

export default function CartClient() {
  const { cart, cartNote, setCartNote, removeFromCart } = useStore();
  const subtotal = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <section className="section section--linen watermark-linen">
      <div className="container">
        {cart.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 1.5rem',
              background: 'var(--paper)',
              border: '1px solid var(--ink-border)',
              maxWidth: '680px',
              marginInline: 'auto'
            }}
          >
            <span className="eyebrow">Collector Cart Empty</span>
            <h2 className="section-title" style={{ fontSize: '2.2rem', marginBottom: '0.85rem' }}>
              No Originals Reserved Yet
            </h2>
            <p style={{ color: 'var(--ink-muted)', margin: '0 0 2rem' }}>
              Explore April Kristine Nona Tsosie’s original canvases across the Manhattan, Canyon &amp; Water, and Navajo
              Tapestry series.
            </p>
            <Link href="/shop" className="btn btn--turquoise">
              Browse Shop Page &rarr;
            </Link>
          </div>
        ) : (
          <div className="cart-page-grid">
            <div>
              <div className="cart-table-list">
                {cart.map((item) => (
                  <article key={item.id} className="cart-row-card">
                    <Link href={`/product?id=${encodeURIComponent(item.id)}`}>
                      <img src={item.image} alt={item.title} />
                    </Link>
                    <div>
                      <h2 className="cart-row-card__title">
                        <Link href={`/product?id=${encodeURIComponent(item.id)}`}>{item.title}</Link>
                      </h2>
                      <p className="cart-row-card__meta">
                        {item.medium} &middot; {item.dimensions} &middot; {item.year}
                      </p>
                      <span className="cart-row-card__badge">Qty: 1 &middot; Strictly 1/1 Original</span>
                    </div>
                    <div className="cart-row-card__right">
                      <div className="cart-row-card__price">{formatUSD(item.price)}</div>
                      <button
                        type="button"
                        className="cart-item__remove"
                        style={{ color: 'var(--maroon)' }}
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove Artwork
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="studio-form" style={{ marginTop: '1.5rem', padding: '1.5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="cartNoteInput">Collector Delivery or Framing Note (Optional)</label>
                  <textarea
                    id="cartNoteInput"
                    rows={3}
                    placeholder="Add special delivery instructions, gift dedication, or studio pickup preference..."
                    value={cartNote}
                    onChange={(e) => setCartNote(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <aside className="summary-box">
              <h2 className="summary-box__title">Acquisition Summary</h2>
              <div className="summary-line">
                <span>Selected Originals ({cart.length})</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div className="summary-line">
                <span>Insured U.S. Fine-Art Crating</span>
                <span>Complimentary</span>
              </div>
              <div className="summary-line">
                <span>Signed Certificate of Authenticity</span>
                <span>Included</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <Link href="/checkout" className="btn btn--turquoise btn--full">
                  Proceed to Checkout &rarr;
                </Link>
                <Link href="/shop" className="btn btn--outline-light btn--full">
                  Continue Shopping
                </Link>
              </div>
              <p className="email-privacy">
                Questions? Call{' '}
                <a href="tel:+15055144702" style={{ color: 'var(--turquoise-bright)' }}>
                  (505) 514-4702
                </a>{' '}
                or email apriltsosie@hotmail.com
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
