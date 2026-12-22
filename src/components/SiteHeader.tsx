'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { SOCIAL_LINKS } from '@/data/catalog';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop', alsoActivePrefix: '/product' },
  { href: '/category?cat=manhattan', label: 'Categories', matchPrefix: '/category' },
  { href: '/voice-from-the-artist', label: 'Artist Voice' },
  { href: '/commissions', label: 'Commissions' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { cart, openCartDrawer, openEmailDrawer, openMobileMenu, cartDrawerOpen, mobileMenuOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isNavActive = (item: (typeof NAV_LINKS)[number]) => {
    if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
    if (item.alsoActivePrefix && pathname.startsWith(item.alsoActivePrefix)) return true;
    return pathname === item.href;
  };

  return (
    <>
      <div className="utility-bar" role="region" aria-label="Exhibition announcement and direct contact">
        <div className="container utility-bar__inner">
          <div className="utility-bar__exhibition">
            <span className="pulse-dot" aria-hidden="true"></span>
            <span>
              <strong>2026 Collection Live:</strong> Original Canvases Available ($400 &ndash; $1,500)
            </span>
            <Link href="/shop" className="utility-bar__link">
              Shop Collection &rarr;
            </Link>
          </div>
          <div className="utility-bar__contact">
            <a href="mailto:apriltsosie@hotmail.com" className="utility-bar__email">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              apriltsosie@hotmail.com
            </a>
            <span className="utility-bar__sep" aria-hidden="true">
              |
            </span>
            <a href="tel:+15055144702" className="utility-bar__phone">
              (505) 514-4702
            </a>
            <span className="utility-bar__sep" aria-hidden="true">
              |
            </span>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-bar__social"
              aria-label="Instagram @tsosie977"
            >
              IG {SOCIAL_LINKS.instagramHandle}
            </a>
            <span className="utility-bar__sep" aria-hidden="true">
              |
            </span>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-bar__social"
              aria-label="Facebook Page"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} id="top">
        <div className="container site-header__inner">
          <Link href="/" className="brand-logo" aria-label="April Kristine Nona Tsosie Home">
            <span className="brand-logo__mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="34" height="34" fill="none">
                <polygon points="20,2 38,20 20,38 2,20" stroke="currentColor" strokeWidth="1.6" />
                <polygon points="20,9 31,20 20,31 9,20" stroke="#9B2330" strokeWidth="1.4" />
                <polygon points="20,15 25,20 20,25 15,20" fill="currentColor" />
                <path d="M20 2V9M20 31V38M2 20H9M31 20H38" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
              </svg>
            </span>
            <span className="brand-logo__text">
              <span className="brand-logo__name">APRIL KRISTINE</span>
              <span className="brand-logo__sub">NONA TSOSIE &middot; FINE ART</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary Navigation">
            <ul className="main-nav__list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`main-nav__link ${isNavActive(item) ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn email-trigger-btn"
              id="headerEmailBtn"
              aria-label="Add to Email List"
              title="Add to Email List"
              onClick={openEmailDrawer}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="icon-btn__label">Email List</span>
            </button>

            <button
              type="button"
              className="cart-btn"
              id="openCartBtn"
              aria-label="Open Collector Bag"
              aria-controls="cartDrawer"
              aria-expanded={cartDrawerOpen}
              onClick={openCartDrawer}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="cart-btn__label">Bag</span>
              <span className="cart-btn__count" id="cartCount">
                {cart.length}
              </span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              id="menuToggle"
              aria-label="Toggle navigation menu"
              aria-controls="mobileDrawer"
              aria-expanded={mobileMenuOpen}
              onClick={openMobileMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
