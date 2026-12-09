/* ==========================================================================
   APRIL KRISTINE NONA TSOSIE — INTERACTIVE GALLERY, E-COMMERCE & STUDIO LOGIC
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ORIGINAL ARTWORKS CATALOG (Strictly 1/1 Non-Duplicated Originals)
     ------------------------------------------------------------------------ */
  const ARTWORKS = [
    {
      id: 'work-1',
      title: 'Sacred Mesa & Turquoise Sky',
      category: 'painting',
      categoryLabel: 'Original Painting',
      medium: 'Acrylic & Mixed Media on Stretched Linen',
      dimensions: '36 × 48 in (Framed)',
      year: '2026',
      price: 3400,
      image: 'assets/hero-painting.jpg',
      alt: 'Original contemporary Southwestern acrylic painting in obsidian black, Chimayo turquoise, deep maroon red, and warm sand ochre',
      story:
        'Layered impasto brushwork balancing obsidian desert shadows with luminous Chimayo turquoise and cochineal maroon earth tones. Strictly 1 of 1 — never duplicated or reproduced as a print.',
      shipping: 'Complimentary insured fine-art crating within the U.S.'
    },
    {
      id: 'work-2',
      title: 'Ganado Horizon Loom',
      category: 'painting',
      categoryLabel: 'Original Painting',
      medium: 'Heavy-Body Acrylic on Raw Belgian Linen',
      dimensions: '30 × 40 in',
      year: '2026',
      price: 2850,
      image: 'assets/painting-ganado-horizon.jpg',
      alt: 'Impasto Navajo-inspired contemporary acrylic painting featuring maroon canyon strata, stepped diamond geometry, and turquoise veins',
      story:
        'Inspired by classic Diné Ganado Red weaving geometry and sandstone strata south of Gallup, New Mexico. Rich tactile pigment relief catches shifting natural light across the room.',
      shipping: 'Complimentary insured fine-art crating within the U.S.'
    },
    {
      id: 'work-3',
      title: 'High Desert Starlight',
      category: 'painting',
      categoryLabel: 'Original Painting',
      medium: 'Acrylic, Charcoal & Mineral Pigment on Canvas',
      dimensions: '24 × 32 in',
      year: '2025',
      price: 2150,
      image: 'assets/painting-high-desert-night.jpg',
      alt: 'Contemporary abstract Southwestern painting of a midnight black desert sky illuminated with turquoise brushwork above crimson mesas',
      story:
        'Evoking quiet summer nights on the Navajo Nation ranchlands where midnight skies meet deep red mesas and turquoise twilight reflections.',
      shipping: 'Complimentary insured fine-art packaging within the U.S.'
    },
    {
      id: 'work-4',
      title: 'Obsidian Arroyo Vessel',
      category: 'sculpture',
      categoryLabel: 'Ceramic Sculpture',
      medium: 'Hand-Built Stoneware, Iron-Oxide Slip & Turquoise Glaze',
      dimensions: '15 H × 11 W × 10 D in',
      year: '2026',
      price: 1680,
      image: 'assets/sculpture-obsidian-vessel.jpg',
      alt: 'Hand-built sculptural ceramic vessel in burnished black clay, deep maroon iron-oxide slip, and carved turquoise-glazed geometric grooves',
      story:
        'Sculpted entirely by hand without molds, featuring carved geometric arroyo channels inlaid with luminous turquoise glaze over burnished black and maroon stoneware.',
      shipping: 'Double-boxed foam-suspended insured ceramic transit.'
    },
    {
      id: 'work-5',
      title: 'Monolith of Red Earth',
      category: 'sculpture',
      categoryLabel: 'Ceramic Sculpture',
      medium: 'Hand-Coiled Terracotta, Smoked Clay & Crystalline Glaze',
      dimensions: '18 H × 9 W × 8 D in',
      year: '2025',
      price: 1920,
      image: 'assets/sculpture-mesa-form.jpg',
      alt: 'Monolithic contemporary ceramic mesa sculpture with raw red-maroon clay ridges, matte black texture, and a glossy turquoise central seam',
      story:
        'An architectural clay monolith contrasting raw maroon canyon ridges with a glassy turquoise mineral fracture running through its center.',
      shipping: 'Double-boxed foam-suspended insured ceramic transit.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. STUDIO JOURNAL (BLOG) ARTICLES
     ------------------------------------------------------------------------ */
  const JOURNAL_POSTS = [
    {
      id: 'post-1',
      tag: 'Studio Philosophy',
      date: 'November 2026',
      readTime: '3 min read',
      title: 'Why Every Painting Remains Strictly One of One',
      excerpt:
        'In an era of endless digital reproductions, choosing never to duplicate a canvas honors the living energy between artist, pigment, and collector.',
      paragraphs: [
        'When a painting leaves my easel, the emotional weather of that season leaves with it. Early on in my studio practice, collectors frequently asked whether prints would follow an exhibition. My answer has always been clear: each painting exists only once.',
        'Growing up around Diné weavers and storytellers taught me that handmade work carries the unmistakable presence of its maker’s hands and spirit. No two hand-woven Navajo rugs are ever identical — even when working within shared geometric traditions, the rhythm of every thread belongs to a singular moment.',
        'By keeping every canvas strictly non-duplicated and issuing a signed Certificate of Authenticity, each collector holds an irreplaceable chapter of the studio’s story.'
      ]
    },
    {
      id: 'post-2',
      tag: 'Color & Heritage',
      date: 'October 2026',
      readTime: '4 min read',
      title: 'Obsidian, Chimayo Turquoise & Cochineal Maroon',
      excerpt:
        'How three elemental Southwestern colors anchor both my contemporary canvases and the woven geometry that moves across my work.',
      paragraphs: [
        'Color in New Mexico is never quiet. At dusk near Gallup and across the high desert toward Santa Fe, the horizon drops into obsidian black while the last ribbon of sky holds an unmistakable turquoise glow above deep maroon-red sandstone.',
        'Those three tones form the foundation of my visual vocabulary. Black creates stillness and dramatic depth; turquoise brings breath, protection, and sky; maroon grounds the composition in ancestral earth and classic Ganado Red weaving.',
        'Whether layered in impasto acrylic on Belgian linen or fired into stoneware slips, these colors converse directly with the landscapes that raised me.'
      ]
    },
    {
      id: 'post-3',
      tag: 'Ceramic Sculpture',
      date: 'September 2026',
      readTime: '3 min read',
      title: 'Between Easel and Kiln: Shaping Clay Into Desert Form',
      excerpt:
        'Inside the meditative transition from two-dimensional acrylic brushwork to hand-coiled architectural ceramic sculptures.',
      paragraphs: [
        'Painting lets me chase light across a flat plane, while ceramic sculpture invites me to hold landscape in three dimensions. Every vessel and monolith begins as raw clay coiled slowly by hand, allowing ridges, fractures, and quiet asymmetries to emerge organically.',
        'After bisque firing, I brush maroon iron-oxide slips into the raw crevices and inlay pools of turquoise glaze that vitrify in the kiln like desert rain settling into canyon stone.',
        'Because firing introduces fire’s own signature to every piece, each ceramic sculpture emerges as a truly one-of-a-kind companion to my paintings.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     3. STATE MANAGEMENT
     ------------------------------------------------------------------------ */
  const STORAGE_CART = 'aknt_collector_bag_v1';
  const STORAGE_EMAIL = 'aknt_email_subscribed_v1';

  let activeFilter = 'all';
  let cart = loadStorage(STORAGE_CART, []);
  let checkoutMode = false;
  let selectedPaymentMethod = 'Credit / Debit Card';

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore private browsing storage limits
    }
  }

  function formatUSD(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  }

  /* ------------------------------------------------------------------------
     4. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector('.site-header');
  const artworkGrid = document.getElementById('artworkGrid');
  const journalGrid = document.getElementById('journalGrid');
  const filterChips = document.querySelectorAll('.filter-chip');
  const cartCountEl = document.getElementById('cartCount');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBody = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const openCartBtn = document.getElementById('openCartBtn');
  const footerOpenCart = document.getElementById('footerOpenCart');

  const emailDrawer = document.getElementById('emailDrawer');
  const emailListTab = document.getElementById('emailListTab');
  const headerEmailBtn = document.getElementById('headerEmailBtn');
  const emailListForm = document.getElementById('emailListForm');
  const emailListFeedback = document.getElementById('emailListFeedback');

  const artworkModal = document.getElementById('artworkModal');
  const artworkModalBody = document.getElementById('artworkModalBody');
  const journalModal = document.getElementById('journalModal');
  const journalModalBody = document.getElementById('journalModalBody');

  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuToggle = document.getElementById('menuToggle');

  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');
  const inquiryTypeEl = document.getElementById('inquiryType');
  const inquiryMessageEl = document.getElementById('inquiryMessage');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     5. TOAST NOTIFICATIONS
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     6. RENDER ARTWORK GALLERY
     ------------------------------------------------------------------------ */
  function isInCart(workId) {
    return cart.some((item) => item.id === workId);
  }

  function renderArtworks() {
    if (!artworkGrid) return;
    const filtered =
      activeFilter === 'all'
        ? ARTWORKS
        : ARTWORKS.filter((item) => item.category === activeFilter);

    artworkGrid.innerHTML = filtered
      .map((work) => {
        const added = isInCart(work.id);
        return `
          <article class="artwork-card">
            <div class="artwork-card__media">
              <img src="${work.image}" alt="${work.alt}" width="600" height="750" loading="lazy" />
              <div class="artwork-card__tags">
                <span class="tag-pill tag-pill--original">1 / 1 Original</span>
                <span class="tag-pill tag-pill--category">${work.categoryLabel}</span>
              </div>
              <button type="button" class="artwork-card__quick" data-quick-view="${work.id}">
                Inspect Provenance &amp; Details
              </button>
            </div>
            <div class="artwork-card__body">
              <h3 class="artwork-card__title">${work.title}</h3>
              <p class="artwork-card__meta">${work.medium} &middot; ${work.dimensions}</p>
              <p class="artwork-card__story">${work.story}</p>
              <div class="artwork-card__footer">
                <div class="artwork-card__price">
                  ${formatUSD(work.price)}
                  <small>Non-Duplicated</small>
                </div>
                <button
                  type="button"
                  class="artwork-card__btn ${added ? 'in-bag' : ''}"
                  data-add-cart="${work.id}"
                >
                  ${added ? 'In Collector Bag ✓' : 'Acquire Original'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     7. RENDER STUDIO JOURNAL (BLOG)
     ------------------------------------------------------------------------ */
  function renderJournal() {
    if (!journalGrid) return;
    journalGrid.innerHTML = JOURNAL_POSTS.map(
      (post) => `
        <article class="journal-card reveal is-visible">
          <div class="journal-card__meta">
            <span>${post.tag}</span>
            <span>${post.date}</span>
          </div>
          <h4 class="journal-card__title">${post.title}</h4>
          <p class="journal-card__excerpt">${post.excerpt}</p>
          <button type="button" class="journal-card__read" data-read-post="${post.id}">
            Read Journal Entry &rarr;
          </button>
        </article>
      `
    ).join('');
  }

  /* ------------------------------------------------------------------------
     8. COLLECTOR BAG & PAYMENT CHECKOUT DRAWER
     ------------------------------------------------------------------------ */
  function addToCart(workId) {
    const work = ARTWORKS.find((item) => item.id === workId);
    if (!work) return;

    if (isInCart(workId)) {
      openCartDrawer();
      showToast(`"${work.title}" is already reserved in your Collector Bag (1/1 original).`);
      return;
    }

    cart.push({
      id: work.id,
      title: work.title,
      categoryLabel: work.categoryLabel,
      dimensions: work.dimensions,
      price: work.price,
      image: work.image
    });
    saveStorage(STORAGE_CART, cart);
    checkoutMode = false;
    updateCartUI();
    renderArtworks();
    openCartDrawer();
    showToast(`Added "${work.title}" to your Collector Bag.`);
  }

  function removeFromCart(workId) {
    cart = cart.filter((item) => item.id !== workId);
    saveStorage(STORAGE_CART, cart);
    if (cart.length === 0) checkoutMode = false;
    updateCartUI();
    renderArtworks();
  }

  function updateCartUI() {
    if (cartCountEl) {
      cartCountEl.textContent = String(cart.length);
    }

    if (!cartBody || !cartFooter) return;

    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <p>Your Collector Bag is currently empty. Explore one-of-a-kind paintings and ceramic sculptures ready for acquisition.</p>
          <button type="button" class="btn btn--turquoise" data-close-cart>Explore Original Works</button>
        </div>
      `;
      cartFooter.innerHTML = '';
      return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

    if (!checkoutMode) {
      cartBody.innerHTML = cart
        .map(
          (item) => `
            <div class="cart-item">
              <img src="${item.image}" alt="${item.title}" width="74" height="92" />
              <div>
                <h3 class="cart-item__title">${item.title}</h3>
                <p class="cart-item__meta">${item.categoryLabel} &middot; ${item.dimensions}<br />Qty: 1 (Strictly Non-Duplicated)</p>
                <div class="cart-item__row">
                  <span class="cart-item__price">${formatUSD(item.price)}</span>
                  <button type="button" class="cart-item__remove" data-remove-cart="${item.id}">Remove</button>
                </div>
              </div>
            </div>
          `
        )
        .join('');

      cartFooter.innerHTML = `
        <div class="cart-summary-row">
          <span>Original Works (${cart.length})</span>
          <span>${formatUSD(subtotal)}</span>
        </div>
        <div class="cart-summary-row">
          <span>Insured Fine-Art Shipping (U.S.)</span>
          <span>Complimentary</span>
        </div>
        <div class="cart-summary-total">
          <span>Total</span>
          <span>${formatUSD(subtotal)}</span>
        </div>
        <button type="button" class="btn btn--turquoise btn--full" id="proceedCheckoutBtn">
          Proceed to Secure Checkout &rarr;
        </button>
        <p class="email-privacy">Includes hand-signed Certificate of Authenticity &amp; Non-Duplication.</p>
      `;
    } else {
      cartBody.innerHTML = `
        <div style="margin-bottom: 1.2rem;">
          <button type="button" class="cart-item__remove" id="backToBagBtn">&larr; Back to Collector Bag (${cart.length} item${cart.length > 1 ? 's' : ''})</button>
        </div>
        <form class="studio-form studio-form--dark" id="checkoutForm" novalidate>
          <div class="form-group">
            <label for="payName">Collector Full Name *</label>
            <input type="text" id="payName" required placeholder="Full Name" />
          </div>
          <div class="form-group">
            <label for="payEmail">Collector Email *</label>
            <input type="email" id="payEmail" required placeholder="collector@example.com" />
          </div>
          <div class="form-group">
            <label for="payAddress">Insured Delivery Address *</label>
            <input type="text" id="payAddress" required placeholder="Street, City, State, ZIP" />
          </div>

          <div class="form-group">
            <label>Payment Method</label>
            <div class="checkout-methods" role="radiogroup" aria-label="Payment Method">
              ${['Credit / Debit Card', 'PayPal', 'Gallery Wire'].map(
                (method) => `
                  <button
                    type="button"
                    class="method-pill ${selectedPaymentMethod === method ? 'is-selected' : ''}"
                    data-pay-method="${method}"
                  >
                    ${method}
                  </button>
                `
              ).join('')}
            </div>
          </div>

          ${
            selectedPaymentMethod === 'Credit / Debit Card'
              ? `
                <div class="form-group">
                  <label for="payCard">Card Number (Preview Mode)</label>
                  <input type="text" id="payCard" inputmode="numeric" placeholder="•••• •••• •••• 4242" />
                </div>
              `
              : `
                <p class="email-privacy" style="text-align:left; margin-bottom:1rem;">
                  You selected <strong>${selectedPaymentMethod}</strong>. Submitting reserves your 1/1 work immediately and sends a direct payment invoice from <strong>apriltsosie@hotmail.com</strong>.
                </p>
              `
          }

          <button type="submit" class="btn btn--maroon btn--full">
            Complete Acquisition (${formatUSD(subtotal)})
          </button>
        </form>
      `;

      cartFooter.innerHTML = `
        <div class="cart-summary-row">
          <span>Protected 1/1 Acquisition</span>
          <strong>${formatUSD(subtotal)}</strong>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     9. MODALS & DRAWERS OPEN / CLOSE HELPERS
     ------------------------------------------------------------------------ */
  function lockBody(locked) {
    document.body.classList.toggle('no-scroll', locked);
  }

  function openCartDrawer() {
    closeAllOverlays();
    updateCartUI();
    cartDrawer.hidden = false;
    openCartBtn?.setAttribute('aria-expanded', 'true');
    lockBody(true);
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
    openCartBtn?.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openEmailDrawer() {
    closeAllOverlays();
    emailDrawer.hidden = false;
    emailListTab?.setAttribute('aria-expanded', 'true');
    lockBody(true);
    setTimeout(() => document.getElementById('subName')?.focus(), 100);
  }

  function closeEmailDrawer() {
    emailDrawer.hidden = true;
    emailListTab?.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openArtworkModal(workId) {
    const work = ARTWORKS.find((item) => item.id === workId);
    if (!work || !artworkModal || !artworkModalBody) return;

    closeAllOverlays();
    const added = isInCart(work.id);
    const mailSubject = encodeURIComponent(`Artwork Inquiry: ${work.title}`);
    const mailBody = encodeURIComponent(
      `Hello April,\n\nI am interested in acquiring your original work "${work.title}" (${work.dimensions}, ${formatUSD(work.price)}).\n\nPlease let me know next steps.`
    );

    artworkModalBody.innerHTML = `
      <div class="artwork-modal__img">
        <img src="${work.image}" alt="${work.alt}" />
      </div>
      <div class="artwork-modal__info">
        <span class="eyebrow">${work.categoryLabel} &middot; 1 / 1 Original</span>
        <h2 id="modalArtworkTitle">${work.title}</h2>
        <div class="artwork-modal__price">${formatUSD(work.price)}</div>
        <p style="margin:0; color:var(--ink-muted); font-size:0.94rem;">${work.story}</p>
        <div class="artwork-modal__specs">
          <div><span>Medium</span>${work.medium}</div>
          <div><span>Dimensions</span>${work.dimensions}</div>
          <div><span>Edition</span>Strictly 1 of 1 (Non-Duplicated)</div>
          <div><span>Year</span>${work.year}</div>
        </div>
        <p style="margin:0; font-size:0.82rem; color:var(--turquoise-deep); font-weight:600;">${work.shipping}</p>
        <div style="display:grid; gap:0.7rem; margin-top:0.5rem;">
          <button type="button" class="btn btn--turquoise btn--full" data-add-cart="${work.id}">
            ${added ? 'View in Collector Bag ✓' : 'Add Original to Collector Bag'}
          </button>
          <a
            href="mailto:apriltsosie@hotmail.com?subject=${mailSubject}&body=${mailBody}"
            class="btn btn--outline-dark btn--full"
          >
            Email April About This Piece
          </a>
        </div>
      </div>
    `;

    artworkModal.hidden = false;
    lockBody(true);
  }

  function openJournalModal(postId) {
    const post = JOURNAL_POSTS.find((p) => p.id === postId);
    if (!post || !journalModal || !journalModalBody) return;

    closeAllOverlays();
    journalModalBody.innerHTML = `
      <span class="eyebrow">${post.tag} &middot; ${post.date} &middot; ${post.readTime}</span>
      <h2 id="journalModalTitle">${post.title}</h2>
      ${post.paragraphs.map((para) => `<p>${para}</p>`).join('')}
      <div style="margin-top:2rem; padding-top:1.25rem; border-top:1px solid var(--ink-border); display:flex; flex-wrap:wrap; gap:0.85rem; align-items:center; justify-content:space-between;">
        <span style="font-size:0.84rem; color:var(--ink-muted);">Written by April Kristine Nona Tsosie</span>
        <button type="button" class="btn btn--maroon btn--sm" data-open-email>Join Email List for New Dispatches</button>
      </div>
    `;

    journalModal.hidden = false;
    lockBody(true);
  }

  function openMobileMenu() {
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle?.setAttribute('aria-expanded', 'true');
    lockBody(true);
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle?.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function closeAllOverlays() {
    cartDrawer.hidden = true;
    emailDrawer.hidden = true;
    artworkModal.hidden = true;
    journalModal.hidden = true;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    openCartBtn?.setAttribute('aria-expanded', 'false');
    emailListTab?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  /* ------------------------------------------------------------------------
     10. EVENT DELEGATION & INTERACTIONS
     ------------------------------------------------------------------------ */
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter || 'all';
      filterChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      renderArtworks();
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target.closest('button, a');
    if (!target) return;

    if (target.dataset.quickView) {
      openArtworkModal(target.dataset.quickView);
      return;
    }

    if (target.dataset.addCart) {
      addToCart(target.dataset.addCart);
      return;
    }

    if (target.dataset.removeCart) {
      removeFromCart(target.dataset.removeCart);
      return;
    }

    if (target.dataset.readPost) {
      openJournalModal(target.dataset.readPost);
      return;
    }

    if (target.id === 'proceedCheckoutBtn') {
      checkoutMode = true;
      updateCartUI();
      return;
    }

    if (target.id === 'backToBagBtn') {
      checkoutMode = false;
      updateCartUI();
      return;
    }

    if (target.dataset.payMethod) {
      selectedPaymentMethod = target.dataset.payMethod;
      updateCartUI();
      return;
    }

    if (target.hasAttribute('data-open-email')) {
      openEmailDrawer();
      return;
    }

    if (target.hasAttribute('data-close-cart')) {
      closeCartDrawer();
      return;
    }

    if (target.hasAttribute('data-close-email')) {
      closeEmailDrawer();
      return;
    }

    if (target.hasAttribute('data-close-modal')) {
      closeAllOverlays();
      return;
    }

    if (target.hasAttribute('data-close-mobile')) {
      closeMobileMenu();
      return;
    }

    if (target.dataset.selectCommission) {
      const tierText = target.dataset.selectCommission;
      if (inquiryTypeEl) inquiryTypeEl.value = 'Painting Commission Request';
      if (inquiryMessageEl) {
        inquiryMessageEl.value = `Hello April,\n\nI would love to inquire about commissioning a one-of-a-kind painting in the ${tierText} format. Here is a bit about my space and vision:\n`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inquiryMessageEl?.focus(), 550);
      return;
    }

    if (target.dataset.selectInquiry) {
      if (inquiryTypeEl) inquiryTypeEl.value = target.dataset.selectInquiry;
      if (inquiryMessageEl && target.dataset.selectNote) {
        inquiryMessageEl.value = `Hello April,\n\n${target.dataset.selectNote}.\n`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inquiryMessageEl?.focus(), 550);
    }
  });

  openCartBtn?.addEventListener('click', openCartDrawer);
  footerOpenCart?.addEventListener('click', openCartDrawer);
  emailListTab?.addEventListener('click', openEmailDrawer);
  headerEmailBtn?.addEventListener('click', openEmailDrawer);
  menuToggle?.addEventListener('click', openMobileMenu);

  // Backdrop click close for overlays (not matched by button/a delegation)
  document.querySelectorAll('[data-close-cart]').forEach((el) => el.addEventListener('click', closeCartDrawer));
  document.querySelectorAll('[data-close-email]').forEach((el) => el.addEventListener('click', closeEmailDrawer));
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeAllOverlays));
  document.querySelectorAll('[data-close-mobile]').forEach((el) => el.addEventListener('click', closeMobileMenu));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllOverlays();
    }
  });

  /* ------------------------------------------------------------------------
     11. CHECKOUT FORM SUBMISSION (INSIDE COLLECTOR BAG)
     ------------------------------------------------------------------------ */
  document.addEventListener('submit', (event) => {
    if (event.target.id !== 'checkoutForm') return;
    event.preventDefault();

    const name = document.getElementById('payName')?.value.trim();
    const email = document.getElementById('payEmail')?.value.trim();
    const address = document.getElementById('payAddress')?.value.trim();

    if (!name || !email || !email.includes('@') || !address) {
      showToast('Please enter your name, valid email, and insured delivery address.');
      return;
    }

    const orderRef = 'AKNT-' + Math.floor(100000 + Math.random() * 900000);
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const titles = cart.map((i) => i.title).join(', ');

    cart = [];
    saveStorage(STORAGE_CART, cart);
    checkoutMode = false;
    if (cartCountEl) cartCountEl.textContent = '0';
    renderArtworks();

    cartBody.innerHTML = `
      <div style="padding:1rem 0;">
        <span class="eyebrow eyebrow--turquoise">Acquisition Confirmed &middot; ${orderRef}</span>
        <h3 style="font-family:var(--font-display); font-size:1.75rem; margin:0.3rem 0 0.85rem;">Thank You, ${escapeHtml(name)}</h3>
        <p style="color:var(--text-light-muted); font-size:0.9rem;">
          Your reservation for <strong>${escapeHtml(titles)}</strong> (${formatUSD(total)} via ${escapeHtml(selectedPaymentMethod)}) has been logged.
          April Kristine Nona Tsosie’s studio will send your official provenance paperwork and insured shipping schedule to <strong>${escapeHtml(email)}</strong>.
        </p>
        <div style="margin-top:1.5rem; display:grid; gap:0.75rem;">
          <a
            href="mailto:apriltsosie@hotmail.com?subject=${encodeURIComponent(`Collector Order ${orderRef}`)}&body=${encodeURIComponent(`Hello April,\n\nI just placed reservation ${orderRef} for: ${titles} (${formatUSD(total)}).\nDelivery address: ${address}\nPayment method: ${selectedPaymentMethod}`)}"
            class="btn btn--turquoise btn--full"
          >
            Send Order Confirmation to April
          </a>
          <button type="button" class="btn btn--outline-light btn--full" data-close-cart>Return to Gallery</button>
        </div>
      </div>
    `;
    cartFooter.innerHTML = '';
    showToast(`Acquisition ${orderRef} confirmed!`);
  });

  /* ------------------------------------------------------------------------
     12. "ADD TO EMAIL LIST" FORM HANDLING
     ------------------------------------------------------------------------ */
  emailListForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('subName')?.value.trim();
    const email = document.getElementById('subEmail')?.value.trim();

    if (!name || !email || !email.includes('@')) {
      emailListFeedback.hidden = false;
      emailListFeedback.textContent = 'Please provide your name and a valid email address.';
      return;
    }

    const interests = Array.from(emailListForm.querySelectorAll('input[name="interest"]:checked')).map(
      (cb) => cb.value
    );

    saveStorage(STORAGE_EMAIL, { name, email, interests, joinedAt: new Date().toISOString() });
    emailListFeedback.hidden = false;
    emailListFeedback.innerHTML = `Welcome to the Collector’s Circle, <strong>${escapeHtml(name)}</strong>. <strong>${escapeHtml(email)}</strong> has been added to April’s email list for exhibition notices and new 1/1 artwork previews.`;
    emailListForm.reset();
    showToast('You have been added to April’s Email List!');
  });

  /* ------------------------------------------------------------------------
     13. CONTACT & COMMISSION INQUIRY FORM
     ------------------------------------------------------------------------ */
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('inquiryName')?.value.trim();
    const email = document.getElementById('inquiryEmail')?.value.trim();
    const type = inquiryTypeEl?.value || 'Studio Inquiry';
    const message = inquiryMessageEl?.value.trim();
    const subscribe = document.getElementById('inquirySubscribe')?.checked;

    if (!name || !email || !email.includes('@') || !message) {
      contactFeedback.hidden = false;
      contactFeedback.classList.add('form-feedback--error');
      contactFeedback.textContent = 'Please fill in your name, a valid email address, and your message.';
      return;
    }

    if (subscribe) {
      saveStorage(STORAGE_EMAIL, { name, email, interests: [type], joinedAt: new Date().toISOString() });
    }

    contactFeedback.hidden = false;
    contactFeedback.classList.remove('form-feedback--error');
    contactFeedback.innerHTML = `
      Thank you, <strong>${escapeHtml(name)}</strong>. Your <strong>${escapeHtml(type)}</strong> has been prepared for April Kristine Nona Tsosie${subscribe ? ' and you have been added to the Collector Email List' : ''}.
      For immediate direct email delivery, you may also <a href="mailto:apriltsosie@hotmail.com?subject=${encodeURIComponent(type + ' from ' + name)}&body=${encodeURIComponent(message + '\n\nReply to: ' + email)}" style="color:var(--maroon); text-decoration:underline; font-weight:700;">open this message in your email app</a>.
    `;
    contactForm.reset();
    showToast('Studio inquiry received — thank you!');
  });

  /* ------------------------------------------------------------------------
     14. SCROLL POLISH, ACTIVE NAV & REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.main-nav__link');
  const sections = document.querySelectorAll('main section[id]');

  function onScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initial Hydration
  renderArtworks();
  renderJournal();
  updateCartUI();
  onScroll();
})();
