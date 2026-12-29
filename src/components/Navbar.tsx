import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Menu,
  UserRound,
  ShoppingBag,
  ShoppingCart,
  Home,
  Utensils,
  CalendarDays,
  MoreHorizontal,
  Phone,
  MapPin,
  X,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import { BRAND, getLiveOpenStatus } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { BrandMark } from './BrandMark';
import { SmartSearchBar } from './SmartSearchBar';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const {
    pureVegOnly,
    togglePureVeg,
    profile,
    cartCount,
    totals,
    cartOpen,
    setCartOpen,
    setReserveOpen,
    setProfileOpen,
    setMoreOpen,
    hamburgerOpen,
    setHamburgerOpen,
    activePage,
    setActivePage,
    activeTrackingOrderId,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [status, setStatus] = useState(() => getLiveOpenStatus());

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => setStatus(getLiveOpenStatus()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (cartCount === 0) return;
    setCartBump(true);
    const t = window.setTimeout(() => setCartBump(false), 320);
    return () => window.clearTimeout(t);
  }, [cartCount]);

  const hasSavedName = profile.name && profile.name !== 'Guest Diner';
  const initials = hasSavedName
    ? profile.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  const navLinks = [
    {
      label: 'Home',
      active: activePage === 'home',
      action: () => {
        setActivePage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    { label: 'Menu', active: false, action: () => onNavigateSection('menu-section') },
    { label: 'Ambiance', active: false, action: () => onNavigateSection('ambiance-section') },
    { label: 'Reviews', active: false, action: () => onNavigateSection('reviews-section') },
    { label: 'Location', active: false, action: () => onNavigateSection('location-section') },
  ];

  return (
    <>
      {/* Subtle Terracotta-to-Brass Hairline Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none"
        style={{
          scaleX: smoothProgress,
          background:
            'linear-gradient(90deg, var(--brand-crimson, #A32920), var(--brand-saffron, #D45D1E), var(--accent-gold, #C48B28))',
        }}
      />

      {/* Sticky Top Header (No Cart icon here — lives as floating bottom-center Cart pill when items > 0) */}
      <header
        className="sticky top-0 z-40 h-16 transition-[background-color,border-color] duration-200 border-b"
        style={{
          backgroundColor: scrolled ? 'var(--surface-nav-glass)' : 'var(--surface-canvas)',
          backdropFilter: scrolled ? 'blur(14px) saturate(140%)' : 'none',
          borderColor: scrolled ? 'var(--border-hairline)' : 'transparent',
        }}
      >
        <div className="max-w-[1320px] mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Mobile Hamburger + BrandMark */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setHamburgerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-9 h-9 -ml-1 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
              style={{ color: 'var(--text-primary)' }}
            >
              <Menu className="w-[18px] h-[18px]" strokeWidth={1.65} />
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left cursor-pointer shrink-0"
              aria-label="Desi Tadka home"
            >
              <BrandMark compact={scrolled} showHindi />
            </button>
          </div>

          {/* Center: Desktop Nav Links + Interactive Fuzzy Search Bar */}
          <div className="hidden lg:flex items-center gap-5 flex-1 justify-center max-w-[660px] min-w-0">
            <nav className="flex items-center gap-5 shrink-0" aria-label="Primary">
              {navLinks.slice(0, 4).map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className="relative py-1 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    color: link.active ? 'var(--brand-primary-text)' : 'var(--text-secondary)',
                    fontWeight: link.active ? 600 : 500,
                  }}
                >
                  {link.label}
                  {link.active && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--brand-crimson, #A32920)' }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              ))}
              {activeTrackingOrderId && (
                <button
                  type="button"
                  onClick={() => setActivePage('tracking')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap cursor-pointer border"
                  style={{
                    backgroundColor: 'var(--accent-gold-soft)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--accent-gold-text)',
                  }}
                >
                  <span
                    className="relative w-1.5 h-1.5 rounded-full live-pulse"
                    style={{ backgroundColor: 'var(--status-success)' }}
                  />
                  Track
                </button>
              )}
            </nav>

            <div className="flex-1 min-w-[200px] max-w-[300px]">
              <SmartSearchBar onNavigateMenu={() => onNavigateSection('menu-section')} />
            </div>
          </div>

          {/* Right: Pure Veg Switch, Customer Profile Avatar, Brass Order Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={pureVegOnly}
              aria-label={pureVegOnly ? 'Pure Veg mode on, show all dishes' : 'Show Pure Veg dishes only'}
              onClick={togglePureVeg}
              className="inline-flex items-center gap-1.5 sm:gap-2 h-9 pl-2 pr-1.5 sm:pl-2.5 sm:pr-2 rounded-full border transition-colors cursor-pointer shrink-0 active:scale-[0.98]"
              style={{
                backgroundColor: pureVegOnly ? 'rgba(21, 115, 71, 0.12)' : 'var(--surface-card)',
                borderColor: pureVegOnly ? '#157347' : 'var(--border-hairline)',
              }}
              title={pureVegOnly ? 'Showing Veg dishes only' : 'Show Pure Veg dishes only'}
            >
              <span
                className="w-3.5 h-3.5 rounded-[3px] border-[1.5px] flex items-center justify-center shrink-0"
                style={{
                  borderColor: pureVegOnly ? '#157347' : 'var(--text-muted)',
                  backgroundColor: pureVegOnly ? '#FFFFFF' : 'transparent',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: pureVegOnly ? '#157347' : 'var(--text-muted)' }}
                />
              </span>
              <span
                className="hidden sm:inline xl:hidden text-[12px] font-medium whitespace-nowrap"
                style={{ color: pureVegOnly ? 'var(--brand-primary-text)' : 'var(--text-primary)' }}
              >
                Veg
              </span>
              <span
                className="hidden xl:inline text-[12px] font-medium whitespace-nowrap"
                style={{ color: pureVegOnly ? 'var(--brand-primary-text)' : 'var(--text-primary)' }}
              >
                Pure Veg
              </span>
              <span
                className="relative w-8 h-[18px] rounded-full transition-colors duration-200 flex items-center p-[2px]"
                style={{ backgroundColor: pureVegOnly ? '#157347' : 'var(--border-input)' }}
              >
                <motion.span
                  layout
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="w-3.5 h-3.5 rounded-full bg-white shadow-xs"
                  style={{ marginLeft: pureVegOnly ? '14px' : '0px' }}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              aria-label="Open customer profile, Day or Night mode, and orders"
              className="relative w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer shrink-0 hover:border-[var(--accent-gold)]"
              style={{
                borderColor: hasSavedName ? 'var(--accent-gold)' : 'var(--border-hairline)',
                backgroundColor: hasSavedName ? 'var(--accent-gold-soft)' : 'var(--surface-card)',
                color: hasSavedName ? 'var(--accent-gold-text)' : 'var(--text-primary)',
              }}
            >
              {hasSavedName ? (
                <span className="text-[11px] font-semibold tabular-nums">{initials}</span>
              ) : (
                <UserRound className="w-4 h-4" strokeWidth={1.65} />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection('menu-section')}
              className="hidden sm:inline-flex items-center justify-center h-9 px-5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-[transform,opacity] active:scale-[0.98] hover:opacity-92 cursor-pointer"
              style={{
                background: 'var(--grad-cta-gold)',
                color: 'var(--on-accent)',
              }}
            >
              Order
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Interactive Fuzzy Search Bar Strip */}
      {activePage === 'home' && (
        <div
          className="lg:hidden px-3.5 sm:px-6 pt-2 pb-2"
          style={{ backgroundColor: 'var(--surface-canvas)' }}
        >
          <div className="flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <SmartSearchBar compact onNavigateMenu={() => onNavigateSection('menu-section')} />
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('menu-section')}
              aria-label="Jump to menu filters"
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer active:scale-[0.97] transition-transform"
              style={{
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--on-primary)',
              }}
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.65} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Hamburger Slide-In Drawer */}
      <AnimatePresence>
        {hamburgerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 bg-[#050D09]/65 backdrop-blur-xs"
              onClick={() => setHamburgerOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[300px] max-w-[86vw] h-full flex flex-col p-5 shadow-2xl"
              style={{ backgroundColor: 'var(--surface-card)' }}
              aria-label="Mobile menu drawer"
            >
              <div
                className="flex items-center justify-between pb-4 border-b"
                style={{ borderColor: 'var(--border-divider)' }}
              >
                <BrandMark compact showHindi />
                <button
                  type="button"
                  onClick={() => setHamburgerOpen(false)}
                  aria-label="Close drawer"
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:opacity-85"
                  style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--text-primary)' }}
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setHamburgerOpen(false);
                  setProfileOpen(true);
                }}
                className="mt-4 w-full p-3 rounded-2xl border flex items-center gap-3 text-left cursor-pointer transition-colors hover:border-[var(--accent-gold)]"
                style={{
                  backgroundColor: 'var(--surface-canvas)',
                  borderColor: 'var(--border-card)',
                }}
              >
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-semibold text-[13px]"
                  style={{
                    backgroundColor: 'var(--brand-primary)',
                    color: 'var(--accent-gold-bright)',
                  }}
                >
                  {hasSavedName ? initials : <UserRound className="w-4 h-4" strokeWidth={1.65} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {profile.name}
                  </p>
                  <p className="text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                    Profile, orders and display mode
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.65} style={{ color: 'var(--text-muted)' }} />
              </button>

              <div
                className="mt-3 px-3 py-2.5 rounded-xl border flex items-center justify-between"
                style={{
                  backgroundColor: 'var(--surface-canvas)',
                  borderColor: 'var(--border-card)',
                }}
              >
                <div className="flex items-center gap-2 text-[12px] font-medium">
                  <span
                    className={`relative w-2 h-2 rounded-full ${status.isOpen ? 'live-pulse' : ''}`}
                    style={{
                      backgroundColor: status.isOpen ? 'var(--status-success)' : 'var(--status-danger)',
                    }}
                  />
                  <span style={{ color: 'var(--text-primary)' }}>{status.label}</span>
                </div>
                <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                  {status.detail}
                </span>
              </div>

              <nav className="mt-5 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => {
                      setHamburgerOpen(false);
                      link.action();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-[15px] font-medium transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setHamburgerOpen(false);
                    setReserveOpen(true);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-[15px] font-medium transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
                  style={{ color: 'var(--brand-crimson, #A32920)' }}
                >
                  Book a private booth
                </button>
              </nav>

              <div
                className="mt-auto pt-4 border-t grid grid-cols-2 gap-2.5 pb-safe"
                style={{ borderColor: 'var(--border-divider)' }}
              >
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="h-11 rounded-xl flex items-center justify-center gap-1.5 text-[13px] font-medium"
                  style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                >
                  <Phone className="w-4 h-4" strokeWidth={1.65} /> Call
                </a>
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 rounded-xl border flex items-center justify-center gap-1.5 text-[13px] font-medium"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--surface-canvas)',
                  }}
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.65} /> Map
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Center Cart Pill (Desktop & Mobile when cart has items) */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && activePage === 'home' && (
          <motion.div
            initial={{ y: 28, opacity: 0, scale: 0.96 }}
            animate={{
              y: 0,
              opacity: 1,
              scale: cartBump ? [1, 1.04, 1] : 1,
            }}
            exit={{ y: 28, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[94px] md:bottom-6 left-1/2 -translate-x-1/2 z-40"
          >
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart: ${cartCount} items, total ₹${totals.total}`}
              className="group h-12 sm:h-[52px] pl-2.5 pr-4 sm:pl-3 sm:pr-5 rounded-full flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform whitespace-nowrap border"
              style={{
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--on-primary)',
                borderColor: 'rgba(196, 139, 40, 0.5)',
                boxShadow: '0 14px 32px rgba(6, 24, 15, 0.34)',
              }}
            >
              <span
                className="relative w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--brand-saffron, #D45D1E)', color: '#FFFFFF' }}
              >
                <ShoppingCart className="w-4 h-4" strokeWidth={1.8} />
                <span
                  aria-live="polite"
                  className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold tabular-nums flex items-center justify-center border border-white/25"
                  style={{ backgroundColor: 'var(--accent-gold-bright)', color: '#0D2B1D' }}
                >
                  {cartCount}
                </span>
              </span>

              <div className="flex flex-col items-start leading-tight pr-1">
                <span className="text-[13px] font-semibold tabular-nums">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} · ₹{totals.total}
                </span>
                <span className="text-[10.5px] opacity-80">Tap to review cart</span>
              </div>

              <span
                className="inline-flex items-center gap-1 text-[12px] font-semibold pl-2.5 border-l border-white/18"
                style={{ color: 'var(--accent-gold-bright)' }}
              >
                View cart
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed 5-Item Mobile Bottom Nav */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-2 pb-safe"
        style={{
          backgroundColor: 'var(--surface-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-nav-bottom)',
          minHeight: '64px',
        }}
      >
        <div className="relative h-16 max-w-md mx-auto grid grid-cols-5 items-center">
          <button
            type="button"
            onClick={() => {
              setActivePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="relative flex flex-col items-center justify-center gap-1 cursor-pointer py-1"
            style={{ color: activePage === 'home' ? 'var(--brand-primary-text)' : 'var(--text-secondary)' }}
          >
            <Home
              className="w-[18px] h-[18px]"
              strokeWidth={1.65}
              fill={activePage === 'home' ? 'currentColor' : 'none'}
            />
            <span className="text-[10.5px] font-medium">Home</span>
            {activePage === 'home' && (
              <motion.span
                layoutId="mobile-tab-dot"
                className="absolute bottom-0.5 w-1 h-1 rounded-full"
                style={{ backgroundColor: 'var(--brand-crimson, #A32920)' }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('menu-section')}
            className="flex flex-col items-center justify-center gap-1 cursor-pointer py-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Utensils className="w-[18px] h-[18px]" strokeWidth={1.65} />
            <span className="text-[10.5px] font-medium">Menu</span>
          </button>

          {/* Elevated Center Order / Cart FAB */}
          <div className="flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => (cartCount > 0 ? setCartOpen(true) : onNavigateSection('menu-section'))}
              aria-label={`Order online or view cart (${cartCount} items)`}
              className="relative -mt-6 w-14 h-14 rounded-full flex items-center justify-center border-4 transition-transform active:scale-[0.96] cursor-pointer"
              style={{
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--on-primary)',
                borderColor: 'var(--surface-card)',
                boxShadow: 'var(--shadow-fab)',
              }}
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold tabular-nums flex items-center justify-center"
                  style={{ backgroundColor: 'var(--brand-saffron, #D45D1E)', color: '#FFFFFF' }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <span className="text-[10.5px] font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
              {cartCount > 0 ? 'Cart' : 'Order'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setReserveOpen(true)}
            className="flex flex-col items-center justify-center gap-1 cursor-pointer py-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            <CalendarDays className="w-[18px] h-[18px]" strokeWidth={1.65} />
            <span className="text-[10.5px] font-medium">Reserve</span>
          </button>

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className="flex flex-col items-center justify-center gap-1 cursor-pointer py-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            <MoreHorizontal className="w-[18px] h-[18px]" strokeWidth={1.65} />
            <span className="text-[10.5px] font-medium">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
