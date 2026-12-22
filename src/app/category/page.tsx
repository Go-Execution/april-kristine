import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import CategoryClient from '@/components/CategoryClient';

export const metadata: Metadata = {
  title: 'Artwork Categories',
  description:
    'Explore April Kristine Nona Tsosie original paintings by series: Manhattan Series, Canyon & Water Series, and Navajo Tapestry & Spirit.'
};

export default function CategoryPage() {
  return (
    <Suspense fallback={<div className="section section--linen container">Loading series...</div>}>
      <CategoryClient />
    </Suspense>
  );
}
