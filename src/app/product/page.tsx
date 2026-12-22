import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import ProductClient from '@/components/ProductClient';

export const metadata: Metadata = {
  title: 'Original Artwork Details',
  description:
    'View provenance, exact canvas dimensions, and acquire a one-of-a-kind original painting by April Kristine Nona Tsosie.'
};

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="section section--linen container">Loading artwork details...</div>}>
      <ProductClient />
    </Suspense>
  );
}
