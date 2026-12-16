/* ==========================================================================
   APRIL KRISTINE NONA TSOSIE — SHARED E-COMMERCE STORE & NAVIGATION SHELL
   Handles persistent Cart, Orders, Email List Tab, Drawers, Modals & Currency
   ========================================================================== */

window.AKNT = (() => {
  'use strict';

  const STORAGE_CART = 'aknt_collector_bag_v2';
  const STORAGE_ORDERS = 'aknt_orders_v1';
  const STORAGE_NOTE = 'aknt_cart_note_v1';
  const STORAGE_EMAIL = 'aknt_email_subscribed_v1';

  const { CATEGORIES, ARTWORKS, JOURNAL_POSTS } = window.AKNT_DATA;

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
      // Ignore storage quota restrictions
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatUSD(amount) {
    if (amount === null || amount === undefined) return 'Inquire for Price';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getCart() {
    return loadStorage(STORAGE_CART, []);
  }

  function saveCart(cart) {
    saveStorage(STORAGE_CART, cart);
    syncCartBadges();
    window.dispatchEvent(new CustomEvent('aknt:cart-updated', { detail: { cart } }));
  }

  function isInCart(workId) {
    return getCart().some((item) => item.id === workId);
  }

  function getWorkById(workId) {
    return ARTWORKS.find((item) => item.id === workId) || null;
  }

  function getCategoryBySlug(slug) {
    return CATEGORIES.find((c) => c.slug === slug) || null;
  }

  function addToCart(workId, { openDrawer = true, goToCheckout = false } = {}) {
    const work = getWorkById(workId);
    if (!work || work.price === null || work.price === undefined) {
      if (work) {
        window.location.href = `mailto:apriltsosie@hotmail.com?subject=${encodeURIComponent(`Price Inquiry: ${work.title}`)}`;
      }
      return false;
    }

    const cart = getCart();
    if (!cart.some((i) => i.id === work.id)) {
      cart.push({
        id: work.id,
        title: work.title,
        category: work.category,
        categoryLabel: work.categoryLabel,
        medium: work.medium,
        dimensions: work.dimensions,
        year: work.year,
        price: work.price,
        image: work.image
      });
      saveCart(cart);
      showToast(`Added "${work.title}" to your Collector Bag.`);
    } else {
      showToast(`"${work.title}" is already reserved in your Collector Bag.`);
    }

    if (goToCheckout) {
      window.location.href = '/checkout';
      return true;
    }

    if (openDrawer) {
      openCartDrawer();
    }
    return true;
  }

  function removeFromCart(workId) {
    const next = getCart().filter((item) => item.id !== workId);
    saveCart(next);
    renderCartDrawer();
    showToast('Removed artwork from Collector Bag.');
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartNote() {
    return loadStorage(STORAGE_NOTE, '');
  }

  function saveCartNote(note) {
    saveStorage(STORAGE_NOTE, note);
  }

  function saveOrder(order) {
    const orders = loadStorage(STORAGE_ORDERS, []);
    orders.unshift(order);
    saveStorage(STORAGE_ORDERS, orders);
    saveStorage('aknt_latest_order_id', order.orderId);
  }

  function getOrderById(orderId) {
    const orders = loadStorage(STORAGE_ORDERS, []);
    if (!orderId) return orders[0] || null;
    return orders.find((o) => o.orderId === orderId) || orders[0] || null;
  }

  /* ------------------------------------------------------------------------
     RENDER ARTWORK CARD (Reusable across Home, Shop, Category, Product Related)
     ------------------------------------------------------------------------ */
  function renderArtworkCard(work) {
    const inBag = isInCart(work.id);
    const hasPrice = work.price !== null && work.price !== undefined;
    const mailSub = encodeURIComponent(`Price Inquiry: ${work.title}`);
    return `
      <article class="artwork-card" data-work-id="${work.id}">
        <div class="artwork-card__media">
          <a href="/product?id=${encodeURIComponent(work.id)}" class="artwork-card__img-link" aria-label="View ${escapeHtml(work.title)}">
            <img src="${work.image}" alt="${escapeHtml(work.title)} — ${escapeHtml(work.medium)}" width="600" height="750" loading="lazy" />
          </a>
          <div class="artwork-card__tags">
            <span class="tag-pill tag-pill--original">1 / 1 Original</span>
            <a href="/category?cat=${encodeURIComponent(work.category)}" class="tag-pill tag-pill--category tag-pill--link">${escapeHtml(work.categoryLabel)}</a>
          </div>
          <a href="/product?id=${encodeURIComponent(work.id)}" class="artwork-card__quick">
            View Product Details &rarr;
          </a>
        </div>
        <div class="artwork-card__body">
          <h3 class="artwork-card__title">
            <a href="/product?id=${encodeURIComponent(work.id)}">${escapeHtml(work.title)}</a>
          </h3>
          <p class="artwork-card__meta">${escapeHtml(work.medium)} &middot; ${escapeHtml(work.dimensions)} &middot; ${escapeHtml(work.year)}</p>
          <p class="artwork-card__story">${escapeHtml(work.story)}</p>
          <div class="artwork-card__footer">
            <div class="artwork-card__price">
              ${hasPrice ? formatUSD(work.price) : '<span style="font-size:1.15rem;">Price on Request</span>'}
              <small>Non-Duplicated</small>
            </div>
            <div class="artwork-card__actions">
              ${
                hasPrice
                  ? `<button type="button" class="artwork-card__btn ${inBag ? 'in-bag' : ''}" data-add-cart="${work.id}">${inBag ? 'In Bag ✓' : 'Add to Cart'}</button>`
                  : `<a href="mailto:apriltsosie@hotmail.com?subject=${mailSub}" class="artwork-card__btn" style="display:inline-flex;align-items:center;">Inquire</a>`
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     SHARED DRAWERS, EMAIL LIST TAB & TOAST MOUNTING
     ------------------------------------------------------------------------ */
  function mountSharedOverlays() {
    if (document.getElementById('akntOverlaysRoot')) return;

    const root = document.createElement('div');
    root.id = 'akntOverlaysRoot';
    root.innerHTML = `
      <!-- Persistent Right-Edge "Add to Email List" Tab -->
      <button
        type="button"
        class="email-list-tab"
        id="emailListTab"
        aria-controls="emailDrawer"
        aria-expanded="false"
        aria-label="Add to Email List"
      >
        <span class="email-list-tab__diamond" aria-hidden="true"></span>
        <span class="email-list-tab__text">Add to Email List</span>
      </button>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer__backdrop" data-close-mobile></div>
        <div class="mobile-drawer__panel">
          <div class="mobile-drawer__head">
            <span class="mobile-drawer__brand">APRIL KRISTINE NONA TSOSIE</span>
            <button type="button" class="drawer-close" data-close-mobile aria-label="Close menu">&times;</button>
          </div>
          <nav aria-label="Mobile Navigation">
            <ul class="mobile-drawer__links">
              <li><a href="/" data-close-mobile>Home</a></li>
              <li><a href="/shop" data-close-mobile>Shop All Originals</a></li>
              <li><a href="/category?cat=manhattan" data-close-mobile>Shop by Category</a></li>
              <li><a href="/#commissions" data-close-mobile>Commissions</a></li>
              <li><a href="/#exhibitions" data-close-mobile>Exhibitions &amp; Journal</a></li>
              <li><a href="/#about" data-close-mobile>About the Artist</a></li>
              <li><a href="/cart" data-close-mobile>Collector Cart</a></li>
              <li><a href="/#contact" data-close-mobile>Contact</a></li>
            </ul>
          </nav>
          <div class="mobile-drawer__footer">
            <button type="button" class="btn btn--turquoise btn--full" data-open-email data-close-mobile>
              Add to Email List
            </button>
            <div class="mobile-drawer__direct">
              <a href="mailto:apriltsosie@hotmail.com">apriltsosie@hotmail.com</a>
              <a href="tel:+15055144702">(505) 514-4702</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Slide-Over Collector Bag Drawer -->
      <aside class="side-drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartDrawerTitle" hidden>
        <div class="side-drawer__backdrop" data-close-cart></div>
        <div class="side-drawer__panel">
          <div class="side-drawer__head">
            <div>
              <span class="eyebrow eyebrow--turquoise">Collector Acquisition</span>
              <h2 id="cartDrawerTitle">Your Collector Bag</h2>
            </div>
            <button type="button" class="drawer-close" data-close-cart aria-label="Close bag">&times;</button>
          </div>
          <div class="side-drawer__body" id="cartDrawerBody"></div>
          <div class="side-drawer__foot" id="cartDrawerFooter"></div>
        </div>
      </aside>

      <!-- Slide-Over "Add to Email List" Drawer -->
      <aside class="side-drawer" id="emailDrawer" role="dialog" aria-modal="true" aria-labelledby="emailDrawerTitle" hidden>
        <div class="side-drawer__backdrop" data-close-email></div>
        <div class="side-drawer__panel side-drawer__panel--email">
          <div class="side-drawer__head">
            <div>
              <span class="eyebrow eyebrow--turquoise">Collector’s Circle</span>
              <h2 id="emailDrawerTitle">Add to Email List</h2>
            </div>
            <button type="button" class="drawer-close" data-close-email aria-label="Close email list drawer">&times;</button>
          </div>
          <div class="side-drawer__body">
            <p class="email-drawer__lead">
              Receive private previews of new <strong>one-of-a-kind paintings</strong>, ceramic sculptures, and invitations to upcoming exhibitions by April Kristine Nona Tsosie.
            </p>
            <ul class="email-perks">
              <li>48-hour collector preview before works go public</li>
              <li>Current &amp; upcoming exhibition dates and opening receptions</li>
              <li>Seasonal commission availability notices</li>
            </ul>
            <form class="studio-form studio-form--dark" id="emailListForm" novalidate>
              <div class="form-group">
                <label for="subName">Your Name</label>
                <input type="text" id="subName" name="name" required placeholder="First &amp; Last Name" />
              </div>
              <div class="form-group">
                <label for="subEmail">Email Address <span aria-hidden="true">*</span></label>
                <input type="email" id="subEmail" name="email" required placeholder="you@example.com" />
              </div>
              <fieldset class="interest-fieldset">
                <legend>I’m most interested in:</legend>
                <label class="checkbox-field checkbox-field--dark">
                  <input type="checkbox" name="interest" value="Original Paintings" checked />
                  <span>Original 1/1 Paintings</span>
                </label>
                <label class="checkbox-field checkbox-field--dark">
                  <input type="checkbox" name="interest" value="Ceramic Sculptures" checked />
                  <span>Ceramic Sculptures</span>
                </label>
                <label class="checkbox-field checkbox-field--dark">
                  <input type="checkbox" name="interest" value="Exhibitions" checked />
                  <span>Exhibition Openings &amp; Events</span>
                </label>
                <label class="checkbox-field checkbox-field--dark">
                  <input type="checkbox" name="interest" value="Commissions" />
                  <span>Private Painting Commissions</span>
                </label>
              </fieldset>
              <button type="submit" class="btn btn--turquoise btn--full">Add Me to the Email List</button>
              <p class="email-privacy">No spam — only curated studio &amp; exhibition announcements.</p>
              <div class="form-feedback form-feedback--dark" id="emailListFeedback" role="status" aria-live="polite" hidden></div>
            </form>
          </div>
        </div>
      </aside>

      <!-- Toast -->
      <div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
    `;
    document.body.appendChild(root);
  }

  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function syncCartBadges() {
    const count = getCart().length;
    document.querySelectorAll('#cartCount, [data-cart-count]').forEach((el) => {
      el.textContent = String(count);
    });
  }

  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFooter');
    if (!body || !foot) return;

    const cart = getCart();
    if (cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <p>Your Collector Bag is currently empty. Explore April’s one-of-a-kind original paintings.</p>
          <a href="/shop" class="btn btn--turquoise" data-close-cart>Visit Shop Page</a>
        </div>
      `;
      foot.innerHTML = '';
      return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    body.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item">
            <a href="/product?id=${encodeURIComponent(item.id)}">
              <img src="${item.image}" alt="${escapeHtml(item.title)}" width="74" height="92" />
            </a>
            <div>
              <h3 class="cart-item__title">
                <a href="/product?id=${encodeURIComponent(item.id)}">${escapeHtml(item.title)}</a>
              </h3>
              <p class="cart-item__meta">${escapeHtml(item.categoryLabel)} &middot; ${escapeHtml(item.dimensions)}<br />Qty: 1 (1/1 Original)</p>
              <div class="cart-item__row">
                <span class="cart-item__price">${formatUSD(item.price)}</span>
                <button type="button" class="cart-item__remove" data-remove-cart="${item.id}">Remove</button>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    foot.innerHTML = `
      <div class="cart-summary-row">
        <span>Original Works (${cart.length})</span>
        <span>${formatUSD(subtotal)}</span>
      </div>
      <div class="cart-summary-row">
        <span>Insured Fine-Art Shipping</span>
        <span>Complimentary</span>
      </div>
      <div class="cart-summary-total">
        <span>Total</span>
        <span>${formatUSD(subtotal)}</span>
      </div>
      <div style="display:grid; gap:0.6rem;">
        <a href="/checkout" class="btn btn--turquoise btn--full">Proceed to Checkout &rarr;</a>
        <a href="/cart" class="btn btn--outline-light btn--full">View Full Cart Page</a>
      </div>
    `;
  }

  function lockBody(locked) {
    document.body.classList.toggle('no-scroll', locked);
  }

  function closeAllOverlays() {
    const cartDrawer = document.getElementById('cartDrawer');
    const emailDrawer = document.getElementById('emailDrawer');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const journalModal = document.getElementById('journalModal');
    const artworkModal = document.getElementById('artworkModal');

    if (cartDrawer) cartDrawer.hidden = true;
    if (emailDrawer) emailDrawer.hidden = true;
    if (journalModal) journalModal.hidden = true;
    if (artworkModal) artworkModal.hidden = true;
    if (mobileDrawer) {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }

    document.getElementById('openCartBtn')?.setAttribute('aria-expanded', 'false');
    document.getElementById('emailListTab')?.setAttribute('aria-expanded', 'false');
    document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.hidden = false;
      document.getElementById('openCartBtn')?.setAttribute('aria-expanded', 'true');
      lockBody(true);
    }
  }

  function openEmailDrawer() {
    closeAllOverlays();
    const drawer = document.getElementById('emailDrawer');
    if (drawer) {
      drawer.hidden = false;
      document.getElementById('emailListTab')?.setAttribute('aria-expanded', 'true');
      lockBody(true);
      setTimeout(() => document.getElementById('subName')?.focus(), 80);
    }
  }

  function openMobileMenu() {
    closeAllOverlays();
    const drawer = document.getElementById('mobileDrawer');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.getElementById('menuToggle')?.setAttribute('aria-expanded', 'true');
      lockBody(true);
    }
  }

  function initGlobalEvents() {
    mountSharedOverlays();
    syncCartBadges();

    const siteHeader = document.querySelector('.site-header');
    window.addEventListener(
      'scroll',
      () => {
        if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
      },
      { passive: true }
    );

    // Reveal animations
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('footerOpenCart')?.addEventListener('click', openCartDrawer);
    document.getElementById('headerEmailBtn')?.addEventListener('click', openEmailDrawer);
    document.getElementById('emailListTab')?.addEventListener('click', openEmailDrawer);
    document.getElementById('menuToggle')?.addEventListener('click', openMobileMenu);

    document.addEventListener('click', (event) => {
      const target = event.target.closest('button, a, [data-close-cart], [data-close-email], [data-close-mobile], [data-close-modal]');
      if (!target) return;

      if (target.dataset.addCart) {
        event.preventDefault();
        addToCart(target.dataset.addCart);
        return;
      }

      if (target.dataset.buyNow) {
        event.preventDefault();
        addToCart(target.dataset.buyNow, { openDrawer: false, goToCheckout: true });
        return;
      }

      if (target.dataset.removeCart) {
        removeFromCart(target.dataset.removeCart);
        return;
      }

      if (target.hasAttribute('data-open-email')) {
        event.preventDefault();
        openEmailDrawer();
        return;
      }

      if (
        target.hasAttribute('data-close-cart') ||
        target.hasAttribute('data-close-email') ||
        target.hasAttribute('data-close-mobile') ||
        target.hasAttribute('data-close-modal')
      ) {
        closeAllOverlays();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeAllOverlays();
    });

    const emailForm = document.getElementById('emailListForm');
    const emailFeedback = document.getElementById('emailListFeedback');
    emailForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('subName')?.value.trim();
      const email = document.getElementById('subEmail')?.value.trim();
      if (!name || !email || !email.includes('@')) {
        emailFeedback.hidden = false;
        emailFeedback.textContent = 'Please provide your name and a valid email address.';
        return;
      }
      const interests = Array.from(emailForm.querySelectorAll('input[name="interest"]:checked')).map((cb) => cb.value);
      saveStorage(STORAGE_EMAIL, { name, email, interests, joinedAt: new Date().toISOString() });
      emailFeedback.hidden = false;
      emailFeedback.innerHTML = `Welcome to the Collector’s Circle, <strong>${escapeHtml(name)}</strong>. <strong>${escapeHtml(email)}</strong> has been added to April’s email list.`;
      emailForm.reset();
      showToast('Added to April’s Email List!');
    });

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', initGlobalEvents);

  return {
    CATEGORIES,
    ARTWORKS,
    JOURNAL_POSTS,
    escapeHtml,
    formatUSD,
    getCart,
    saveCart,
    isInCart,
    getWorkById,
    getCategoryBySlug,
    addToCart,
    removeFromCart,
    clearCart,
    getCartNote,
    saveCartNote,
    saveOrder,
    getOrderById,
    renderArtworkCard,
    openCartDrawer,
    openEmailDrawer,
    closeAllOverlays,
    showToast,
    syncCartBadges
  };
})();
