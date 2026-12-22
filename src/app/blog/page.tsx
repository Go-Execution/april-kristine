import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { fetchContentFromSupabase } from '@/lib/catalog-server';
import { EmailListButton } from '@/components/HomeClientSections';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog & Exhibitions',
  description:
    'Current exhibitions, upcoming showcases, and Studio Journal essays by Diné (Navajo) artist April Kristine Nona Tsosie.'
};

export default async function BlogPage() {
  const { exhibitions, journalPosts } = await fetchContentFromSupabase();
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Blog &amp; Exhibitions</span>
          </nav>
          <span className="eyebrow eyebrow--turquoise">Dispatches &amp; Gallery Calendar</span>
          <h1 className="page-banner__title">Exhibitions &amp; Studio Journal</h1>
          <p className="page-banner__lead">
            Updates on current gallery exhibitions, seasonal New York and New Mexico openings, and essays on Navajo
            heritage and contemporary painting.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <section className="section section--linen watermark-linen">
        <div className="container">
          <div className="section-header section-header--split reveal">
            <div>
              <span className="eyebrow">Exhibition Schedule</span>
              <h2 className="section-title">Current &amp; Upcoming Shows</h2>
            </div>
            <div className="section-header__aside">
              <p>Receive opening reception invitations and preview catalogs first.</p>
              <EmailListButton className="text-action">Add to Collector Email List &rarr;</EmailListButton>
            </div>
          </div>

          <div className="exhibition-board reveal">
            {exhibitions.map((ex) => (
              <article
                key={ex.id}
                className={`exhibition-row ${ex.statusType === 'live' ? 'exhibition-row--current' : ''}`}
              >
                <div className="exhibition-row__status">
                  <span
                    className={`status-pill ${
                      ex.statusType === 'live'
                        ? 'status-pill--live'
                        : ex.statusType === 'upcoming'
                        ? 'status-pill--upcoming'
                        : 'status-pill--archive'
                    }`}
                  >
                    {ex.statusBadge}
                  </span>
                  <span className="exhibition-row__dates">{ex.dates}</span>
                </div>
                <div className="exhibition-row__info">
                  <h3>{ex.title}</h3>
                  <p>{ex.location}</p>
                  <span className="exhibition-row__note">{ex.note}</span>
                </div>
                <div className="exhibition-row__cta">
                  {ex.ctaAction === 'shop' && (
                    <Link href="/shop" className="btn btn--outline-dark btn--sm">
                      View Works
                    </Link>
                  )}
                  {ex.ctaAction === 'email' && (
                    <EmailListButton className="btn btn--outline-dark btn--sm">Get Invite</EmailListButton>
                  )}
                  {ex.ctaAction === 'contact' && (
                    <Link href="/contact" className="btn btn--ghost-dark btn--sm">
                      Curatorial CV &rarr;
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="journal-block" style={{ marginTop: '4rem' }}>
            <div className="journal-block__head reveal">
              <h2 className="subsection-title">Studio Journal Articles</h2>
              <span className="subsection-note">Full essays from April Kristine Nona Tsosie</span>
            </div>
            <div style={{ display: 'grid', gap: '2rem' }}>
              {journalPosts.map((post) => (
                <article
                  key={post.id}
                  className="studio-form reveal"
                  style={{ borderLeft: '4px solid var(--maroon)' }}
                >
                  <div className="journal-card__meta" style={{ marginBottom: '0.5rem' }}>
                    <span>{post.tag}</span>
                    <span>
                      {post.date} &middot; {post.readTime}
                    </span>
                  </div>
                  <h3
                    className="section-title"
                    style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', marginBottom: '1rem' }}
                  >
                    {post.title}
                  </h3>
                  {post.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ color: 'var(--ink-muted)', margin: '0 0 1rem' }}>
                      {p}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
