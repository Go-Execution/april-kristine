import React from 'react';
import { SOCIAL_LINKS } from '@/data/catalog';

export default function ContactChannelsCards() {
  return (
    <div className="contact-cards contact-cards--grid">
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

      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-card"
      >
        <span className="contact-card__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
        </span>
        <div>
          <span className="contact-card__label">Facebook Page</span>
          <strong className="contact-card__value">{SOCIAL_LINKS.facebookLabel}</strong>
        </div>
      </a>

      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-card"
      >
        <span className="contact-card__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </span>
        <div>
          <span className="contact-card__label">Instagram</span>
          <strong className="contact-card__value">{SOCIAL_LINKS.instagramHandle}</strong>
        </div>
      </a>
    </div>
  );
}
