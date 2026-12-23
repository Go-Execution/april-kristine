'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { formatUSD } from '@/data/catalog';
import { useStore, type OrderRecord } from '@/context/StoreContext';
import BrandLogo from '@/components/BrandLogo';

export default function ThankYouClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');
  const token = searchParams.get('token');
  const { fetchOrderReceipt, getOrderById } = useStore();

  const [order, setOrder] = useState<OrderRecord | null>(() => getOrderById(orderId));
  const [loading, setLoading] = useState(Boolean(orderId && token));

  useEffect(() => {
    let active = true;
    if (orderId) {
      fetchOrderReceipt(orderId, token).then((res) => {
        if (!active) return;
        if (res) setOrder(res);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
    return () => {
      active = false;
    };
  }, [orderId, token, fetchOrderReceipt]);

  if (loading && !order) {
    return (
      <section className="section section--linen watermark-linen">
        <div className="container">
          <div className="thank-you-card" style={{ textAlign: 'center' }}>
            <p style={{ margin: 0, color: 'var(--ink-muted)' }}>Loading your verified acquisition receipt...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="section section--linen watermark-linen">
        <div className="container">
          <div className="thank-you-card" style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'center' }}>
              <BrandLogo variant="card" />
            </div>
            <span className="thank-you-badge">Collector Studio</span>
            <h1 className="section-title" style={{ marginBottom: '0.85rem' }}>
              Thank You for Visiting April’s Studio
            </h1>
            <p style={{ color: 'var(--ink-muted)', margin: '0 0 1.8rem' }}>
              No recent order was found in this browser session. Explore April’s one-of-a-kind paintings or reach out
              directly.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
              <Link href="/shop" className="btn btn--turquoise">
                Browse Shop Page
              </Link>
              <Link href="/" className="btn btn--outline-dark">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const itemLines = order.items.map((i) => `- ${i.title} (${i.dimensions}) — ${formatUSD(i.price)}`).join('\n');
  const mailSubject = encodeURIComponent(`Collector Order Confirmation: ${order.orderId}`);
  const mailBody = encodeURIComponent(
    `Hello April,\n\nI completed my reservation (${order.orderId}) for:\n${itemLines}\n\nTotal: ${formatUSD(
      order.total
    )}\nDelivery: ${order.deliveryMethod}\nAddress: ${order.address}\nPayment Method: ${order.paymentMethod}\n${
      order.note ? `Note: ${order.note}\n` : ''
    }\nBest regards,\n${order.collectorName} (${order.collectorPhone})`
  );

  return (
    <section className="section section--linen watermark-linen">
      <div className="container">
        <div className="thank-you-card">
          <div style={{ marginBottom: '1.25rem' }}>
            <BrandLogo variant="card" />
          </div>
          <span className="thank-you-badge">&#10003; Acquisition Confirmed &middot; {order.orderId}</span>
          <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Thank You, {order.collectorName}
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '1rem', margin: 0 }}>
            Your one-of-a-kind original work{order.items.length > 1 ? 's have' : ' has'} been reserved in the studio
            registry. April Kristine Nona Tsosie’s studio will follow up at <strong>{order.collectorEmail}</strong>{' '}
            with your insured shipping schedule and signed Certificate of Authenticity.
          </p>

          <div className="thank-you-meta">
            <div>
              <span>Order Reference</span>
              <strong>{order.orderId}</strong>
            </div>
            <div>
              <span>Payment Method</span>
              <strong>{order.paymentMethod}</strong>
            </div>
            <div>
              <span>Delivery Method</span>
              <strong>{order.deliveryMethod}</strong>
            </div>
          </div>

          <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', margin: '0 0 1.4rem' }}>
            <strong>Delivery Address:</strong> {order.address}
            {order.note && (
              <>
                <br />
                <strong>Collector Note:</strong> {order.note}
              </>
            )}
          </p>

          <div className="cart-table-list" style={{ marginBottom: '1.6rem' }}>
            {order.items.map((item) => (
              <div key={item.id} className="cart-row-card">
                <img src={item.image} alt={item.title} />
                <div>
                  <h2 className="cart-row-card__title">{item.title}</h2>
                  <p className="cart-row-card__meta">
                    {item.medium} &middot; {item.dimensions}
                  </p>
                  <span className="cart-row-card__badge">1 / 1 Non-Duplicated Original</span>
                </div>
                <div className="cart-row-card__right">
                  <div className="cart-row-card__price">{formatUSD(item.price)}</div>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '1rem 0 1.6rem',
              borderTop: '1px solid var(--ink-border)',
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 700
            }}
          >
            <span>Total</span>
            <span>{formatUSD(order.total)}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a href={`mailto:apriltsosie@hotmail.com?subject=${mailSubject}&body=${mailBody}`} className="btn btn--turquoise">
              Send Copy to April’s Email &rarr;
            </a>
            <button type="button" className="btn btn--outline-dark" onClick={() => window.print()}>
              Print Receipt
            </button>
            <Link href="/shop" className="btn btn--maroon">
              Continue Exploring Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
