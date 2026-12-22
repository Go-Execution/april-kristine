'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';

export function ContactStudioForm({ initialType = 'Original Artwork Purchase' }: { initialType?: string }) {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState(initialType);
  const [message, setMessage] = useState('');
  const [subscribe, setSubscribe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: boolean; mailHref?: string; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setFeedback({ error: true, text: 'Please fill in your name, a valid email address, and your message.' });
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
          phone: phone.trim(),
          inquiryType: type,
          message: message.trim(),
          subscribe
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ error: true, text: data.error || 'Could not send inquiry.' });
        return;
      }

      const mailHref = `mailto:apriltsosie@hotmail.com?subject=${encodeURIComponent(
        `${type} from ${name.trim()}`
      )}&body=${encodeURIComponent(`${message.trim()}\n\nReply to: ${email.trim()}${phone ? ` | ${phone}` : ''}`)}`;

      setFeedback({
        error: false,
        mailHref,
        text: `Thank you, ${name.trim()}. Your ${type} has been saved for April${
          subscribe ? ' and you were added to the Collector Email List' : ''
        }.`
      });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      showToast('Studio inquiry saved — thank you!');
    } catch {
      setFeedback({ error: true, text: 'Network error sending inquiry. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="studio-form" onSubmit={handleSubmit} noValidate>
      <h3 className="studio-form__title">Send a Studio Message</h3>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="inquiryName">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="inquiryName"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="inquiryEmail">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="inquiryEmail"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="inquiryPhone">Phone (Optional)</label>
          <input
            type="tel"
            id="inquiryPhone"
            placeholder="(505) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="inquiryType">Inquiry Type</label>
          <select id="inquiryType" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Original Artwork Purchase">Original Artwork Purchase</option>
            <option value="Painting Commission Request">Painting Commission Request</option>
            <option value="Ceramic Sculpture Inquiry">Ceramic Sculpture Inquiry</option>
            <option value="Exhibition / Curatorial Inquiry">Exhibition / Curatorial Inquiry</option>
            <option value="General Studio Question">General Studio Question</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="inquiryMessage">
          Message &amp; Details <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="inquiryMessage"
          rows={5}
          required
          placeholder="Tell April about the painting you're drawn to, desired canvas dimensions, colors, or exhibition details..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <label className="checkbox-field">
        <input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} />
        <span>Also add me to April’s Email List for exhibition openings &amp; new original works.</span>
      </label>

      <div className="studio-form__footer">
        <button type="submit" className="btn btn--turquoise btn--full" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send Inquiry to April'}
        </button>
        <p className="form-helper">
          Or open your mail app directly:{' '}
          <a href="mailto:apriltsosie@hotmail.com?subject=Studio%20Inquiry%20%E2%80%94%20April%20Kristine%20Nona%20Tsosie">
            apriltsosie@hotmail.com
          </a>
        </p>
      </div>

      {feedback && (
        <div className={`form-feedback ${feedback.error ? 'form-feedback--error' : ''}`} role="status" aria-live="polite">
          {feedback.text}{' '}
          {feedback.mailHref && (
            <a href={feedback.mailHref} style={{ color: 'var(--maroon)', textDecoration: 'underline', fontWeight: 700 }}>
              Open copy in Email App &rarr;
            </a>
          )}
        </div>
      )}
    </form>
  );
}
