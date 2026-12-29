import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { BRAND } from '../config/brand';
import { MENU_ITEMS, type DietaryType, type MenuCategoryId, type MenuItem } from '../data/menu';

export type ColorMode = 'day' | 'night';
export type FulfillmentMode = 'delivery' | 'pickup';
export type ActivePage = 'home' | 'menu' | 'tracking' | 'checkout';

export interface CustomerProfile {
  name: string;
  phone: string;
  email: string;
  defaultAddress: string;
  memberSince: string;
}

export interface CartItem {
  lineKey: string;
  itemId: string;
  name: string;
  imageUrl: string;
  dietary: DietaryType;
  variantLabel: string;
  unitPrice: number;
  spice?: string;
  addOns: { id: string; label: string; priceDelta: number }[];
  note?: string;
  quantity: number;
}

export interface PlacedOrder {
  id: string;
  createdAt: number;
  items: CartItem[];
  fulfillment: FulfillmentMode;
  customerName: string;
  customerPhone: string;
  address?: string;
  timeSlot: string;
  paymentMethod: string;
  couponCode: string | null;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  platformFee: number;
  total: number;
  stage: number; // 0: Placed, 1: Preparing, 2: On the Way / Ready, 3: Delivered / Picked Up
  channel: 'demo' | 'whatsapp';
}

export interface TableReservation {
  id: string;
  createdAt: number;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seating: 'Semi-Private Wooden Lattice Booth' | 'Standard AC Table';
  note?: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'success' | 'info' | 'danger';
}

interface StoreContextValue {
  // Day / Night Mode & Navigation
  colorMode: ColorMode;
  toggleColorMode: () => void;
  setColorMode: (mode: ColorMode) => void;
  activePage: ActivePage;
  setActivePage: (p: ActivePage) => void;

  // Customer Profile
  profile: CustomerProfile;
  updateProfile: (patch: Partial<CustomerProfile>) => void;

  // Menu filters & Global Pure Veg Toggle
  selectedCategory: MenuCategoryId;
  setSelectedCategory: (c: MenuCategoryId) => void;
  dietaryFilter: 'all' | DietaryType;
  setDietaryFilter: (d: 'all' | DietaryType) => void;
  pureVegOnly: boolean;
  togglePureVeg: () => void;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: (show: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  priceSort: 'featured' | 'price-asc' | 'price-desc';
  setPriceSort: (s: 'featured' | 'price-asc' | 'price-desc') => void;

  // Cart & Pricing
  cart: CartItem[];
  cartCount: number;
  addToCart: (payload: {
    item: MenuItem;
    variantLabel: string;
    unitPrice: number;
    spice?: string;
    addOns?: { id: string; label: string; priceDelta: number }[];
    note?: string;
    quantity?: number;
  }) => void;
  addComboToCart: (entries: { itemId: string; variantLabel?: string }[]) => void;
  reorderOrder: (orderId: string) => void;
  updateLineQty: (lineKey: string, delta: number) => void;
  removeLine: (lineKey: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  decrementItemDefault: (itemId: string) => void;

  fulfillment: FulfillmentMode;
  setFulfillment: (f: FulfillmentMode) => void;
  couponCode: string | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  totals: {
    subtotal: number;
    discountAmount: number;
    discountedSubtotal: number;
    deliveryFee: number;
    platformFee: number;
    total: number;
    amountForFreeDelivery: number;
  };

  // Favorites
  favorites: string[];
  toggleFavorite: (itemId: string) => void;

  // Orders & Reservations
  orders: PlacedOrder[];
  placeOrder: (details: {
    customerName: string;
    customerPhone: string;
    address?: string;
    timeSlot: string;
    paymentMethod: string;
    channel: 'demo' | 'whatsapp';
  }) => PlacedOrder;
  advanceOrderStage: (orderId: string) => void;
  setOrderStage: (orderId: string, stage: number) => void;
  activeTrackingOrderId: string | null;
  setActiveTrackingOrderId: (id: string | null) => void;
  confirmationOrderId: string | null;
  setConfirmationOrderId: (id: string | null) => void;

  reservations: TableReservation[];
  addReservation: (res: Omit<TableReservation, 'id' | 'createdAt'>) => TableReservation;

  // Modals / Drawers
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  activeDishId: string | null;
  setActiveDishId: (id: string | null) => void;
  reserveOpen: boolean;
  setReserveOpen: (open: boolean) => void;
  profileOpen: boolean;
  setProfileOpen: (open: boolean) => void;
  moreOpen: boolean;
  setMoreOpen: (open: boolean) => void;
  hamburgerOpen: boolean;
  setHamburgerOpen: (open: boolean) => void;
  lightboxImage: { src: string; title: string; caption: string } | null;
  setLightboxImage: (img: { src: string; title: string; caption: string } | null) => void;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (t: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  colorMode: 'dt_color_mode_v1',
  profile: 'dt_profile_v1',
  cart: 'dt_cart_v1',
  favorites: 'dt_favs_v1',
  orders: 'dt_orders_v1',
  reservations: 'dt_reservations_v1',
  coupon: 'dt_coupon_v1',
};

const DEFAULT_PROFILE: CustomerProfile = {
  name: 'Guest Diner',
  phone: '',
  email: '',
  defaultAddress: '',
  memberSince: '2026',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>(() =>
    readJson<ColorMode>(STORAGE_KEYS.colorMode, 'day')
  );
  const [profile, setProfile] = useState<CustomerProfile>(() => ({
    ...DEFAULT_PROFILE,
    ...readJson<Partial<CustomerProfile>>(STORAGE_KEYS.profile, {}),
  }));
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryType>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceSort, setPriceSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [cart, setCart] = useState<CartItem[]>(() => readJson<CartItem[]>(STORAGE_KEYS.cart, []));
  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.favorites, ['chicken-lolly-pop-6pc', 'paneer-chilly'])
  );
  const [orders, setOrders] = useState<PlacedOrder[]>(() =>
    readJson<PlacedOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [reservations, setReservations] = useState<TableReservation[]>(() =>
    readJson<TableReservation[]>(STORAGE_KEYS.reservations, [])
  );
  const [couponCode, setCouponCode] = useState<string | null>(() =>
    readJson<string | null>(STORAGE_KEYS.coupon, null)
  );
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('delivery');

  const [cartOpen, setCartOpen] = useState(false);
  const [activeDishId, setActiveDishId] = useState<string | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>(() => {
    const saved = readJson<PlacedOrder[]>(STORAGE_KEYS.orders, []);
    const active = saved.find((o) => o.stage < 3);
    return active?.id ?? null;
  });
  const [confirmationOrderId, setConfirmationOrderId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pureVegOnly = dietaryFilter === 'veg';

  // Sync Day / Night mode to <html data-mode="night">
  useEffect(() => {
    if (colorMode === 'night') {
      document.documentElement.setAttribute('data-mode', 'night');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#08120D');
    } else {
      document.documentElement.removeAttribute('data-mode');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0D2B1D');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.colorMode, JSON.stringify(colorMode));
    } catch {
      /* ignore */
    }
  }, [colorMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      /* ignore */
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      /* ignore */
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      /* ignore */
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      /* ignore */
    }
  }, [reservations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.coupon, JSON.stringify(couponCode));
    } catch {
      /* ignore */
    }
  }, [couponCode]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((t: Omit<ToastMessage, 'id'>) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { ...t, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3400);
  }, []);

  const setColorMode = useCallback(
    (mode: ColorMode) => {
      if (mode === colorMode) return;
      setColorModeState(mode);
      pushToast({
        message: mode === 'night' ? 'Night mode enabled' : 'Day mode enabled',
        tone: 'info',
      });
    },
    [colorMode, pushToast]
  );

  const toggleColorMode = useCallback(() => {
    const next: ColorMode = colorMode === 'day' ? 'night' : 'day';
    setColorModeState(next);
    pushToast({
      message: next === 'night' ? 'Night mode enabled' : 'Day mode enabled',
      tone: 'info',
    });
  }, [colorMode, pushToast]);

  const togglePureVeg = useCallback(() => {
    const nextVeg = dietaryFilter !== 'veg';
    setDietaryFilter(nextVeg ? 'veg' : 'all');
    if (nextVeg && selectedCategory === 'chinese-starters-non-veg') {
      setSelectedCategory('all');
    }
    pushToast({
      message: nextVeg ? 'Pure veg mode on — showing veg dishes only' : 'Showing veg and non-veg dishes',
      tone: nextVeg ? 'success' : 'info',
    });
  }, [dietaryFilter, selectedCategory, pushToast]);

  const updateProfile = useCallback(
    (patch: Partial<CustomerProfile>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
      pushToast({ message: 'Customer profile saved', tone: 'success' });
    },
    [pushToast]
  );

  const addToCart: StoreContextValue['addToCart'] = useCallback(
    ({ item, variantLabel, unitPrice, spice, addOns = [], note, quantity = 1 }) => {
      const addonKey = [...addOns]
        .map((a) => a.id)
        .sort()
        .join(',');
      const trimmedNote = (note || '').trim();
      const lineKey = `${item.id}__${variantLabel}__${spice || 'default'}__${addonKey}__${trimmedNote}`;
      const addonExtra = addOns.reduce((sum, a) => sum + a.priceDelta, 0);

      setCart((prev) => {
        const existing = prev.find((l) => l.lineKey === lineKey);
        if (existing) {
          return prev.map((l) =>
            l.lineKey === lineKey ? { ...l, quantity: l.quantity + quantity } : l
          );
        }
        return [
          ...prev,
          {
            lineKey,
            itemId: item.id,
            name: item.name,
            imageUrl: item.imageUrl,
            dietary: item.dietary,
            variantLabel,
            unitPrice: unitPrice + addonExtra,
            spice,
            addOns,
            note: trimmedNote || undefined,
            quantity,
          },
        ];
      });

      pushToast({
        message: `Added ${item.name} (${variantLabel})`,
        actionLabel: 'View cart',
        onAction: () => setCartOpen(true),
        tone: 'success',
      });
    },
    [pushToast]
  );

  const addComboToCart: StoreContextValue['addComboToCart'] = useCallback(
    (entries) => {
      const additions: CartItem[] = [];
      for (const entry of entries) {
        const item = MENU_ITEMS.find((m) => m.id === entry.itemId);
        if (!item || !item.priceVerified) continue;
        const variant =
          (entry.variantLabel
            ? item.variants.find((v) => v.label.toLowerCase() === entry.variantLabel!.toLowerCase())
            : item.variants[0]) || item.variants[0];
        if (!variant || variant.price === null) continue;
        const spice = item.spiceOptions?.[1] || item.spiceOptions?.[0];
        const lineKey = `${item.id}__${variant.label}__${spice || 'default'}____`;
        additions.push({
          lineKey,
          itemId: item.id,
          name: item.name,
          imageUrl: item.imageUrl,
          dietary: item.dietary,
          variantLabel: variant.label,
          unitPrice: variant.price,
          spice,
          addOns: [],
          quantity: 1,
        });
      }

      if (additions.length === 0) return;

      setCart((prev) => {
        const next = [...prev];
        for (const add of additions) {
          const idx = next.findIndex((l) => l.lineKey === add.lineKey);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + add.quantity };
          } else {
            next.push(add);
          }
        }
        return next;
      });

      pushToast({
        message: `Added combo (${additions.length} verified ${additions.length === 1 ? 'dish' : 'dishes'})`,
        actionLabel: 'View cart',
        onAction: () => setCartOpen(true),
        tone: 'success',
      });
    },
    [pushToast]
  );

  const reorderOrder = useCallback(
    (orderId: string) => {
      const target = orders.find((o) => o.id === orderId);
      if (!target || target.items.length === 0) return;

      setCart((prev) => {
        const next = [...prev];
        for (const line of target.items) {
          const idx = next.findIndex((l) => l.lineKey === line.lineKey);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + line.quantity };
          } else {
            next.push({ ...line, addOns: [...line.addOns] });
          }
        }
        return next;
      });

      const totalQty = target.items.reduce((s, l) => s + l.quantity, 0);
      setProfileOpen(false);
      setCartOpen(true);
      pushToast({
        message: `Reordered ${target.id} (${totalQty} ${totalQty === 1 ? 'item' : 'items'} added)`,
        tone: 'success',
      });
    },
    [orders, pushToast]
  );

  const updateLineQty = useCallback((lineKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.lineKey === lineKey ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0)
    );
  }, []);

  const removeLine = useCallback((lineKey: string) => {
    setCart((prev) => prev.filter((l) => l.lineKey !== lineKey));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode(null);
  }, []);

  const getItemQuantity = useCallback(
    (itemId: string) => cart.filter((l) => l.itemId === itemId).reduce((s, l) => s + l.quantity, 0),
    [cart]
  );

  const decrementItemDefault = useCallback((itemId: string) => {
    setCart((prev) => {
      const idx = [...prev].reverse().findIndex((l) => l.itemId === itemId);
      if (idx === -1) return prev;
      const realIdx = prev.length - 1 - idx;
      const target = prev[realIdx];
      if (target.quantity <= 1) {
        return prev.filter((_, i) => i !== realIdx);
      }
      return prev.map((l, i) => (i === realIdx ? { ...l, quantity: l.quantity - 1 } : l));
    });
  }, []);

  const toggleFavorite = useCallback(
    (itemId: string) => {
      const exists = favorites.includes(itemId);
      const item = MENU_ITEMS.find((m) => m.id === itemId);
      setFavorites((prev) => (exists ? prev.filter((id) => id !== itemId) : [...prev, itemId]));
      pushToast({
        message: exists
          ? `Removed ${item?.name || 'dish'} from favorites`
          : `Saved ${item?.name || 'dish'} to favorites`,
        tone: 'info',
      });
    },
    [favorites, pushToast]
  );

  const applyCoupon = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) return { ok: false, message: 'Enter a promo code (try SAVE20 or FIRST50)' };
      const match = BRAND.coupons.find((c) => c.code === normalized);
      if (!match) {
        return { ok: false, message: `Code "${normalized}" is invalid — try SAVE20 or FIRST50` };
      }
      setCouponCode(match.code);
      pushToast({ message: `Coupon ${match.code} applied`, tone: 'success' });
      return { ok: true, message: `${match.label} applied` };
    },
    [pushToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    pushToast({ message: 'Promo code removed', tone: 'info' });
  }, [pushToast]);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
    const activeCoupon = BRAND.coupons.find((c) => c.code === couponCode);
    const rawDiscount = activeCoupon ? Math.round((subtotal * activeCoupon.value) / 100) : 0;
    const discountAmount = activeCoupon ? Math.min(rawDiscount, activeCoupon.maxDiscount, subtotal) : 0;
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const deliveryFee =
      cart.length === 0 || fulfillment === 'pickup' || discountedSubtotal >= BRAND.freeDeliveryThreshold
        ? 0
        : BRAND.deliveryFee;
    const platformFee = cart.length === 0 ? 0 : BRAND.platformFee;
    const total = discountedSubtotal + deliveryFee + platformFee;
    const amountForFreeDelivery =
      fulfillment === 'pickup' ? 0 : Math.max(0, BRAND.freeDeliveryThreshold - discountedSubtotal);

    return {
      subtotal,
      discountAmount,
      discountedSubtotal,
      deliveryFee,
      platformFee,
      total,
      amountForFreeDelivery,
    };
  }, [cart, couponCode, fulfillment]);

  const cartCount = useMemo(() => cart.reduce((sum, l) => sum + l.quantity, 0), [cart]);

  const placeOrder: StoreContextValue['placeOrder'] = useCallback(
    ({ customerName, customerPhone, address, timeSlot, paymentMethod, channel }) => {
      const orderId = `DT-${Math.floor(1000 + Math.random() * 8999)}`;
      const newOrder: PlacedOrder = {
        id: orderId,
        createdAt: Date.now(),
        items: [...cart],
        fulfillment,
        customerName,
        customerPhone,
        address,
        timeSlot,
        paymentMethod,
        couponCode,
        subtotal: totals.subtotal,
        discountAmount: totals.discountAmount,
        deliveryFee: totals.deliveryFee,
        platformFee: totals.platformFee,
        total: totals.total,
        stage: 0,
        channel,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setConfirmationOrderId(orderId);
      setActiveTrackingOrderId(orderId);
      setCart([]);
      setCouponCode(null);
      return newOrder;
    },
    [cart, couponCode, fulfillment, totals]
  );

  const advanceOrderStage = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, stage: Math.min(3, o.stage + 1) } : o))
    );
  }, []);

  const setOrderStage = useCallback((orderId: string, stage: number) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, stage: Math.max(0, Math.min(3, stage)) } : o))
    );
  }, []);

  const addReservation: StoreContextValue['addReservation'] = useCallback(
    (res) => {
      const entry: TableReservation = {
        ...res,
        id: `RES-${Math.floor(1000 + Math.random() * 8999)}`,
        createdAt: Date.now(),
      };
      setReservations((prev) => [entry, ...prev]);
      pushToast({ message: `Table request ${entry.id} saved`, tone: 'success' });
      return entry;
    },
    [pushToast]
  );

  const value: StoreContextValue = {
    colorMode,
    toggleColorMode,
    setColorMode,
    activePage,
    setActivePage,
    profile,
    updateProfile,
    selectedCategory,
    setSelectedCategory,
    dietaryFilter,
    setDietaryFilter,
    pureVegOnly,
    togglePureVeg,
    showFavoritesOnly,
    setShowFavoritesOnly,
    searchQuery,
    setSearchQuery,
    priceSort,
    setPriceSort,
    cart,
    cartCount,
    addToCart,
    addComboToCart,
    reorderOrder,
    updateLineQty,
    removeLine,
    clearCart,
    getItemQuantity,
    decrementItemDefault,
    fulfillment,
    setFulfillment,
    couponCode,
    applyCoupon,
    removeCoupon,
    totals,
    favorites,
    toggleFavorite,
    orders,
    placeOrder,
    advanceOrderStage,
    setOrderStage,
    activeTrackingOrderId,
    setActiveTrackingOrderId,
    confirmationOrderId,
    setConfirmationOrderId,
    reservations,
    addReservation,
    cartOpen,
    setCartOpen,
    activeDishId,
    setActiveDishId,
    reserveOpen,
    setReserveOpen,
    profileOpen,
    setProfileOpen,
    moreOpen,
    setMoreOpen,
    hamburgerOpen,
    setHamburgerOpen,
    lightboxImage,
    setLightboxImage,
    toasts,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
