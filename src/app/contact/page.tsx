import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ContactStudioForm } from '@/components/Forms';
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

            <div className="contact-cards">
              <a href="mailto:apriltsosie@hotmail.com" className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <span className="contact-card__label">Direct Email Link</span>
                  <strong className="contact-card__value">apriltsosie@hotmail.com</strong>
                </div>
              </a>

              <a href="tel:+15055144702" className="contact-card">
                <span className="contact-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <span className="contact-card__label">Studio Phone</span>
                  <strong className="contact-card__value">(505) 514-4702</strong>
                </div>
              </a>
            </div>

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
