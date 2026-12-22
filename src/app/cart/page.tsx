import type { Metadata } from 'next';
import React from 'react';
import CartClient from '@/components/CartClient';

export const metadata: Metadata = {
  title: 'Collector Cart',
  description:
    'Review your reserved one-of-a-kind original paintings by April Kristine Nona Tsosie before proceeding to checkout.'
};

export default function CartPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <a href="/shop">Shop</a> <span>/</span> <span>Collector Cart</span>
          </nav>
          <h1 className="page-banner__title">Your Collector Cart</h1>
          <p className="page-banner__lead">
            Each work is strictly 1 of 1 and reserved at quantity 1. Review your selected originals and continue to secure checkout.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <CartClient />
    </>
  );
}
