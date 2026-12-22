import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import CommissionsClient from '@/components/CommissionsClient';

export const metadata: Metadata = {
  title: 'Painting & Ceramic Commissions',
  description:
    'Commission a one-of-a-kind, non-duplicated painting or custom ceramic sculpture directly from Diné artist April Kristine Nona Tsosie.'
};

export default function CommissionsPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Commissions &amp; Services</span>
          </nav>
          <span className="eyebrow eyebrow--turquoise">One-of-a-Kind Bespoke Studio Works</span>
          <h1 className="page-banner__title">Painting Commissions &amp; Sculptures</h1>
          <p className="page-banner__lead">
            Collaborate directly with April Kristine Nona Tsosie on a custom acrylic canvas or hand-built ceramic sculpture
            tailored to your space and story.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <CommissionsClient />
    </>
  );
}
