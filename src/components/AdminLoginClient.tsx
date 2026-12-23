'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import BrandLogo from '@/components/BrandLogo';

const DEFAULT_STUDIO_EMAIL = 'apriltsosie@hotmail.com';

export default function AdminLoginClient() {
  const router = useRouter();
  const [useEmailMode, setUseEmailMode] = useState(false);
  const [email, setEmail] = useState(DEFAULT_STUDIO_EMAIL);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const loginEmail = useEmailMode ? email.trim() : DEFAULT_STUDIO_EMAIL;
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password
      });

      if (signInErr) {
        setError(signInErr.message);
        setLoading(false);
        return;
      }

      if (data.user?.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut();
        setError('This account does not have studio admin access.');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Sign-in failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <section className="section section--obsidian watermark-obsidian" style={{ minHeight: '78vh' }}>
      <div className="navajo-band navajo-band--top" aria-hidden="true"></div>
      <div className="container" style={{ maxWidth: '500px' }}>
        <div
          style={{
            background: 'var(--obsidian-elevated)',
            border: '1px solid rgba(46, 181, 178, 0.35)',
            padding: '2.4rem'
          }}
        >
          <div style={{ marginBottom: '1.4rem' }}>
            <BrandLogo variant="card" />
          </div>
          <span className="eyebrow eyebrow--turquoise">Studio Management</span>
          <h1
            style={{
              margin: '0 0 0.5rem',
              fontFamily: 'var(--font-wordmark)',
              fontSize: '1.75rem',
              color: 'var(--turquoise-bright)'
            }}
          >
            Admin Sign In
          </h1>
          <p style={{ margin: '0 0 1.65rem', color: 'var(--text-light-muted)', fontSize: '0.92rem' }}>
            Enter the temporary studio password to manage paintings, upload new works, and review collector orders.
          </p>

          <form className="studio-form studio-form--dark" onSubmit={handleLogin}>
            {useEmailMode && (
              <div className="form-group">
                <label htmlFor="adminEmail">Studio Email</label>
                <input
                  type="email"
                  id="adminEmail"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="adminPassword">
                {useEmailMode ? 'Password' : 'Temporary Studio Password'}
              </label>
              <input
                type="password"
                id="adminPassword"
                required
                placeholder="Enter studio password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn btn--turquoise btn--full" disabled={loading}>
              {loading ? 'Signing In...' : 'Open Studio Dashboard'}
            </button>

            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <button
                type="button"
                className="footer-link-btn"
                style={{ fontSize: '0.8rem', color: 'var(--text-light-muted)', textDecoration: 'underline' }}
                onClick={() => setUseEmailMode((prev) => !prev)}
              >
                {useEmailMode ? 'Use Temporary Password Only' : 'Switch to Email + Password Sign-In'}
              </button>
            </div>

            {error && (
              <div className="form-feedback form-feedback--dark" style={{ marginTop: '1rem', borderLeftColor: 'var(--maroon-rich)' }}>
                {error}
              </div>
            )}
          </form>

          <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.84rem' }}>
            <Link href="/" style={{ color: 'var(--turquoise-bright)', textDecoration: 'underline' }}>
              &larr; Return to Gallery Storefront
            </Link>
          </div>
        </div>
      </div>
      <div className="navajo-band" aria-hidden="true"></div>
    </section>
  );
}
