import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ARTIST_RESUME, SOCIAL_LINKS } from '@/data/catalog';

export const metadata: Metadata = {
  title: 'About the Artist | 2026 Resume & Studio',
  description:
    'Read the 2026 Artist Statement, full art resume (2000–2026), and live painting highlights at the Denver Art Museum by Diné (Navajo) painter and ceramic sculptor April Kristine Nona Tsosie.'
};

const DAM_PHOTOS = [
  {
    src: '/assets/about/april-dam-wide.jpg',
    alt: 'April Kristine Nona Tsosie painting live beside sculptural installations at the Denver Art Museum',
    caption: 'Live painting in the gallery at the Denver Art Museum (The DAM), Denver, CO.'
  },
  {
    src: '/assets/about/april-dam-easel.jpg',
    alt: 'April Tsosie working at the easel during a public residency session at the Denver Art Museum',
    caption: 'Developing layered brushwork and Diné woven motifs during public museum hours.'
  },
  {
    src: '/assets/about/april-dam-painting.jpg',
    alt: 'April Tsosie painting detail on canvas during Denver Art Museum live studio demonstration',
    caption: 'Studio dialogue and live canvas work — Denver Art Museum, Native Arts program.'
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>About the Artist</span>
          </nav>
          <span className="eyebrow eyebrow--turquoise">Diné (Navajo) Painter &amp; Ceramic Sculptor</span>
          <h1 className="page-banner__title">About April Kristine Nona Tsosie</h1>
          <p className="page-banner__lead">
            Over 20 years of painting rooted in New Mexico heritage, New York river walks, and traditional Navajo woven geometry.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <section className="section section--linen watermark-linen">
        <div className="container">
          <div className="about-grid">
          <div className="about-media reveal">
            <div className="about-frame about-frame--portrait">
              <img
                src="/assets/artworks/april-tsosie-portrait.jpg"
                alt="Portrait of Diné (Navajo) artist April Kristine Nona Tsosie"
                width={600}
                height={800}
              />
              <div className="about-frame__caption">
                <span>THE ARTIST</span>
                <strong>April Kristine Nona Tsosie</strong>
              </div>
            </div>
            <blockquote className="about-quote" style={{ background: 'var(--obsidian)', color: 'var(--text-light)' }}>
              “The tapestries we weave with our lives are the culmination of piecing ourselves together.”
              <cite>&mdash; April Kristine Nona Tsosie, Artist Statement 2026</cite>
            </blockquote>
          </div>

          <div className="about-copy reveal" style={{ color: 'var(--ink)' }}>
            <span className="eyebrow">Artist Statement &middot; 2026</span>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              Weaving Known &amp; Unknown Realities
            </h2>
            <p style={{ color: 'var(--ink-muted)' }}>
              My most recent series of work has evolved from my time spent here in New York as a{' '}
              <strong>Diné (Navajo) artist</strong>. Originally, I am from New Mexico. I have been painting for over 20
              years, and have drawn heavily on my Native American culture and background as the foundation of my
              artwork. Since moving to New York, I have been deeply influenced by my surroundings.
            </p>
            <p style={{ color: 'var(--ink-muted)' }}>
              I have come to love daily walks along the rivers, and think about the Lenape footprints that I walk in. I
              walk on the same earth they have walked upon, and I see the terrain we share. I have related to the Lenape
              as fellow Native Americans and recognize their origin and ancestry. This personal connection gives me a
              sense of peace and familiarity, even though we stretch across the continent in place and time. It is this
              familiarity that comes to the surface as I paint in my tiny studio: I paint myself here, and I bring my
              culture and my heritage and my personal history to my canvas.
            </p>
            <p style={{ color: 'var(--ink-muted)' }}>
              Themes across my body of work focus on <strong>transcendence</strong>: the evolution of the spirit and the
              soul. Ethereal shapes and directional movement of the paint illustrate the fluidity of how we can ‘see’
              evolution, connection and transcendence. Movement across and within different dimensions depict growth,
              change and movement. To connect these different dimensions, I incorporate traditional Navajo rug designs into
              my paintings to literally and figuratively weave together different realms of realities. I extend this
              metaphor to pictorially describe my reality of weaving together what I know of being a Native American
              woman artist, living in New York, painting known and unknown realities.
            </p>
            <p style={{ color: 'var(--ink-muted)' }}>
              What I hope to achieve is to duplicate a feeling that I hope everyone has experienced; maintaining their
              own cultural and spiritual identities while weaving that dimension with the space and time they occupy
              now. I hope to have others connect their personal histories with their present places. The tapestries we
              weave with our lives are the culmination of piecing ourselves together.
            </p>

            <div className="about-actions" style={{ marginTop: '2rem' }}>
              <Link href="/shop" className="btn btn--turquoise">
                Explore Original Paintings
              </Link>
              <Link href="/voice-from-the-artist" className="btn btn--maroon">
                Voice from the Artist
              </Link>
              <Link href="/contact" className="btn btn--outline-dark">
                Contact Studio
              </Link>
            </div>
          </div>
          </div>

          <div className="about-live-gallery about-live-gallery--light reveal">
            <div className="about-live-gallery__head">
              <div>
                <span className="eyebrow">Museum Studio &middot; Live Painting</span>
                <h2 className="section-title" style={{ fontSize: '1.85rem', marginTop: '0.25rem' }}>
                  Painting Live at the Denver Art Museum
                </h2>
              </div>
              <Link href="/voice-from-the-artist" className="text-action">
                Read Series Synopsis &rarr;
              </Link>
            </div>

            <div className="about-live-grid">
              {DAM_PHOTOS.map((photo) => (
                <figure
                  key={photo.src}
                  className="about-live-card"
                  style={{ background: 'var(--paper)', borderColor: 'var(--ink-border)' }}
                >
                  <img src={photo.src} alt={photo.alt} width={900} height={675} loading="lazy" />
                  <figcaption style={{ color: 'var(--ink-muted)' }}>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--obsidian watermark-obsidian">
        <div className="navajo-band navajo-band--top" aria-hidden="true"></div>
        <div className="container">
          <div className="section-header section-header--split reveal">
            <div>
              <span className="eyebrow eyebrow--turquoise">Practice &amp; Provenance</span>
              <h2 className="section-title section-title--light">Three Pillars of the Studio</h2>
            </div>
          </div>
          <div
            className="guarantee-strip"
            style={{ marginTop: '1.5rem', border: '1px solid var(--obsidian-border)', borderLeft: '4px solid var(--turquoise)' }}
          >
            <div className="guarantee-item">
              <span className="guarantee-item__icon" aria-hidden="true">
                &#9670;
              </span>
              <div>
                <h3>1 / 1 Non-Duplicated Originals</h3>
                <p>Every painting is created once and never reproduced into prints or mass editions.</p>
              </div>
            </div>
            <div className="guarantee-item">
              <span className="guarantee-item__icon" aria-hidden="true">
                &#9670;
              </span>
              <div>
                <h3>Acrylic &amp; Ceramic Sculpture</h3>
                <p>Alongside expressive canvases, April crafts singular ceramic sculptural forms.</p>
              </div>
            </div>
            <div className="guarantee-item">
              <span className="guarantee-item__icon" aria-hidden="true">
                &#9670;
              </span>
              <div>
                <h3>New Mexico &amp; New York</h3>
                <p>Bridging Southwest canyon lands, Navajo weaving heritage, and New York’s river horizons.</p>
              </div>
            </div>
          </div>

          <div className="section-header section-header--split reveal" style={{ marginTop: '4rem' }}>
            <div>
              <span className="eyebrow eyebrow--turquoise">2026 Art Resume &middot; Curriculum Vitae</span>
              <h2 className="section-title section-title--light">Artist Resume (2000&ndash;2026)</h2>
            </div>
            <div className="section-header__aside">
              <p>
                Education, museum fellowships, selected solo and group exhibitions across New York, Denver, Chicago,
                and Santa Fe.
              </p>
            </div>
          </div>

          <div className="resume-contact-card reveal">
            <div>
              <span className="eyebrow eyebrow--turquoise">Artist &amp; Studio Contact</span>
              <h3 className="resume-contact-card__name">{ARTIST_RESUME.name}</h3>
              <p className="resume-contact-card__address">{ARTIST_RESUME.address}</p>
            </div>
            <div className="resume-contact-card__links">
              <a href={`mailto:${ARTIST_RESUME.email}`} className="resume-contact-pill">
                <span>Email</span>
                <strong>{ARTIST_RESUME.email}</strong>
              </a>
              <a href="tel:15055144702" className="resume-contact-pill">
                <span>Phone</span>
                <strong>(505) 514-4702</strong>
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-contact-pill"
              >
                <span>Facebook</span>
                <strong>{SOCIAL_LINKS.facebookLabel}</strong>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-contact-pill"
              >
                <span>Instagram</span>
                <strong>{SOCIAL_LINKS.instagramHandle}</strong>
              </a>
            </div>
          </div>

          <div className="resume-grid reveal">
            <div className="resume-block">
              <h3 className="resume-block__title">Education</h3>
              <ul className="resume-list">
                {ARTIST_RESUME.education.map((item) => (
                  <li key={item.school}>
                    <strong>{item.school}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-block">
              <h3 className="resume-block__title">Honors, Grants &amp; Press</h3>
              <ul className="resume-list">
                {ARTIST_RESUME.honors.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-block resume-block--full">
              <h3 className="resume-block__title">Professional Experience</h3>
              <ul className="resume-list">
                {ARTIST_RESUME.experience.map((item) => (
                  <li key={item.role}>
                    <strong>{item.role}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-block resume-block--full">
              <h3 className="resume-block__title">Selected Exhibitions (2000&ndash;2026)</h3>
              <ul className="resume-list">
                {ARTIST_RESUME.exhibitions.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="navajo-band" aria-hidden="true"></div>
      </section>
    </>
  );
}
