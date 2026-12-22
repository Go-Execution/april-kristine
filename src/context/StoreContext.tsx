'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ARTWORKS, type Artwork } from '@/data/catalog';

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
  createdAt: string;
  collectorName: string;
  collectorEmail: string;
  collectorPhone: string;
  deliveryMethod: string;
  address: string;
  paymentMethod: string;
  note: string;
  items: CartItem[];
  total: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartNote: string;
  orders: OrderRecord[];
  toastMessage: string | null;
  cartDrawerOpen: boolean;
  emailDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  setCartNote: (note: string) => void;
  isInCart: (id: string) => boolean;
  addToCart: (workId: string, opts?: { openDrawer?: boolean }) => boolean;
  removeFromCart: (workId: string) => void;
  clearCart: () => void;
  placeOrder: (orderData: Omit<OrderRecord, 'orderId' | 'createdAt' | 'items' | 'total'>) => OrderRecord;
  getOrderById: (orderId: string | null | undefined) => OrderRecord | null;
  openCartDrawer: () => void;
  openEmailDrawer: () => void;
  openMobileMenu: () => void;
  closeAllOverlays: () => void;
  showToast: (msg: string) => void;
  saveSubscriber: (name: string, email: string, interests: string[]) => void;
}

const STORAGE_CART = 'aknt_collector_bag_v2';
const STORAGE_ORDERS = 'aknt_orders_v1';
const STORAGE_NOTE = 'aknt_cart_note_v1';
const STORAGE_EMAIL = 'aknt_email_subscribed_v1';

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
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartNote, setCartNoteState] = useState<string>('');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [emailDrawerOpen, setEmailDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setCart(readJSON<CartItem[]>(STORAGE_CART, []));
    setCartNoteState(readJSON<string>(STORAGE_NOTE, ''));
    setOrders(readJSON<OrderRecord[]>(STORAGE_ORDERS, []));
    setHydrated(true);
  }, []);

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
    const t = window.setTimeout(() => setToastMessage(null), 3400);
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
    (workId: string, opts?: { openDrawer?: boolean }) => {
      const work: Artwork | undefined = ARTWORKS.find((a) => a.id === workId);
      if (!work || work.price === null) {
        if (work && typeof window !== 'undefined') {
          window.location.href = `mailto:apriltsosie@hotmail.com?subject=${encodeURIComponent(
            `Price Inquiry: ${work.title}`
          )}`;
        }
        return false;
      }

      setCart((prev) => {
        if (prev.some((i) => i.id === work.id)) {
          return prev;
        }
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

      showToast(
        cart.some((i) => i.id === work.id)
          ? `"${work.title}" is already reserved in your Collector Bag.`
          : `Added "${work.title}" to your Collector Bag.`
      );

      if (opts?.openDrawer !== false) {
        closeAllOverlays();
        setCartDrawerOpen(true);
      }
      return true;
    },
    [cart, closeAllOverlays, showToast]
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
    (orderData: Omit<OrderRecord, 'orderId' | 'createdAt' | 'items' | 'total'>) => {
      const orderId = 'AKNT-' + Math.floor(100000 + Math.random() * 900000);
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      const newOrder: OrderRecord = {
        ...orderData,
        orderId,
        createdAt: new Date().toISOString(),
        items: [...cart],
        total
      };
      setOrders((prev) => {
        const updated = [newOrder, ...prev];
        writeJSON(STORAGE_ORDERS, updated);
        return updated;
      });
      setCart([]);
      setCartNoteState('');
      writeJSON(STORAGE_CART, []);
      writeJSON(STORAGE_NOTE, '');
      return newOrder;
    },
    [cart]
  );

  const getOrderById = useCallback(
    (orderId: string | null | undefined) => {
      const list = orders.length ? orders : readJSON<OrderRecord[]>(STORAGE_ORDERS, []);
      if (!orderId) return list[0] || null;
      return list.find((o) => o.orderId === orderId) || list[0] || null;
    },
    [orders]
  );

  const saveSubscriber = useCallback((name: string, email: string, interests: string[]) => {
    writeJSON(STORAGE_EMAIL, { name, email, interests, joinedAt: new Date().toISOString() });
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartNote,
        orders,
        toastMessage,
        cartDrawerOpen,
        emailDrawerOpen,
        mobileMenuOpen,
        setCartNote,
        isInCart,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
        getOrderById,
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
