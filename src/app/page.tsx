import React from 'react';
import Link from 'next/link';
import { fetchCatalogFromSupabase, fetchContentFromSupabase } from '@/lib/catalog-server';
import ArtworkCard from '@/components/ArtworkCard';
import { EmailListButton, HomeExhibitionsAndJournal } from '@/components/HomeClientSections';
import { ContactStudioForm } from '@/components/Forms';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [{ categories, artworks }, { exhibitions, journalPosts }] = await Promise.all([
    fetchCatalogFromSupabase(),
    fetchContentFromSupabase()
  ]);
  const featuredWorks = artworks.filter((w) => w.featured);

  return (
    <>
      {/* SECTION 1: BLACK BANNER HERO WITH NAVAJO RUG WATERMARK */}
      <section className="hero" id="home" aria-labelledby="heroTitle">
        <div className="hero__watermark" aria-hidden="true">
          <svg className="hero__rug-svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <pattern id="navajo-hero-weave" x="0" y="0" width="240" height="240" patternUnits="userSpaceOnUse">
                <path
                  d="M120 12 L138 30 L138 42 L156 42 L156 60 L174 60 L174 78 L192 78 L192 96 L210 96 L228 120
                     L210 144 L192 144 L192 162 L174 162 L174 180 L156 180 L156 198 L138 198 L138 210 L120 228
                     L102 210 L102 198 L84 198 L84 180 L66 180 L66 162 L48 162 L48 144 L30 144 L12 120
                     L30 96 L48 96 L48 78 L66 78 L66 60 L84 60 L84 42 L102 42 L102 30 Z"
                  stroke="#2EB5B2"
                  strokeWidth="1.2"
                  opacity="0.22"
                />
                <path
                  d="M120 48 L156 84 L192 120 L156 156 L120 192 L84 156 L48 120 L84 84 Z"
                  stroke="#A52432"
                  strokeWidth="1.3"
                  opacity="0.28"
                />
                <polygon points="120,88 152,120 120,152 88,120" stroke="#2EB5B2" strokeWidth="1" opacity="0.24" />
                <path d="M120 104 V136 M104 120 H136" stroke="#D8D0C4" strokeWidth="1" opacity="0.16" />
                <path d="M0 0 L36 0 L36 18 L18 18 L18 36 L0 36 Z" stroke="#A52432" strokeWidth="1" opacity="0.22" />
                <path d="M240 0 L204 0 L204 18 L222 18 L222 36 L240 36 Z" stroke="#A52432" strokeWidth="1" opacity="0.22" />
                <path d="M0 240 L36 240 L36 222 L18 222 L18 204 L0 204 Z" stroke="#A52432" strokeWidth="1" opacity="0.22" />
                <path d="M240 240 L204 240 L204 222 L222 222 L222 204 L240 204 Z" stroke="#A52432" strokeWidth="1" opacity="0.22" />
              </pattern>
            </defs>
            <rect width="1200" height="720" fill="url(#navajo-hero-weave)" />
          </svg>
        </div>
        <div className="hero__glow" aria-hidden="true"></div>

        <div className="container hero__grid">
          <div className="hero__content reveal">
            <div className="hero__crest">
              <span className="hero__crest-line" aria-hidden="true"></span>
              <span className="hero__crest-eyebrow">DINÉ (NAVAJO) ARTIST &middot; NEW MEXICO &amp; NEW YORK</span>
            </div>

            <h1 className="hero__title" id="heroTitle">
              <span className="hero__title-turquoise">April Kristine</span>
              <span className="hero__title-main">Nona Tsosie</span>
            </h1>

            <p className="hero__lead">
              One-of-a-kind, <strong>non-duplicated original paintings</strong>, bespoke commissions, and sculptural
              works — weaving traditional Navajo rug geometry together with the living horizons of New Mexico and New York.
            </p>

            <div className="hero__actions">
              <Link href="/shop" className="btn btn--turquoise">
                Shop Original Works <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link href="/commissions" className="btn btn--outline-light">
                Commission a Painting
              </Link>
            </div>

            <dl className="hero__provenance">
              <div className="provenance-stat">
                <dt>Edition Policy</dt>
                <dd>1 / 1 Strictly Original</dd>
              </div>
              <div className="provenance-stat">
                <dt>Practice</dt>
                <dd>20+ Years Fine Art</dd>
              </div>
              <div className="provenance-stat">
                <dt>Collections</dt>
                <dd>17 Original Canvases</dd>
              </div>
            </dl>
          </div>

          <div className="hero__visual reveal">
            <div className="hero-frame">
              <div className="hero-frame__badge">
                <span className="badge-seal">1 / 1 ORIGINAL</span>
                <span>Non-Duplicated Work</span>
              </div>
              <figure className="hero-frame__figure">
                <Link href="/product?id=at-the-water-in-manhattan" aria-label="View At the Water in Manhattan">
                  <img
                    src="/assets/artworks/at-the-water-in-manhattan.jpg"
                    alt="At the Water in Manhattan — original acrylic painting on canvas by April Kristine Nona Tsosie"
                    width={640}
                    height={800}
                    fetchPriority="high"
                  />
                </Link>
                <figcaption className="hero-frame__placard">
                  <div>
                    <span className="placard__title">
                      <em>At the Water in Manhattan</em>
                    </span>
                    <span className="placard__meta">Acrylic on Canvas &middot; 2025 &middot; $600</span>
                  </div>
                  <Link href="/product?id=at-the-water-in-manhattan" className="placard__action">
                    View Work &rarr;
                  </Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="navajo-band" aria-hidden="true"></div>
      </section>

      {/* SECTION 2: SHOP BY CATEGORY */}
      <section className="section section--linen watermark-linen" id="categories" aria-labelledby="categoriesHeading">
        <div className="container">
          <div className="section-header section-header--split reveal">
            <div>
              <span className="eyebrow">Series Synopsis &amp; Collections</span>
              <h2 className="section-title" id="categoriesHeading">
                Browse the Collection by <em>Series</em>
              </h2>
            </div>
            <div className="section-header__aside">
              <p>
                Each series reflects a distinct chapter of April’s creative life — from river walks in Manhattan to the
                red sandstone canyons of New Mexico and traditional Diné rug motifs.
              </p>
              <Link href="/shop" className="text-action">
                View All Works in Shop &rarr;
              </Link>
            </div>
          </div>

          <div className="category-grid reveal">
            {categories.map((cat) => {
              const works = artworks.filter((w) => w.category === cat.slug);
              const thumb = works[0]?.image || '/assets/artworks/at-the-water-in-manhattan.jpg';
              return (
                <Link key={cat.slug} href={`/category?cat=${encodeURIComponent(cat.slug)}`} className="category-card">
                  <div className="category-card__media">
                    <img src={thumb} alt={cat.name} loading="lazy" />
                  </div>
                  <div className="category-card__body">
                    <span className="category-card__count">{works.length} Original Paintings</span>
                    <h3 className="category-card__title">{cat.name}</h3>
                    <p className="category-card__desc">{cat.description}</p>
                    <span className="category-card__cta">Browse Series &rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED ORIGINAL PAINTINGS */}
      <section
        className="section section--linen watermark-linen"
        style={{ paddingTop: 0 }}
        id="collection"
        aria-labelledby="collectionHeading"
      >
        <div className="container">
          <div className="section-header section-header--split reveal">
            <div>
              <span className="eyebrow">Selected Originals &middot; 2025&ndash;2026</span>
              <h2 className="section-title" id="collectionHeading">
                Featured Paintings.
                <br />
                <em>Never Duplicated.</em>
              </h2>
            </div>
            <div className="section-header__aside">
              <p>
                Every canvas is signed and strictly one of one. Click any painting to view full dimensions on its
                product page, or add directly to your Collector Bag.
              </p>
              <div className="payment-trust-strip" aria-label="Accepted payment methods">
                <span>Secure Checkout:</span>
                <span className="pay-pill">Credit / Debit</span>
                <span className="pay-pill">Apple Pay</span>
                <span className="pay-pill">PayPal</span>
                <span className="pay-pill">Gallery Wire</span>
              </div>
            </div>
          </div>

          <div className="gallery-grid">
            {featuredWorks.map((work) => (
              <ArtworkCard key={work.id} work={work} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.8rem' }} className="reveal">
            <Link href="/shop" className="btn btn--maroon">
              Explore Full Shop (All Original Paintings) &rarr;
            </Link>
          </div>

          <div className="guarantee-strip reveal">
            <div className="guarantee-item">
              <span className="guarantee-item__icon" aria-hidden="true">
                &#9670;
              </span>
              <div>
                <h3>Zero Reproductions</h3>
                <p>Each painting is strictly 1 of 1 — never printed, cloned, or duplicated for mass sale.</p>
              </div>
            </div>
            <div className="guarantee-item">
              <span className="guarantee-item__icon" aria-hidden="true">
                &#9670;
              </span>
              <div>
                <h3>Museum-Grade Shipping</h3>
                <p>Custom archival wrapping, full transit insurance, and tracked white-glove delivery nationwide.</p>
              </div>
            </div>
            <div className="guarantee-item">
              <span className="guarantee-item__icon" aria-hidden="true">
                &#9670;
              </span>
              <div>
                <h3>Direct from the Artist</h3>
                <p>Acquire directly from April Kristine Nona Tsosie with a hand-signed Certificate of Authenticity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PAINTING COMMISSIONS */}
      <section className="section section--obsidian watermark-obsidian" id="commissions" aria-labelledby="commissionsHeading">
        <div className="navajo-band navajo-band--top" aria-hidden="true"></div>
        <div className="container">
          <div className="commissions-layout">
            <div className="commissions-intro reveal">
              <span className="eyebrow eyebrow--turquoise">Bespoke Studio Commissions</span>
              <h2 className="section-title section-title--light" id="commissionsHeading">
                Commission a One-of-a-Kind Painting
              </h2>
              <p className="commissions-lead">
                Invite a singular piece of contemporary Diné storytelling into your home or private collection. April
                also creates custom ceramic sculptures and accepts select painting commissions each season.
              </p>

              <div className="commission-tiers">
                <article className="tier-card">
                  <div className="tier-card__top">
                    <span className="tier-card__label">Intimate Study</span>
                    <span className="tier-card__size">18 &times; 24 in</span>
                  </div>
                  <p className="tier-card__price">Starting at $450</p>
                  <p className="tier-card__desc">Ideal for studies, private libraries, and curated entryway walls. 4–5 weeks.</p>
                  <Link href="/commissions" className="tier-card__btn">
                    Request This Format &rarr;
                  </Link>
                </article>

                <article className="tier-card tier-card--featured">
                  <div className="tier-card__badge">Most Requested</div>
                  <div className="tier-card__top">
                    <span className="tier-card__label">Collector Centerpiece</span>
                    <span className="tier-card__size">30 &times; 40 in</span>
                  </div>
                  <p className="tier-card__price">Starting at $1,500</p>
                  <p className="tier-card__desc">
                    Statement gallery canvas with custom palette dialogue and studio progress photos. 6–8 weeks.
                  </p>
                  <Link href="/commissions" className="tier-card__btn">
                    Request This Format &rarr;
                  </Link>
                </article>

                <article className="tier-card">
                  <div className="tier-card__top">
                    <span className="tier-card__label">Architectural Scale</span>
                    <span className="tier-card__size">24 &times; 48 in+</span>
                  </div>
                  <p className="tier-card__price">Custom Quote</p>
                  <p className="tier-card__desc">
                    Monumental canvas or diptych created in partnership with collectors &amp; interior designers.
                  </p>
                  <Link href="/commissions" className="tier-card__btn">
                    Discuss Your Space &rarr;
                  </Link>
                </article>
              </div>
            </div>

            <div className="commissions-process reveal">
              <div className="process-panel">
                <h3 className="process-panel__title">How a Commission Unfolds</h3>
                <ol className="process-list">
                  <li className="process-step">
                    <span className="process-step__num">01</span>
                    <div>
                      <h4>Vision, Space &amp; Story</h4>
                      <p>Share your room dimensions, lighting, and palette direction — secured with a 50% studio retainer.</p>
                    </div>
                  </li>
                  <li className="process-step">
                    <span className="process-step__num">02</span>
                    <div>
                      <h4>Creation &amp; Studio Check-In</h4>
                      <p>April develops your one-of-a-kind composition on gallery canvas, sharing curated progress photographs.</p>
                    </div>
                  </li>
                  <li className="process-step">
                    <span className="process-step__num">03</span>
                    <div>
                      <h4>Signing &amp; Insured Delivery</h4>
                      <p>Upon final approval and balance settlement, your original work is signed and shipped ready to hang.</p>
                    </div>
                  </li>
                </ol>

                <div className="process-panel__cta">
                  <div>
                    <span className="process-panel__spots">2 Commission Slots Open This Quarter</span>
                    <p>Looking for a custom ceramic sculpture? Mention it in your inquiry.</p>
                  </div>
                  <Link href="/commissions" className="btn btn--maroon">
                    Start Commission Inquiry
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="navajo-band" aria-hidden="true"></div>
      </section>

      {/* SECTION 5: EXHIBITIONS & STUDIO JOURNAL */}
      <section className="section section--linen watermark-linen" id="exhibitions" aria-labelledby="exhibitionsHeading">
        <div className="container">
          <div className="section-header section-header--split reveal">
            <div>
              <span className="eyebrow">Exhibitions &amp; Studio Journal</span>
              <h2 className="section-title" id="exhibitionsHeading">
                Current Exhibitions &amp; Studio Dispatches
              </h2>
            </div>
            <div className="section-header__aside">
              <p>Follow upcoming gallery showcases, openings in New York and New Mexico, and studio reflections.</p>
              <EmailListButton className="text-action">Join the Collector Email List &rarr;</EmailListButton>
            </div>
          </div>

          <HomeExhibitionsAndJournal exhibitions={exhibitions} journalPosts={journalPosts} />
        </div>
      </section>

      {/* SECTION 6: ABOUT THE ARTIST */}
      <section className="section section--obsidian watermark-obsidian" id="about" aria-labelledby="aboutHeading">
        <div className="navajo-band navajo-band--top" aria-hidden="true"></div>
        <div className="container about-grid">
          <div className="about-media reveal">
            <div className="about-frame about-frame--portrait">
              <img
                src="/assets/artworks/april-tsosie-portrait.jpg"
                alt="Portrait of Diné (Navajo) artist April Kristine Nona Tsosie"
                width={600}
                height={800}
                loading="lazy"
              />
              <div className="about-frame__caption">
                <span>THE ARTIST</span>
                <strong>April Kristine Nona Tsosie</strong>
              </div>
            </div>
            <blockquote className="about-quote">
              “The tapestries we weave with our lives are the culmination of piecing ourselves together.”
              <cite>&mdash; April Kristine Nona Tsosie, Artist Statement 2026</cite>
            </blockquote>
          </div>

          <div className="about-copy reveal">
            <span className="eyebrow eyebrow--turquoise">About the Artist &middot; 2026 Statement</span>
            <h2 className="section-title section-title--light" id="aboutHeading">
              Diné Heritage, Lenape Terrain &amp; Woven Realities.
            </h2>
            <p>
              My most recent series of work has evolved from my time spent here in New York as a{' '}
              <strong>Diné (Navajo) artist</strong>. Originally, I am from New Mexico. I have been painting for over 20
              years, and have drawn heavily on my Native American culture and background as the foundation of my
              artwork. Since moving to New York, I have been deeply influenced by my surroundings.
            </p>
            <p>
              I have come to love daily walks along the rivers, and think about the Lenape footprints that I walk in. I
              walk on the same earth they have walked upon, and I see the terrain we share. I have related to the Lenape
              as fellow Native Americans and recognize their origin and ancestry. This personal connection gives me a
              sense of peace and familiarity, even though we stretch across the continent in place and time. It is this
              familiarity that comes to the surface as I paint in my tiny studio: I paint myself here, and I bring my
              culture and my heritage and my personal history to my canvas.
            </p>
            <p>
              Themes across my body of work focus on <strong>transcendence</strong>: the evolution of the spirit and
              the soul. Ethereal shapes and directional movement of the paint illustrate the fluidity of how we can ‘see’
              evolution, connection, and transcendence. To connect these different dimensions, I incorporate traditional
              Navajo rug designs into my paintings to literally and figuratively weave together different realms of
              realities — describing my reality of being a Native American woman artist living in New York, painting
              known and unknown realities.
            </p>

            <div className="about-pillars">
              <div className="pillar">
                <span className="pillar__label">20+ Years Painting</span>
                <p>From New Mexico ranchlands to a New York studio — uniting ancestral memory with present space.</p>
              </div>
              <div className="pillar">
                <span className="pillar__label">Originality Promise</span>
                <p>Every painting is one of a kind and never duplicated, alongside select ceramic sculptures.</p>
              </div>
            </div>

            <div className="about-actions">
              <Link href="/shop" className="btn btn--turquoise">
                Explore Available Works
              </Link>
              <Link href="/voice-from-the-artist" className="btn btn--maroon">
                Voice from the Artist
              </Link>
              <Link href="/about" className="btn btn--outline-light">
                Full About &amp; Resume &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="about-live-gallery reveal">
            <div className="about-live-gallery__head">
              <div>
                <span className="eyebrow eyebrow--turquoise">In the Museum Studio</span>
                <h3 className="section-title section-title--light" style={{ fontSize: '1.7rem', marginTop: '0.3rem' }}>
                  Live Painting at the Denver Art Museum
                </h3>
              </div>
              <Link href="/about" className="text-action">
                See Full 2026 Resume &amp; Bio &rarr;
              </Link>
            </div>

            <div className="about-live-grid">
              <figure className="about-live-card">
                <img
                  src="/assets/about/april-dam-wide.jpg"
                  alt="April Kristine Nona Tsosie painting live at the Denver Art Museum"
                  width={900}
                  height={675}
                  loading="lazy"
                />
                <figcaption>Live painting session at the Denver Art Museum (The DAM).</figcaption>
              </figure>
              <figure className="about-live-card">
                <img
                  src="/assets/about/april-dam-easel.jpg"
                  alt="April Tsosie working at her easel at the Denver Art Museum"
                  width={900}
                  height={675}
                  loading="lazy"
                />
                <figcaption>Building layers of color and Din&eacute; geometry on the easel.</figcaption>
              </figure>
              <figure className="about-live-card">
                <img
                  src="/assets/about/april-dam-painting.jpg"
                  alt="April Tsosie in studio dialogue while painting at the Denver Art Museum"
                  width={900}
                  height={675}
                  loading="lazy"
                />
                <figcaption>Canvas in progress during public gallery hours at The DAM.</figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div className="navajo-band" aria-hidden="true"></div>
      </section>

      {/* SECTION 7: CONTACT */}
      <section className="section section--linen watermark-linen" id="contact" aria-labelledby="contactHeading">
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <span className="eyebrow">Direct Studio Contact</span>
            <h2 className="section-title" id="contactHeading">
              Inquire About a Painting, Sculpture, or Commission
            </h2>
            <p className="contact-info__lead">
              Whether you are acquiring an available original, commissioning a bespoke canvas, or reaching out
              regarding an exhibition, April responds personally from the studio.
            </p>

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
              <h3>Prefer Early Access to New Releases?</h3>
              <p>Original paintings and exhibitions are shared with email list collectors before public listing.</p>
              <EmailListButton className="btn btn--maroon btn--sm">
                Add My Name to the Email List &rarr;
              </EmailListButton>
            </div>
          </div>

          <div className="contact-form-wrap reveal">
            <ContactStudioForm initialType="Painting Commission Request" />
          </div>
        </div>
      </section>
    </>
  );
}
