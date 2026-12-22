'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ARTWORKS as FALLBACK_ARTWORKS, CATEGORIES as FALLBACK_CATEGORIES, type Artwork, type CategoryInfo } from '@/data/catalog';

export interface CartItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  medium: string;
  dimensions: string;
  year: string;
  price: number;
  image: string;
}

export interface OrderRecord {
  orderId: string;
  receiptToken?: string;
  createdAt: string;
  collectorName: string;
  collectorEmail: string;
  collectorPhone: string;
  deliveryMethod: string;
  address: string;
  paymentMethod: string;
  paymentStatus?: string;
  note: string;
  items: CartItem[];
  total: number;
}

interface StoreContextValue {
  artworks: Artwork[];
  categories: CategoryInfo[];
  cart: CartItem[];
  cartNote: string;
  orders: OrderRecord[];
  toastMessage: string | null;
  cartDrawerOpen: boolean;
  emailDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  refreshCatalog: () => Promise<void>;
  setCartNote: (note: string) => void;
  isInCart: (id: string) => boolean;
  addToCart: (workId: string, opts?: { openDrawer?: boolean; workOverride?: Artwork }) => boolean;
  removeFromCart: (workId: string) => void;
  clearCart: () => void;
  placeOrder: (
    orderData: Omit<OrderRecord, 'orderId' | 'createdAt' | 'items' | 'total'>
  ) => Promise<{ ok: true; order: OrderRecord } | { ok: false; error: string }>;
  getOrderById: (orderId: string | null | undefined) => OrderRecord | null;
  fetchOrderReceipt: (orderId: string, token: string | null) => Promise<OrderRecord | null>;
  openCartDrawer: () => void;
  openEmailDrawer: () => void;
  openMobileMenu: () => void;
  closeAllOverlays: () => void;
  showToast: (msg: string) => void;
  saveSubscriber: (name: string, email: string, interests: string[], source?: string) => Promise<{ ok: boolean; error?: string }>;
}

const STORAGE_CART = 'aknt_collector_bag_v2';
const STORAGE_ORDERS = 'aknt_orders_v1';
const STORAGE_NOTE = 'aknt_cart_note_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [artworks, setArtworks] = useState<Artwork[]>(FALLBACK_ARTWORKS);
  const [categories, setCategories] = useState<CategoryInfo[]>(FALLBACK_CATEGORIES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartNote, setCartNoteState] = useState<string>('');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [emailDrawerOpen, setEmailDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const refreshCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/artworks', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.artworks) && data.artworks.length > 0) {
        setArtworks(data.artworks);
      }
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        setCategories(data.categories);
      }
    } catch {
      // Keep fallback data if offline
    }
  }, []);

  useEffect(() => {
    setCart(readJSON<CartItem[]>(STORAGE_CART, []));
    setCartNoteState(readJSON<string>(STORAGE_NOTE, ''));
    setOrders(readJSON<OrderRecord[]>(STORAGE_ORDERS, []));
    setHydrated(true);
    refreshCatalog();
  }, [refreshCatalog]);

  useEffect(() => {
    if (!hydrated) return;
    writeJSON(STORAGE_CART, cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeJSON(STORAGE_NOTE, cartNote);
  }, [cartNote, hydrated]);

  useEffect(() => {
    const locked = cartDrawerOpen || emailDrawerOpen || mobileMenuOpen;
    document.body.classList.toggle('no-scroll', locked);
  }, [cartDrawerOpen, emailDrawerOpen, mobileMenuOpen]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const closeAllOverlays = useCallback(() => {
    setCartDrawerOpen(false);
    setEmailDrawerOpen(false);
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAllOverlays();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeAllOverlays]);

  const openCartDrawer = useCallback(() => {
    closeAllOverlays();
    setCartDrawerOpen(true);
  }, [closeAllOverlays]);

  const openEmailDrawer = useCallback(() => {
    closeAllOverlays();
    setEmailDrawerOpen(true);
  }, [closeAllOverlays]);

  const openMobileMenu = useCallback(() => {
    closeAllOverlays();
    setMobileMenuOpen(true);
  }, [closeAllOverlays]);

  const isInCart = useCallback(
    (id: string) => cart.some((item) => item.id === id),
    [cart]
  );

  const addToCart = useCallback(
    (workId: string, opts?: { openDrawer?: boolean; workOverride?: Artwork }) => {
      const work = opts?.workOverride || artworks.find((a) => a.id === workId);
      if (!work) return false;

      if (work.status && work.status !== 'available') {
        showToast(`"${work.title}" is currently ${work.status}.`);
        return false;
      }

      if (work.price === null) {
        if (typeof window !== 'undefined') {
          window.location.href = `mailto:apriltsosie@hotmail.com?subject=${encodeURIComponent(
            `Price Inquiry: ${work.title}`
          )}`;
        }
        return false;
      }

      const already = cart.some((i) => i.id === work.id);
      if (!already) {
        setCart((prev) => {
          if (prev.some((i) => i.id === work.id)) return prev;
          return [
            ...prev,
            {
              id: work.id,
              title: work.title,
              category: work.category,
              categoryLabel: work.categoryLabel,
              medium: work.medium,
              dimensions: work.dimensions,
              year: work.year,
              price: work.price as number,
              image: work.image
            }
          ];
        });
      }

      showToast(
        already
          ? `"${work.title}" is already reserved in your Collector Bag.`
          : `Added "${work.title}" to your Collector Bag.`
      );

      if (opts?.openDrawer !== false) {
        closeAllOverlays();
        setCartDrawerOpen(true);
      }
      return true;
    },
    [artworks, cart, closeAllOverlays, showToast]
  );

  const removeFromCart = useCallback(
    (workId: string) => {
      setCart((prev) => prev.filter((item) => item.id !== workId));
      showToast('Removed artwork from Collector Bag.');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const setCartNote = useCallback((note: string) => {
    setCartNoteState(note);
  }, []);

  const placeOrder = useCallback(
    async (
      orderData: Omit<OrderRecord, 'orderId' | 'createdAt' | 'items' | 'total'>
    ): Promise<{ ok: true; order: OrderRecord } | { ok: false; error: string }> => {
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...orderData,
            artworkIds: cart.map((i) => i.id)
          })
        });
        const data = await res.json();

        if (!res.ok || !data.order) {
          await refreshCatalog();
          return { ok: false, error: data.error || 'Could not complete acquisition.' };
        }

        const created: OrderRecord = data.order;
        setOrders((prev) => {
          const updated = [created, ...prev];
          writeJSON(STORAGE_ORDERS, updated);
          return updated;
        });
        setCart([]);
        setCartNoteState('');
        writeJSON(STORAGE_CART, []);
        writeJSON(STORAGE_NOTE, '');
        await refreshCatalog();
        return { ok: true, order: created };
      } catch {
        return { ok: false, error: 'Network error while submitting your order.' };
      }
    },
    [cart, refreshCatalog]
  );

  const getOrderById = useCallback(
    (orderId: string | null | undefined) => {
      const list = orders.length ? orders : readJSON<OrderRecord[]>(STORAGE_ORDERS, []);
      if (!orderId) return list[0] || null;
      return list.find((o) => o.orderId === orderId) || list[0] || null;
    },
    [orders]
  );

  const fetchOrderReceipt = useCallback(
    async (orderId: string, token: string | null): Promise<OrderRecord | null> => {
      if (token) {
        try {
          const res = await fetch(
            `/api/orders/${encodeURIComponent(orderId)}?token=${encodeURIComponent(token)}`,
            { cache: 'no-store' }
          );
          if (res.ok) {
            const data = await res.json();
            if (data.order) return data.order;
          }
        } catch {
          // Fall back to local cache if offline
        }
      }
      return getOrderById(orderId);
    },
    [getOrderById]
  );

  const saveSubscriber = useCallback(
    async (name: string, email: string, interests: string[], source = 'email_list_drawer') => {
      try {
        const res = await fetch('/api/subscribers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, interests, source })
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data.error || 'Could not subscribe' };
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error' };
      }
    },
    []
  );

  return (
    <StoreContext.Provider
      value={{
        artworks,
        categories,
        cart,
        cartNote,
        orders,
        toastMessage,
        cartDrawerOpen,
        emailDrawerOpen,
        mobileMenuOpen,
        refreshCatalog,
        setCartNote,
        isInCart,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
        getOrderById,
        fetchOrderReceipt,
        openCartDrawer,
        openEmailDrawer,
        openMobileMenu,
        closeAllOverlays,
        showToast,
        saveSubscriber
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
