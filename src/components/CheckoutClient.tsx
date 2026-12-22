'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatUSD } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';

const PAYMENT_OPTIONS = ['Studio Card Link', 'PayPal', 'Apple Pay', 'Gallery Wire'] as const;

export default function CheckoutClient() {
  const router = useRouter();
  const { cart, cartNote, placeOrder, showToast } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('Insured U.S. Fine-Art Shipping');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateZip, setStateZip] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<(typeof PAYMENT_OPTIONS)[number]>('Studio Card Link');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cartNote && !note) setNote(cartNote);
  }, [cartNote, note]);

  const subtotal = cart.reduce((sum, i) => sum + i.price, 0);

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      !email.includes('@') ||
      !phone.trim() ||
      !street.trim() ||
      !city.trim() ||
      !stateZip.trim()
    ) {
      setError('Please complete all required collector contact and delivery address fields.');
      showToast('Please complete all required checkout fields.');
      return;
    }

    setError(null);
    setSubmitting(true);
    const result = await placeOrder({
      collectorName: name.trim(),
      collectorEmail: email.trim(),
      collectorPhone: phone.trim(),
      deliveryMethod,
      address: `${street.trim()}, ${city.trim()}, ${stateZip.trim()}`,
      paymentMethod,
      note: note.trim()
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error);
      showToast(result.error);
      return;
    }

    const tokenParam = result.order.receiptToken
      ? `&token=${encodeURIComponent(result.order.receiptToken)}`
      : '';
    router.push(`/thank-you?order=${encodeURIComponent(result.order.orderId)}${tokenParam}`);
  };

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
            <span className="eyebrow">No Items in Cart</span>
            <h2 className="section-title" style={{ fontSize: '2.1rem', marginBottom: '0.85rem' }}>
              Your Collector Cart Is Empty
            </h2>
            <p style={{ color: 'var(--ink-muted)', margin: '0 0 2rem' }}>
              Add one of April’s original paintings to your bag before checking out.
            </p>
            <Link href="/shop" className="btn btn--turquoise">
              Return to Shop &rarr;
            </Link>
          </div>
        ) : (
          <form className="checkout-grid" onSubmit={handleSubmit} noValidate>
            <div>
              <div className="checkout-card">
                <h2 className="checkout-card__title">1. Collector Contact Details</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="coName">Full Name *</label>
                    <input
                      type="text"
                      id="coName"
                      required
                      placeholder="Collector full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="coEmail">Email Address *</label>
                    <input
                      type="email"
                      id="coEmail"
                      required
                      placeholder="collector@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="coPhone">Phone Number *</label>
                  <input
                    type="tel"
                    id="coPhone"
                    required
                    placeholder="(505) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="checkout-card">
                <h2 className="checkout-card__title">2. Delivery &amp; Fine-Art Transit</h2>
                <div className="delivery-options">
                  <label
                    className={`option-tile ${
                      deliveryMethod === 'Insured U.S. Fine-Art Shipping' ? 'is-selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="Insured U.S. Fine-Art Shipping"
                      checked={deliveryMethod === 'Insured U.S. Fine-Art Shipping'}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                    />
                    <div>
                      <strong>Insured Fine-Art Shipping</strong>
                      <span>Complimentary archival packaging &amp; tracking</span>
                    </div>
                  </label>
                  <label
                    className={`option-tile ${
                      deliveryMethod === 'Studio Pickup (New York / NM)' ? 'is-selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="Studio Pickup (New York / NM)"
                      checked={deliveryMethod === 'Studio Pickup (New York / NM)'}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                    />
                    <div>
                      <strong>Studio / Gallery Pickup</strong>
                      <span>Coordinate in-person pickup with April</span>
                    </div>
                  </label>
                </div>

                <div className="form-group">
                  <label htmlFor="coStreet">Street Address *</label>
                  <input
                    type="text"
                    id="coStreet"
                    required
                    placeholder="123 Canyon Road"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="coCity">City *</label>
                    <input
                      type="text"
                      id="coCity"
                      required
                      placeholder="Santa Fe"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="coStateZip">State &amp; ZIP *</label>
                    <input
                      type="text"
                      id="coStateZip"
                      required
                      placeholder="NM 87501"
                      value={stateZip}
                      onChange={(e) => setStateZip(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="coNote">Delivery / Provenance Note (Optional)</label>
                  <textarea
                    id="coNote"
                    rows={2}
                    placeholder="Optional dedication on certificate or scheduling preference..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>

              <div className="checkout-card">
                <h2 className="checkout-card__title">3. Preferred Payment Method</h2>
                <div className="checkout-pay-tabs" role="radiogroup" aria-label="Payment method">
                  {PAYMENT_OPTIONS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`pay-tab ${paymentMethod === m ? 'is-selected' : ''}`}
                      onClick={() => setPaymentMethod(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  You selected <strong>{paymentMethod}</strong>. Confirming your acquisition immediately reserves these
                  1/1 originals and sends your secure checkout invoice directly from{' '}
                  <strong>apriltsosie@hotmail.com</strong> — no card details are stored in your browser.
                </p>
              </div>
            </div>

            <aside className="summary-box">
              <h2 className="summary-box__title">Order Summary</h2>
              <div
                style={{
                  display: 'grid',
                  gap: '0.85rem',
                  marginBottom: '1.25rem',
                  paddingBottom: '1.15rem',
                  borderBottom: '1px solid var(--obsidian-border)'
                }}
              >
                {cart.map((item) => (
                  <div key={item.id} style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '54px',
                        height: '68px',
                        objectFit: 'cover',
                        border: '1px solid rgba(46,181,178,0.3)'
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--text-light)' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-light-muted)' }}>{item.dimensions}</div>
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--turquoise-bright)' }}>{formatUSD(item.price)}</div>
                  </div>
                ))}
              </div>

              <div className="summary-line">
                <span>
                  Subtotal ({cart.length} original{cart.length > 1 ? 's' : ''})
                </span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div className="summary-line">
                <span>Insured Transit &amp; Crating</span>
                <span>Complimentary</span>
              </div>
              <div className="summary-total">
                <span>Total Due</span>
                <span>{formatUSD(subtotal)}</span>
              </div>

              <button type="submit" className="btn btn--turquoise btn--full" disabled={submitting}>
                {submitting ? 'Reserving 1/1 Work...' : `Complete Acquisition (${formatUSD(subtotal)})`}
              </button>
              <Link href="/cart" className="btn btn--outline-light btn--full" style={{ marginTop: '0.65rem' }}>
                &larr; Edit Cart
              </Link>
              {error && (
                <div className="form-feedback form-feedback--dark" style={{ marginTop: '1rem' }}>
                  {error}
                </div>
              )}
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
