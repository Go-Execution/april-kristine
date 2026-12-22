'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { type ExhibitionItem, type JournalPost } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';

export function EmailListButton({ className, children }: { className: string; children: React.ReactNode }) {
  const { openEmailDrawer } = useStore();
  return (
    <button type="button" className={className} onClick={openEmailDrawer}>
      {children}
    </button>
  );
}

export function HomeExhibitionsAndJournal({
  exhibitions,
  journalPosts
}: {
  exhibitions: ExhibitionItem[];
  journalPosts: JournalPost[];
}) {
  const { openEmailDrawer } = useStore();
  const [activePost, setActivePost] = useState<JournalPost | null>(null);

  return (
    <>
      <div className="exhibition-board reveal" aria-label="Exhibition Schedule">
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
                  {ex.ctaLabel}
                </Link>
              )}
              {ex.ctaAction === 'email' && (
                <button type="button" className="btn btn--outline-dark btn--sm" onClick={openEmailDrawer}>
                  {ex.ctaLabel}
                </button>
              )}
              {ex.ctaAction === 'contact' && (
                <Link href="/contact" className="btn btn--ghost-dark btn--sm">
                  {ex.ctaLabel}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="journal-block">
        <div className="journal-block__head reveal">
          <h3 className="subsection-title">From the Studio Journal</h3>
          <span className="subsection-note">2026 Artist Statement &amp; Studio Reflections</span>
        </div>
        <div className="journal-grid">
          {journalPosts.map((post) => (
            <article key={post.id} className="journal-card reveal">
              <div className="journal-card__meta">
                <span>{post.tag}</span>
                <span>{post.date}</span>
              </div>
              <h4 className="journal-card__title">{post.title}</h4>
              <p className="journal-card__excerpt">{post.excerpt}</p>
              <button type="button" className="journal-card__read" onClick={() => setActivePost(post)}>
                Read Journal Entry &rarr;
              </button>
            </article>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          className="modal"
          id="journalModal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journalModalTitle"
        >
          <div className="modal__backdrop" onClick={() => setActivePost(null)}></div>
          <div className="modal__dialog modal__dialog--article">
            <button
              type="button"
              className="drawer-close modal__close"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
            >
              &times;
            </button>
            <div className="article-modal__body">
              <span className="eyebrow">
                {activePost.tag} &middot; {activePost.date} &middot; {activePost.readTime}
              </span>
              <h2 id="journalModalTitle">{activePost.title}</h2>
              {activePost.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--ink-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.85rem',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  April Kristine Nona Tsosie
                </span>
                <button
                  type="button"
                  className="btn btn--maroon btn--sm"
                  onClick={() => {
                    setActivePost(null);
                    openEmailDrawer();
                  }}
                >
                  Join Email List for Updates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
