'use client';

import React, { useRef, useState } from 'react';
import { useStore } from '@/context/StoreContext';

export default function CommissionsClient() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [medium, setMedium] = useState('Original Acrylic Painting');
  const [tier, setTier] = useState('Gallery Mid-Scale (24 × 30 in — starting at $850)');
  const [notes, setNotes] = useState('');
  const [feedback, setFeedback] = useState<{ error?: boolean; mailHref?: string; text: string } | null>(null);

  const notesRef = useRef<HTMLTextAreaElement | null>(null);

  const selectTier = (selected: string) => {
    setTier(selected);
    document.getElementById('commissionRequest')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => notesRef.current?.focus(), 420);
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !notes.trim()) {
      setFeedback({ error: true, text: 'Please complete your name, valid email address, and project notes.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          inquiryType: 'Painting Commission Request',
          mediumPreference: medium,
          canvasTier: tier,
          message: notes.trim(),
          subscribe: false
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ error: true, text: data.error || 'Could not submit commission request.' });
        return;
      }

      const mailSub = encodeURIComponent(`Commission Inquiry (${tier}) — ${name.trim()}`);
      const mailBody = encodeURIComponent(
        `Hello April,\n\nMedium: ${medium}\nSize/Tier: ${tier}\n\nNotes:\n${notes.trim()}\n\nReply to: ${email.trim()}`
      );
      setFeedback({
        error: false,
        mailHref: `mailto:apriltsosie@hotmail.com?subject=${mailSub}&body=${mailBody}`,
        text: `Thank you, ${name.trim()}! Your commission inquiry has been saved to April’s studio.`
      });
      setName('');
      setEmail('');
      setNotes('');
      showToast('Commission request saved!');
    } catch {
      setFeedback({ error: true, text: 'Network error submitting commission request.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="section section--obsidian watermark-obsidian" style={{ paddingTop: '4rem' }}>
        <div className="container">
          <div className="commissions-layout">
            <div className="commissions-intro reveal">
              <span className="eyebrow eyebrow--turquoise">Canvas Scale &amp; Investment</span>
              <h2 className="section-title section-title--light">Commission Formats</h2>
              <p className="commissions-lead">
                Every commissioned painting remains strictly 1 of 1 — never duplicated or reproduced. Select a format
                below to pre-fill your studio request.
              </p>

              <div className="commission-tiers">
                <article className="tier-card">
                  <div className="tier-card__top">
                    <span className="tier-card__label">Intimate Study</span>
                    <span className="tier-card__size">18 &times; 24 in</span>
                  </div>
                  <p className="tier-card__price">Starting at $450</p>
                  <p className="tier-card__desc">
                    Ideal for private studies, reading rooms, and intimate collector walls. 3–5 weeks.
                  </p>
                  <button
                    type="button"
                    className="tier-card__btn"
                    onClick={() => selectTier('Intimate Study (18 × 24 in — starting at $450)')}
                  >
                    Select This Size &rarr;
                  </button>
                </article>

                <article className="tier-card tier-card--featured">
                  <div className="tier-card__badge">Collector Favorite</div>
                  <div className="tier-card__top">
                    <span className="tier-card__label">Gallery Mid-Scale</span>
                    <span className="tier-card__size">24 &times; 30 in</span>
                  </div>
                  <p className="tier-card__price">Starting at $850</p>
                  <p className="tier-card__desc">
                    Balanced proportion for living spaces with custom Navajo woven geometry or landscape study. 4–6
                    weeks.
                  </p>
                  <button
                    type="button"
                    className="tier-card__btn"
                    onClick={() => selectTier('Gallery Mid-Scale (24 × 30 in — starting at $850)')}
                  >
                    Select This Size &rarr;
                  </button>
                </article>

                <article className="tier-card">
                  <div className="tier-card__top">
                    <span className="tier-card__label">Statement Centerpiece</span>
                    <span className="tier-card__size">30 &times; 40 in / 2&apos; &times; 4&apos;+</span>
                  </div>
                  <p className="tier-card__price">Starting at $1,500</p>
                  <p className="tier-card__desc">
                    Large-scale canvas or custom sculptural ceramic commission designed for primary architectural walls.
                    6–8 weeks.
                  </p>
                  <button
                    type="button"
                    className="tier-card__btn"
                    onClick={() => selectTier('Statement Centerpiece (30 × 40 in+ — starting at $1,500)')}
                  >
                    Select This Size &rarr;
                  </button>
                </article>
              </div>
            </div>

            <div className="commissions-process reveal">
              <div className="process-panel">
                <h3 className="process-panel__title">3-Step Commission Journey</h3>
                <ol className="process-list">
                  <li className="process-step">
                    <span className="process-step__num">01</span>
                    <div>
                      <h4>Vision &amp; Palette Alignment</h4>
                      <p>
                        Share your room size, lighting, and favorite pieces from the shop. Secured with a 50% studio
                        retainer.
                      </p>
                    </div>
                  </li>
                  <li className="process-step">
                    <span className="process-step__num">02</span>
                    <div>
                      <h4>Studio Painting &amp; Progress Preview</h4>
                      <p>
                        April paints your singular composition in acrylic on 1.5&quot; gallery canvas and shares
                        work-in-progress studio photos.
                      </p>
                    </div>
                  </li>
                  <li className="process-step">
                    <span className="process-step__num">03</span>
                    <div>
                      <h4>Signing &amp; Insured Delivery</h4>
                      <p>
                        Once approved and settled, your artwork ships insured with a hand-signed Certificate of
                        Authenticity.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
        <div className="navajo-band" aria-hidden="true"></div>
      </section>

      <section className="section section--linen watermark-linen" id="commissionRequest">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="eyebrow">Request a Commission</span>
            <h2 className="section-title">Start Your Custom Work Inquiry</h2>
          </div>

          <form className="studio-form" id="commissionForm" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="commName">Full Name *</label>
                <input
                  type="text"
                  id="commName"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="commEmail">Email Address *</label>
                <input
                  type="email"
                  id="commEmail"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="commMedium">Medium Preference</label>
                <select id="commMedium" value={medium} onChange={(e) => setMedium(e.target.value)}>
                  <option value="Original Acrylic Painting">Original Acrylic Painting on Canvas</option>
                  <option value="Ceramic Sculpture">Hand-Built Ceramic Sculpture</option>
                  <option value="Painting + Sculpture Pairing">Painting &amp; Ceramic Pairing</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="commTier">Canvas Size / Tier</label>
                <input type="text" id="commTier" value={tier} onChange={(e) => setTier(e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="commNotes">Colors, Inspiration &amp; Timeline *</label>
              <textarea
                ref={notesRef}
                id="commNotes"
                rows={5}
                required
                placeholder="Describe your wall space, preferred palette (turquoise, maroon, obsidian, canyon reds), or reference pieces from the Shop..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn--turquoise btn--full" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Commission Request'}
            </button>

            {feedback && (
              <div className={`form-feedback ${feedback.error ? 'form-feedback--error' : ''}`} role="status" aria-live="polite">
                {feedback.text}{' '}
                {feedback.mailHref && (
                  <a href={feedback.mailHref} style={{ color: 'var(--maroon)', textDecoration: 'underline', fontWeight: 700 }}>
                    Send directly in your email app &rarr;
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
