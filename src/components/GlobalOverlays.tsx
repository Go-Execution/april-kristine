'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { formatUSD, SOCIAL_LINKS } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import BrandLogo from '@/components/BrandLogo';

export default function GlobalOverlays() {
  const {
    cart,
    cartDrawerOpen,
    emailDrawerOpen,
    mobileMenuOpen,
    toastMessage,
    openEmailDrawer,
    closeAllOverlays,
    removeFromCart,
    saveSubscriber,
    showToast
  } = useStore();

  const [subName, setSubName] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [interests, setInterests] = useState<string[]>([
    'Original Paintings',
    'Ceramic Sculptures',
    'Exhibitions'
  ]);
  const [emailFeedback, setEmailFeedback] = useState<string | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  const toggleInterest = (val: string) => {
    setInterests((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const [submitting, setSubmitting] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = subName.trim();
    const email = subEmail.trim();
    if (!name || !email || !email.includes('@')) {
      setEmailFeedback('Please provide your name and a valid email address.');
      return;
    }
    setSubmitting(true);
    const res = await saveSubscriber(name, email, interests, 'email_list_drawer');
    setSubmitting(false);
    if (!res.ok) {
      setEmailFeedback(res.error || 'Could not add to email list. Please try again.');
      return;
    }
    setEmailFeedback(
      `Welcome to the Collector’s Circle, ${name}. ${email} has been added to April’s email list.`
    );
    setSubName('');
    setSubEmail('');
    showToast('Added to April’s Email List!');
  };

  return (
    <>
      {/* Persistent Right-Edge "Add to Email List" Tab */}
      <button
        type="button"
        className="email-list-tab"
        id="emailListTab"
        aria-controls="emailDrawer"
        aria-expanded={emailDrawerOpen}
        aria-label="Add to Email List"
        onClick={openEmailDrawer}
      >
        <span className="email-list-tab__diamond" aria-hidden="true"></span>
        <span className="email-list-tab__text">Add to Email List</span>
      </button>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`} id="mobileDrawer" aria-hidden={!mobileMenuOpen}>
        <div className="mobile-drawer__backdrop" onClick={closeAllOverlays}></div>
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <Link href="/" onClick={closeAllOverlays} aria-label="April Kristine Nona Tsosie Artworks Home">
              <BrandLogo variant="drawer" />
            </Link>
            <button type="button" className="drawer-close" onClick={closeAllOverlays} aria-label="Close menu">
              &times;
            </button>
          </div>
          <nav aria-label="Mobile Navigation">
            <ul className="mobile-drawer__links">
              <li>
                <Link href="/" onClick={closeAllOverlays}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" onClick={closeAllOverlays}>
                  Shop All Originals
                </Link>
              </li>
              <li>
                <Link href="/category?cat=manhattan" onClick={closeAllOverlays}>
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/commissions" onClick={closeAllOverlays}>
                  Commissions
                </Link>
              </li>
              <li>
                <Link href="/blog" onClick={closeAllOverlays}>
                  Blog &amp; Exhibitions
                </Link>
              </li>
              <li>
                <Link href="/voice-from-the-artist" onClick={closeAllOverlays}>
                  Voice from the Artist
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={closeAllOverlays}>
                  About the Artist
                </Link>
              </li>
              <li>
                <Link href="/cart" onClick={closeAllOverlays}>
                  Collector Cart
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={closeAllOverlays}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className="mobile-drawer__footer">
            <button type="button" className="btn btn--turquoise btn--full" onClick={openEmailDrawer}>
              Add to Email List
            </button>
            <div className="mobile-drawer__direct">
              <a href="mailto:apriltsosie@hotmail.com">apriltsosie@hotmail.com</a>
              <a href="tel:+15055144702">(505) 514-4702</a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">
                Facebook Page
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {SOCIAL_LINKS.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-Over Collector Bag Drawer */}
      <aside
        className="side-drawer"
        id="cartDrawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cartDrawerTitle"
        hidden={!cartDrawerOpen}
      >
        <div className="side-drawer__backdrop" onClick={closeAllOverlays}></div>
        <div className="side-drawer__panel">
          <div className="side-drawer__head">
            <div>
              <span className="eyebrow eyebrow--turquoise">Collector Acquisition</span>
              <h2 id="cartDrawerTitle">Your Collector Bag</h2>
            </div>
            <button type="button" className="drawer-close" onClick={closeAllOverlays} aria-label="Close bag">
              &times;
            </button>
          </div>

          <div className="side-drawer__body">
            {cart.length === 0 ? (
              <div className="cart-empty">
                <p>Your Collector Bag is currently empty. Explore April’s one-of-a-kind original paintings.</p>
                <Link href="/shop" className="btn btn--turquoise" onClick={closeAllOverlays}>
                  Visit Shop Page
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <Link href={`/product?id=${encodeURIComponent(item.id)}`} onClick={closeAllOverlays}>
                    <img src={item.image} alt={item.title} width={74} height={92} />
                  </Link>
                  <div>
                    <h3 className="cart-item__title">
                      <Link href={`/product?id=${encodeURIComponent(item.id)}`} onClick={closeAllOverlays}>
                        {item.title}
                      </Link>
                    </h3>
                    <p className="cart-item__meta">
                      {item.categoryLabel} &middot; {item.dimensions}
                      <br />
                      Qty: 1 (1/1 Original)
                    </p>
                    <div className="cart-item__row">
                      <span className="cart-item__price">{formatUSD(item.price)}</span>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="side-drawer__foot">
              <div className="cart-summary-row">
                <span>Original Works ({cart.length})</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Insured Fine-Art Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="cart-summary-total">
                <span>Total</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                <Link href="/checkout" className="btn btn--turquoise btn--full" onClick={closeAllOverlays}>
                  Proceed to Checkout &rarr;
                </Link>
                <Link href="/cart" className="btn btn--outline-light btn--full" onClick={closeAllOverlays}>
                  View Full Cart Page
                </Link>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Slide-Over "Add to Email List" Drawer */}
      <aside
        className="side-drawer"
        id="emailDrawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="emailDrawerTitle"
        hidden={!emailDrawerOpen}
      >
        <div className="side-drawer__backdrop" onClick={closeAllOverlays}></div>
        <div className="side-drawer__panel side-drawer__panel--email">
          <div className="side-drawer__head">
            <div>
              <span className="eyebrow eyebrow--turquoise">Collector’s Circle</span>
              <h2 id="emailDrawerTitle">Add to Email List</h2>
            </div>
            <button type="button" className="drawer-close" onClick={closeAllOverlays} aria-label="Close email list drawer">
              &times;
            </button>
          </div>
          <div className="side-drawer__body">
            <p className="email-drawer__lead">
              Receive private previews of new <strong>one-of-a-kind paintings</strong>, ceramic sculptures, and
              invitations to upcoming exhibitions by April Kristine Nona Tsosie.
            </p>
            <ul className="email-perks">
              <li>48-hour collector preview before works go public</li>
              <li>Current &amp; upcoming exhibition dates and opening receptions</li>
              <li>Seasonal commission availability notices</li>
            </ul>
            <form className="studio-form studio-form--dark" id="emailListForm" onSubmit={handleEmailSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="subName">Your Name</label>
                <input
                  type="text"
                  id="subName"
                  name="name"
                  required
                  placeholder="First & Last Name"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="subEmail">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="subEmail"
                  name="email"
                  required
                  placeholder="you@example.com"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                />
              </div>
              <fieldset className="interest-fieldset">
                <legend>I’m most interested in:</legend>
                {[
                  { value: 'Original Paintings', label: 'Original 1/1 Paintings' },
                  { value: 'Ceramic Sculptures', label: 'Ceramic Sculptures' },
                  { value: 'Exhibitions', label: 'Exhibition Openings & Events' },
                  { value: 'Commissions', label: 'Private Painting Commissions' }
                ].map((opt) => (
                  <label key={opt.value} className="checkbox-field checkbox-field--dark">
                    <input
                      type="checkbox"
                      checked={interests.includes(opt.value)}
                      onChange={() => toggleInterest(opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </fieldset>
              <button type="submit" className="btn btn--turquoise btn--full" disabled={submitting}>
                {submitting ? 'Adding...' : 'Add Me to the Email List'}
              </button>
              <p className="email-privacy">No spam — only curated studio &amp; exhibition announcements.</p>
              {emailFeedback && (
                <div className="form-feedback form-feedback--dark" role="status" aria-live="polite">
                  {emailFeedback}
                </div>
              )}
            </form>
          </div>
        </div>
      </aside>

      {/* Toast */}
      {toastMessage && (
        <div className="toast" id="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
}
