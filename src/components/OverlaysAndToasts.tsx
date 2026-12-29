import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ClipboardList,
  Heart,
  CalendarDays,
  TicketPercent,
  Phone,
  MapPin,
  Sun,
  Moon,
  Bike,
  CheckCircle2,
  Info,
  AlertCircle,
  Pencil,
  Check,
  UserRound,
  Mail,
  Home,
  RotateCcw,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { MENU_ITEMS } from '../data/menu';
import { useStore } from '../context/StoreContext';

export function OverlaysAndToasts() {
  const {
    profileOpen,
    setProfileOpen,
    moreOpen,
    setMoreOpen,
    lightboxImage,
    setLightboxImage,
    orders,
    reservations,
    favorites,
    setActiveDishId,
    setActiveTrackingOrderId,
    setActivePage,
    applyCoupon,
    setCartOpen,
    colorMode,
    setColorMode,
    cartOpen,
    profile,
    updateProfile,
    pureVegOnly,
    togglePureVeg,
    reorderOrder,
    toasts,
    dismissToast,
  } = useStore();

  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftPhone, setDraftPhone] = useState(profile.phone);
  const [draftEmail, setDraftEmail] = useState(profile.email);
  const [draftAddress, setDraftAddress] = useState(profile.defaultAddress);

  useEffect(() => {
    setDraftName(profile.name);
    setDraftPhone(profile.phone);
    setDraftEmail(profile.email);
    setDraftAddress(profile.defaultAddress);
  }, [profile, profileOpen]);

  useEffect(() => {
    if (!profileOpen && !moreOpen && !lightboxImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setMoreOpen(false);
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [profileOpen, moreOpen, lightboxImage, setProfileOpen, setMoreOpen, setLightboxImage]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: draftName.trim() || 'Guest Diner',
      phone: draftPhone.trim(),
      email: draftEmail.trim(),
      defaultAddress: draftAddress.trim(),
    });
    setEditingProfile(false);
  };

  const favItems = MENU_ITEMS.filter((m) => favorites.includes(m.id));
  const initials =
    profile.name
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'GD';

  return (
    <>
      {/* Customer Profile & Settings Modal */}
      <AnimatePresence>
        {profileOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Customer Profile and Account"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProfileOpen(false)}
              className="absolute inset-0 bg-[#050D09]/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full sm:max-w-[580px] max-h-[90vh] overflow-hidden rounded-t-[28px] sm:rounded-[26px] flex flex-col shadow-2xl border"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-card)',
              }}
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden flex justify-center pt-2.5">
                <span className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--border-input)' }} />
              </div>

              <div
                className="px-5 py-4 border-b flex items-center justify-between"
                style={{ borderColor: 'var(--border-divider)' }}
              >
                <div>
                  <h2 className="font-display font-semibold text-[22px]" style={{ color: 'var(--text-primary)' }}>
                    Customer Profile
                  </h2>
                  <p className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                    Details, Day/Night mode, orders &amp; rewards
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  aria-label="Close customer profile"
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--text-primary)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-6 pb-8">
                {/* Editable Customer Profile Card */}
                <section
                  className="rounded-2xl border p-4 sm:p-5"
                  style={{
                    backgroundColor: 'var(--surface-canvas)',
                    borderColor: 'var(--border-card)',
                  }}
                >
                  {!editingProfile ? (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-[18px] font-semibold shrink-0"
                        style={{
                          backgroundColor: 'var(--brand-primary)',
                          color: 'var(--accent-gold-bright)',
                        }}
                      >
                        {initials}
                      </div>
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <h3 className="text-[17px] font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                          {profile.name}
                        </h3>
                        <p className="text-[12px] flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                          <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-gold-text)' }} />
                          {profile.phone || 'Add phone for faster WhatsApp checkout'}
                        </p>
                        {profile.email && (
                          <p className="text-[12px] flex items-center gap-1.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                            <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-gold-text)' }} />
                            {profile.email}
                          </p>
                        )}
                        {profile.defaultAddress && (
                          <p className="text-[12px] flex items-center gap-1.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                            <Home className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-gold-text)' }} />
                            {profile.defaultAddress}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingProfile(true)}
                        className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-full border text-[12px] font-bold cursor-pointer self-start sm:self-center shrink-0"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--surface-card)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveProfile} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="prof-name" className="block text-[11.5px] font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                            Full name
                          </label>
                          <input
                            id="prof-name"
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            placeholder="Your name"
                            className="w-full h-10 px-3 rounded-[10px] border text-[13px] outline-none"
                            style={{
                              backgroundColor: 'var(--surface-card)',
                              borderColor: 'var(--border-input)',
                              color: 'var(--text-primary)',
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="prof-phone" className="block text-[11.5px] font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                            Mobile / WhatsApp
                          </label>
                          <input
                            id="prof-phone"
                            type="tel"
                            value={draftPhone}
                            onChange={(e) => setDraftPhone(e.target.value)}
                            placeholder="10-digit number"
                            className="w-full h-10 px-3 rounded-[10px] border text-[13px] outline-none"
                            style={{
                              backgroundColor: 'var(--surface-card)',
                              borderColor: 'var(--border-input)',
                              color: 'var(--text-primary)',
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="prof-email" className="block text-[11.5px] font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                          Email (optional)
                        </label>
                        <input
                          id="prof-email"
                          type="email"
                          value={draftEmail}
                          onChange={(e) => setDraftEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full h-10 px-3 rounded-[10px] border text-[13px] outline-none"
                          style={{
                            backgroundColor: 'var(--surface-card)',
                            borderColor: 'var(--border-input)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                      <div>
                        <label htmlFor="prof-addr" className="block text-[11.5px] font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                          Default delivery address
                        </label>
                        <input
                          id="prof-addr"
                          type="text"
                          value={draftAddress}
                          onChange={(e) => setDraftAddress(e.target.value)}
                          placeholder="e.g., Near Rajkumarganj, Darbhanga"
                          className="w-full h-10 px-3 rounded-xl border text-[13px] outline-none"
                          style={{
                            backgroundColor: 'var(--surface-card)',
                            borderColor: 'var(--border-input)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="submit"
                          className="h-9 px-4 rounded-full inline-flex items-center gap-1.5 text-[12px] font-bold cursor-pointer"
                          style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                        >
                          <Check className="w-3.5 h-3.5" /> Save Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProfile(false)}
                          className="h-9 px-4 rounded-full border text-[12px] font-bold cursor-pointer"
                          style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Quick Stats Strip */}
                  <div
                    className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t text-center"
                    style={{ borderColor: 'var(--border-divider)' }}
                  >
                    <div>
                      <p className="text-[16px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {orders.length}
                      </p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Orders</p>
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {reservations.length}
                      </p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Bookings</p>
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {favItems.length}
                      </p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Favorites</p>
                    </div>
                  </div>
                </section>

                {/* Display Mode: Day / Night Switcher */}
                <section>
                  <h3
                    className="text-[13px] font-semibold flex items-center gap-1.5 mb-2.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {colorMode === 'night' ? (
                      <Moon className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--accent-gold-text)' }} />
                    ) : (
                      <Sun className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--accent-gold-text)' }} />
                    )}
                    Appearance — Day / Night mode
                  </h3>
                  <div
                    className="grid grid-cols-2 p-1 rounded-[14px] border"
                    style={{
                      backgroundColor: 'var(--surface-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setColorMode('day')}
                      className="h-10 rounded-[10px] inline-flex items-center justify-center gap-2 text-[13px] font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: colorMode === 'day' ? 'var(--brand-primary)' : 'transparent',
                        color: colorMode === 'day' ? 'var(--on-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      <Sun className="w-4 h-4 stroke-[1.75]" /> Day mode
                    </button>
                    <button
                      type="button"
                      onClick={() => setColorMode('night')}
                      className="h-10 rounded-[10px] inline-flex items-center justify-center gap-2 text-[13px] font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: colorMode === 'night' ? 'var(--accent-gold)' : 'transparent',
                        color: colorMode === 'night' ? '#0B1812' : 'var(--text-secondary)',
                      }}
                    >
                      <Moon className="w-4 h-4 stroke-[1.75]" /> Night mode
                    </button>
                  </div>

                  {/* Dietary Sync Row */}
                  <button
                    type="button"
                    onClick={togglePureVeg}
                    className="mt-2.5 w-full h-11 px-4 rounded-[12px] border flex items-center justify-between text-[13px] font-medium cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--surface-canvas)',
                      borderColor: pureVegOnly ? 'var(--status-success-dark)' : 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span>Menu preference</span>
                    <span
                      className="font-semibold text-[12px]"
                      style={{ color: pureVegOnly ? 'var(--brand-primary-text)' : 'var(--text-secondary)' }}
                    >
                      {pureVegOnly ? 'Pure veg only' : 'Veg & non-veg'}
                    </span>
                  </button>
                </section>

                {/* Active Promo Offers */}
                <section>
                  <h3 className="text-[13px] font-semibold flex items-center gap-1.5 mb-2.5" style={{ color: 'var(--text-primary)' }}>
                    <TicketPercent className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--brand-saffron, #D45D1E)' }} />
                    Offers &amp; rewards
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BRAND.coupons.map((c) => (
                      <div
                        key={c.code}
                        className="p-3 rounded-[12px] border"
                        style={{ backgroundColor: 'var(--accent-gold-soft)', borderColor: 'var(--border-hairline)' }}
                      >
                        <p className="font-semibold text-[13px]" style={{ color: 'var(--accent-gold-text)' }}>
                          {c.code}
                        </p>
                        <p className="text-[11.5px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                          {c.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            applyCoupon(c.code);
                            setProfileOpen(false);
                            setCartOpen(true);
                          }}
                          className="mt-2 text-[11.5px] font-medium underline cursor-pointer"
                          style={{ color: 'var(--brand-primary-text)' }}
                        >
                          Apply in cart
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Recent Orders with 1-tap Reorder */}
                <section>
                  <h3 className="text-[13px] font-semibold flex items-center gap-1.5 mb-2.5" style={{ color: 'var(--text-primary)' }}>
                    <ClipboardList className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--accent-gold-text)' }} />
                    My orders ({orders.length})
                  </h3>
                  {orders.length === 0 ? (
                    <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                      No orders placed yet. Use code SAVE20 on your first direct order.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {orders.slice(0, 6).map((o) => (
                        <div
                          key={o.id}
                          className="p-3 rounded-[12px] border flex flex-wrap items-center justify-between gap-2"
                          style={{ backgroundColor: 'var(--surface-canvas)', borderColor: 'var(--border-card)' }}
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                              {o.id} — ₹{o.total}
                            </p>
                            <p className="text-[11.5px] capitalize" style={{ color: 'var(--text-secondary)' }}>
                              {o.fulfillment}, {o.items.length} {o.items.length === 1 ? 'item' : 'items'}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => reorderOrder(o.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11.5px] font-medium border cursor-pointer transition-colors hover:opacity-90 active:scale-[0.97]"
                              style={{
                                backgroundColor: 'var(--brand-saffron-soft, #FCEFE6)',
                                borderColor: 'var(--brand-saffron, #D45D1E)',
                                color: 'var(--brand-saffron-text, #9E3F0E)',
                              }}
                            >
                              <RotateCcw className="w-3 h-3 stroke-[1.75]" /> Reorder
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTrackingOrderId(o.id);
                                setProfileOpen(false);
                                setActivePage('tracking');
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11.5px] font-medium cursor-pointer transition-opacity hover:opacity-90 active:scale-[0.97]"
                              style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                            >
                              <Bike className="w-3 h-3 stroke-[1.75]" /> Track
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Saved Reservations */}
                <section>
                  <h3 className="text-[13px] font-semibold flex items-center gap-1.5 mb-2.5" style={{ color: 'var(--text-primary)' }}>
                    <CalendarDays className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--accent-gold-text)' }} />
                    Booth reservations ({reservations.length})
                  </h3>
                  {reservations.length === 0 ? (
                    <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                      No booth bookings saved on this device yet.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {reservations.slice(0, 3).map((r) => (
                        <div
                          key={r.id}
                          className="p-3 rounded-[12px] border text-[12px]"
                          style={{ backgroundColor: 'var(--surface-canvas)', borderColor: 'var(--border-card)' }}
                        >
                          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {r.id} — {r.guests === 8 ? '8+' : r.guests} guests ({r.date} at {r.timeSlot})
                          </p>
                          <p style={{ color: 'var(--text-secondary)' }}>{r.seating}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Favorite Dishes */}
                <section>
                  <h3 className="text-[13px] font-semibold flex items-center gap-1.5 mb-2.5" style={{ color: 'var(--text-primary)' }}>
                    <Heart className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--brand-crimson, #A32920)' }} />
                    Favorite dishes ({favItems.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {favItems.map((fi) => (
                      <button
                        key={fi.id}
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          setActiveDishId(fi.id);
                        }}
                        className="px-3 py-1.5 rounded-full border text-[12px] font-semibold hover:opacity-80 cursor-pointer"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--surface-canvas)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {fi.name}
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile "More" Bottom Sheet (Day/Night & Customer Profile!) */}
      <AnimatePresence>
        {moreOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex items-end" role="dialog" aria-modal="true" aria-label="More options">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMoreOpen(false)}
              className="absolute inset-0 bg-[#050D09]/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full rounded-t-[28px] p-5 pb-safe space-y-3 border-t"
              style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-card)' }}
            >
              <div className="flex justify-center -mt-2 mb-1">
                <span className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--border-input)' }} />
              </div>
              <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: 'var(--border-divider)' }}>
                <h2 className="font-display font-semibold text-[20px]" style={{ color: 'var(--text-primary)' }}>
                  Customer Menu
                </h2>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close sheet"
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--text-primary)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMoreOpen(false);
                  setProfileOpen(true);
                }}
                className="w-full p-3.5 rounded-2xl border flex items-center justify-between text-[14px] font-bold cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--surface-canvas)',
                  color: 'var(--text-primary)',
                }}
              >
                <span className="inline-flex items-center gap-2.5">
                  <UserRound className="w-4 h-4" style={{ color: 'var(--accent-gold-text)' }} />
                  Customer Profile &amp; Orders
                </span>
                <ClipboardList className="w-4 h-4 opacity-60" />
              </button>

              <div
                className="grid grid-cols-2 p-1 rounded-2xl border"
                style={{ backgroundColor: 'var(--surface-canvas)', borderColor: 'var(--border-hairline)' }}
              >
                <button
                  type="button"
                  onClick={() => setColorMode('day')}
                  className="h-10 rounded-xl inline-flex items-center justify-center gap-1.5 text-[12.5px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: colorMode === 'day' ? 'var(--brand-primary)' : 'transparent',
                    color: colorMode === 'day' ? 'var(--on-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <Sun className="w-4 h-4" /> Day Mode
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('night')}
                  className="h-10 rounded-xl inline-flex items-center justify-center gap-1.5 text-[12.5px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: colorMode === 'night' ? 'var(--accent-gold)' : 'transparent',
                    color: colorMode === 'night' ? '#0B1812' : 'var(--text-secondary)',
                  }}
                >
                  <Moon className="w-4 h-4" /> Night Mode
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1 pb-2">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="h-12 rounded-2xl flex items-center justify-center gap-2 text-[13px] font-bold"
                  style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 rounded-2xl border flex items-center justify-center gap-2 text-[13px] font-bold"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--surface-canvas)',
                  }}
                >
                  <MapPin className="w-4 h-4" /> Directions
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[900px] w-full rounded-[22px] overflow-hidden bg-[#121915]"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-black/60 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
              <div className="p-4 text-white">
                <h3 className="font-bold text-[16px]">{lightboxImage.title}</h3>
                <p className="text-[12.5px] text-white/75 mt-0.5">{lightboxImage.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Toasts — bottom-left on desktop & top when cart open */}
      <div
        aria-live="polite"
        className={`fixed ${
          cartOpen ? 'top-20' : 'bottom-24 md:bottom-6'
        } left-4 right-4 sm:right-auto z-50 flex flex-col gap-2 max-w-[340px] pointer-events-none`}
      >
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon =
              t.tone === 'success' ? CheckCircle2 : t.tone === 'danger' ? AlertCircle : Info;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="pointer-events-auto px-4 py-3 rounded-2xl border shadow-xl flex items-center gap-2.5 text-[12.5px] font-semibold"
                style={{
                  backgroundColor: 'var(--brand-primary)',
                  borderColor: 'rgba(201,164,87,0.38)',
                  color: 'var(--on-primary)',
                }}
              >
                <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-gold-bright)' }} />
                <span className="flex-1">{t.message}</span>
                {t.actionLabel && t.onAction && (
                  <button
                    type="button"
                    onClick={() => {
                      t.onAction?.();
                      dismissToast(t.id);
                    }}
                    className="underline font-semibold shrink-0 cursor-pointer"
                    style={{ color: 'var(--accent-gold-bright)' }}
                  >
                    {t.actionLabel}
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}
