'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { SOCIAL_LINKS } from '@/data/catalog';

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
          <div className="site-footer__social">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="social-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              Facebook Page
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="social-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              Instagram {SOCIAL_LINKS.instagramHandle}
            </a>
          </div>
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
