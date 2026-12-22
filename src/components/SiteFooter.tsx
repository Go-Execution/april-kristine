'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function SiteFooter() {
  const { openEmailDrawer, openCartDrawer } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer watermark-obsidian">
      <div className="navajo-band navajo-band--top" aria-hidden="true"></div>
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link href="/" className="brand-logo">
            <span className="brand-logo__mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
                <polygon points="20,2 38,20 20,38 2,20" stroke="currentColor" strokeWidth="1.6" />
                <polygon points="20,9 31,20 20,31 9,20" stroke="#9B2330" strokeWidth="1.4" />
                <polygon points="20,15 25,20 20,25 15,20" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-logo__text">
              <span className="brand-logo__name">APRIL KRISTINE</span>
              <span className="brand-logo__sub">NONA TSOSIE &middot; FINE ART</span>
            </span>
          </Link>
          <p className="site-footer__bio">
            One-of-a-kind, non-duplicated Navajo fine art paintings, bespoke commissions, and sculptural works.
          </p>
        </div>

        <div className="site-footer__col">
          <h4>Shop &amp; Explore</h4>
          <ul>
            <li>
              <Link href="/shop">Shop All Originals</Link>
            </li>
            <li>
              <Link href="/category?cat=manhattan">Manhatta Series</Link>
            </li>
            <li>
              <Link href="/category?cat=canyon-water">Canyon Series</Link>
            </li>
            <li>
              <Link href="/category?cat=navajo-tapestry">Din&eacute; / Navajo Tapestry</Link>
            </li>
            <li>
              <Link href="/voice-from-the-artist">Voice from the Artist</Link>
            </li>
            <li>
              <Link href="/commissions">Commissions</Link>
            </li>
            <li>
              <Link href="/blog">Blog &amp; Exhibitions</Link>
            </li>
            <li>
              <Link href="/about">About the Artist</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>Collector Tools</h4>
          <ul>
            <li>
              <Link href="/cart">Collector Cart</Link>
            </li>
            <li>
              <Link href="/checkout">Checkout</Link>
            </li>
            <li>
              <Link href="/contact">Contact Studio</Link>
            </li>
            <li>
              <a href="mailto:apriltsosie@hotmail.com">apriltsosie@hotmail.com</a>
            </li>
            <li>
              <a href="tel:+15055144702">(505) 514-4702</a>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={openEmailDrawer}>
                Add to Email List
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={openCartDrawer}>
                View Collector Bag
              </button>
            </li>
            <li>
              <Link href="/admin">Studio Admin</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>&copy; {year} April Kristine Nona Tsosie. All original works &amp; designs reserved.</p>
        <p className="site-footer__provenance">Every painting is a 1/1 non-duplicated original.</p>
      </div>
    </footer>
  );
}
