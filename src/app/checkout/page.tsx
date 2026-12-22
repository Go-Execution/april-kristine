import type { Metadata } from 'next';
import React from 'react';
import CheckoutClient from '@/components/CheckoutClient';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your acquisition of original one-of-a-kind paintings by April Kristine Nona Tsosie.'
};

export default function CheckoutPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <a href="/cart">Cart</a> <span>/</span> <span>Checkout</span>
          </nav>
          <h1 className="page-banner__title">Collector Checkout</h1>
          <p className="page-banner__lead">
            Complete your reservation below to receive insured fine-art delivery and your hand-signed Certificate of Authenticity.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <CheckoutClient />
    </>
  );
}
