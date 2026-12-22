import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ContactStudioForm } from '@/components/Forms';
import ContactChannelsCards from '@/components/ContactChannelsCards';
import { EmailListButton } from '@/components/HomeClientSections';

export const metadata: Metadata = {
  title: 'Contact the Studio',
  description:
    'Contact April Kristine Nona Tsosie for original painting acquisitions, custom commissions, ceramic sculptures, or exhibition inquiries.'
};

export default function ContactPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Contact</span>
          </nav>
          <span className="eyebrow eyebrow--turquoise">New York &amp; New Mexico Studio</span>
          <h1 className="page-banner__title">Contact April Kristine Nona Tsosie</h1>
          <p className="page-banner__lead">
            Reach out directly regarding original painting acquisitions, custom commissions, ceramic sculptures, or
            upcoming gallery exhibitions.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <section className="section section--linen watermark-linen">
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <span className="eyebrow">Direct Channels</span>
            <h2 className="section-title">Connect Directly</h2>
            <p className="contact-info__lead">April answers every collector, gallery, and commission message personally.</p>

            <ContactChannelsCards />

            <div className="collector-inline-box">
              <h3>Add to Email List</h3>
              <p>
                Join the Collector’s Circle for private previews of new paintings, ceramic firings, and exhibition
                openings.
              </p>
              <EmailListButton className="btn btn--maroon btn--sm">
                Add My Name to the Email List &rarr;
              </EmailListButton>
            </div>
          </div>

          <div className="contact-form-wrap reveal">
            <ContactStudioForm initialType="Original Artwork Purchase" />
          </div>
        </div>
      </section>
    </>
  );
}
