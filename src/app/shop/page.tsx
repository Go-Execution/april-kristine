import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import ShopClient from '@/components/ShopClient';

export const metadata: Metadata = {
  title: 'Shop Original Paintings',
  description:
    'Shop all 17 original one-of-a-kind acrylic paintings by Diné (Navajo) artist April Kristine Nona Tsosie.'
};

export default function ShopPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Shop All Originals</span>
          </nav>
          <h1 className="page-banner__title">Original Works Shop</h1>
          <p className="page-banner__lead">
            All original acrylic paintings by April Kristine Nona Tsosie — priced per her 2025–2026 Studio Art List.
            Each work is strictly 1 of 1, never duplicated as prints.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.4rem' }} aria-hidden="true"></div>
      </section>

      <Suspense fallback={<div className="section section--linen container">Loading original artworks...</div>}>
        <ShopClient />
      </Suspense>
    </>
  );
}
