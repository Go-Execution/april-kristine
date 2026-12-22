import type { Metadata } from 'next';
import Link from 'next/link';
import { ARTIST_RESUME, CATEGORIES } from '@/data/catalog';

export const metadata: Metadata = {
  title: 'Voice from the Artist | April Kristine Nona Tsosie',
  description:
    'Read the 2026 Artist Statement, series synopsis (Manhatta Series, Canyon Series, Diné / Navajo Tapestry), and press highlights of Diné (Navajo) artist April Kristine Nona Tsosie.'
};

// Uses ARTIST_RESUME.honors directly so resume dates stay single-sourced.

export default function VoiceFromTheArtistPage() {
  return (
    <>
      <section className="page-banner watermark-obsidian">
        <div className="container page-banner__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Voice from the Artist</span>
          </nav>
          <span className="eyebrow eyebrow--turquoise">2026 Artist Statement &amp; Series Synopsis</span>
          <h1 className="page-banner__title">Voice from the Artist</h1>
          <p className="page-banner__lead">
            Reflections on Din&eacute; heritage, Lenape river walks, water&rsquo;s creative power, and weaving known
            and unknown realities onto canvas.
          </p>
        </div>
        <div className="navajo-band" style={{ marginTop: '2.2rem' }} aria-hidden="true"></div>
      </section>

      <section className="section section--linen watermark-linen">
        <div className="container about-grid">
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
            <blockquote
              className="about-quote"
              style={{ background: 'var(--obsidian)', color: 'var(--text-light)' }}
            >
              “The tapestries we weave with our lives are the culmination of piecing ourselves together.”
              <cite>&mdash; April Kristine Nona Tsosie, Artist Statement 2026</cite>
            </blockquote>
          </div>

          <div className="about-copy reveal" style={{ color: 'var(--ink)' }}>
            <span className="eyebrow">2026 Artist Statement</span>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              Weaving Known &amp; Unknown Realities
            </h2>
            <p style={{ color: 'var(--ink-muted)' }}>
              My most recent series of work has evolved from my time spent here in New York as a{' '}
              <strong>Din&eacute; (Navajo) artist</strong>. Originally, I am from New Mexico. I have been painting for
              over 20 years, and have drawn heavily on my Native American culture and background as the foundation of
              my artwork. Since moving to New York, I have been deeply influenced by my surroundings.
            </p>
            <p style={{ color: 'var(--ink-muted)' }}>
              I have come to love daily walks along the rivers, and think about the Lenape footprints that I walk in. I
              walk on the same earth they have walked upon, and I see the terrain we share. I have related to the
              Lenape as fellow Native Americans and recognize their origin and ancestry. This personal connection gives
              me a sense of peace and familiarity, even though we stretch across the continent in place and time. It is
              this familiarity that comes to the surface as I paint in my tiny studio: I paint myself here, and I
              bring my culture and my heritage and my personal history to my canvas.
            </p>
            <p style={{ color: 'var(--ink-muted)' }}>
              Themes across my body of work focus on <strong>transcendence</strong>: the evolution of the spirit and the
              soul. Ethereal shapes and directional movement of the paint illustrate the fluidity of how we can
              &lsquo;see&rsquo; evolution, connection and transcendence. Movement across and within different dimensions
              depict growth, change and movement. To connect these different dimensions, I incorporate traditional
              Navajo rug designs into my paintings to literally and figuratively weave together different realms of
              realities. I extend this metaphor to pictorially describe my reality of weaving together what I know of
              being a Native American woman artist, living in New York, painting known and unknown realities.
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
              <Link href="/about" className="btn btn--outline-dark">
                View Full 2026 Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--obsidian watermark-obsidian">
        <div className="navajo-band navajo-band--top" aria-hidden="true"></div>
        <div className="container">
          <div className="section-header section-header--split reveal">
            <div>
              <span className="eyebrow eyebrow--turquoise">Series Synopsis</span>
              <h2 className="section-title section-title--light">Three Interwoven Bodies of Work</h2>
            </div>
            <div className="section-header__aside">
              <p>
                From the ancestral landscape of Manhatta and canyon waterways to spiritual movement rising above
                traditional Din&eacute; borders.
              </p>
            </div>
          </div>

          <div className="voice-series-grid reveal">
            {CATEGORIES.map((series, index) => (
              <article key={series.slug} className="voice-series-card">
                <div>
                  <span className="eyebrow">
                    Series 0{index + 1} &middot; {series.tagline}
                  </span>
                  <h3>{series.name}</h3>
                  <p>{series.description}</p>
                </div>
                <div>
                  <Link href={`/category?cat=${series.slug}`} className="btn btn--turquoise btn--sm">
                    View {series.name} &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="resume-grid reveal" style={{ marginTop: '3.25rem' }}>
            <div className="resume-block">
              <h3 className="resume-block__title">Press &amp; Honors</h3>
              <ul className="resume-list">
                {ARTIST_RESUME.honors.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-block">
              <h3 className="resume-block__title">Recent &amp; 2026 Exhibitions</h3>
              <ul className="resume-list">
                {ARTIST_RESUME.exhibitions.slice(0, 4).map((ex) => (
                  <li key={ex.title}>
                    <strong>{ex.title}</strong>
                    <span>{ex.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-actions" style={{ marginTop: '2.2rem' }}>
            <Link href="/commissions" className="btn btn--maroon">
              Inquire About a Commission
            </Link>
            <Link href="/contact" className="btn btn--outline-light">
              Contact Studio
            </Link>
          </div>
        </div>
        <div className="navajo-band" aria-hidden="true"></div>
      </section>
    </>
  );
}
