import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import ThankYouClient from '@/components/ThankYouClient';

export const metadata: Metadata = {
  title: 'Thank You for Your Acquisition',
  description:
    'Order confirmation and provenance receipt for your original painting acquisition from April Kristine Nona Tsosie.'
};

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="section section--linen container">Loading confirmation receipt...</div>}>
      <ThankYouClient />
    </Suspense>
  );
}
