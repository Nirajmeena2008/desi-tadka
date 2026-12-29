import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Truck,
  Store,
  MapPin,
  Clock3,
  CreditCard,
  Smartphone,
  Banknote,
  MessageCircle,
  CheckCircle2,
  Bike,
  Printer,
  Copy,
  Check,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { useStore, type PlacedOrder } from '../context/StoreContext';

const TIME_SLOTS = [
  'ASAP (~30–40 min)',
  'Lunch (1:00 PM)',
  'Evening (6:00 PM)',
  'Dinner (7:30 PM)',
  'Dinner (8:30 PM)',
];

const PAYMENT_METHODS = [
  { id: 'UPI', label: 'UPI (GPay / PhonePe / Paytm)', icon: Smartphone },
  { id: 'Cash', label: 'Cash on Delivery / Pickup', icon: Banknote },
  { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
];

export function CheckoutView() {
  const {
    cart,
    fulfillment,
    setFulfillment,
    couponCode,
    totals,
    setActivePage,
    placeOrder,
    confirmationOrderId,
    setConfirmationOrderId,
    orders,
    profile,
    pushToast,
  } = useStore();

  const [name, setName] = useState(() => (profile.name !== 'Guest Diner' ? profile.name : ''));
  const [phone, setPhone] = useState(() => profile.phone || '');
  const [address, setAddress] = useState(() => profile.defaultAddress || '');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [error, setError] = useState('');
  const [receiptCopied, setReceiptCopied] = useState(false);

  const confirmedOrder = orders.find((o) => o.id === confirmationOrderId);

  const formatReceiptText = (order: PlacedOrder) => {
    const lines = order.items
      .map(
        (l, idx) =>
          `${idx + 1}. ${l.name} (${l.variantLabel}${l.spice ? `, ${l.spice}` : ''}) x${l.quantity} = ₹${
            l.unitPrice * l.quantity
          }${l.addOns.length ? ` [+${l.addOns.map((a) => a.label).join(', ')}]` : ''}${
            l.note ? ` [Note: ${l.note}]` : ''
          }`
      )
      .join('\n');

    return [
      `*${BRAND.name} — Receipt (${order.id})*`,
      `Customer: ${order.customerName}`,
      `Phone: ${order.customerPhone}`,
      `Mode: ${order.fulfillment === 'delivery' ? 'Local delivery' : 'Self-pickup'}`,
      order.address ? `Address: ${order.address}` : null,
      `Time slot: ${order.timeSlot}`,
      `Payment: ${order.paymentMethod}`,
      '',
      '*Items:*',
      lines,
      '',
      `Subtotal: ₹${order.subtotal}`,
      order.couponCode ? `Discount (${order.couponCode}): -₹${order.discountAmount}` : null,
      `Delivery fee: ${order.deliveryFee === 0 ? 'Free' : `₹${order.deliveryFee}`}`,
      `Packaging fee: ₹${order.platformFee}`,
      `*Grand total: ₹${order.total}*`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyReceipt = async (order: PlacedOrder) => {
    const text = formatReceiptText(order);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setReceiptCopied(true);
    pushToast({ message: `Receipt ${order.id} copied`, tone: 'success' });
    window.setTimeout(() => setReceiptCopied(false), 2000);
  };

  const validate = () => {
    if (!name.trim()) return 'Please enter your name';
    if (!/^\d{10}$/.test(phone.replace(/\D/g, '').slice(-10)))
      return 'Please enter a valid 10-digit mobile number';
    if (fulfillment === 'delivery' && !address.trim())
      return 'Please enter your local delivery address in Darbhanga';
    return '';
  };

  const handlePlaceOrder = (channel: 'demo' | 'whatsapp') => {
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    setError('');

    const placed = placeOrder({
      customerName: name.trim(),
      customerPhone: phone.trim(),
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      timeSlot,
      paymentMethod,
      channel,
    });

    if (channel === 'whatsapp') {
      const waText = formatReceiptText(placed).replace(
        `*${BRAND.name} — Receipt (${placed.id})*`,
        `*New order — ${BRAND.name} (${placed.id})*`
      );
      window.open(
        `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(waText)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  // Order Confirmation Celebration Screen with Confetti & SVG Checkmark Draw
  if (confirmedOrder) {
    const confettiColors = ['#B89143', '#1E8E5A', '#FAF9F5', '#C9A457', '#0D2B1D', '#F58220'];
    return (
      <section className="max-w-[600px] mx-auto px-4 py-12 sm:py-16 relative overflow-hidden">
        {/* Subtle CSS Confetti Burst */}
        <div aria-hidden="true" className="print:hidden pointer-events-none fixed inset-x-0 top-16 flex justify-center overflow-hidden h-[320px] z-30">
          {Array.from({ length: 22 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece absolute rounded-[2px]"
              style={{
                width: `${6 + (i % 5) * 2}px`,
                height: `${10 + (i % 4) * 3}px`,
                left: `${12 + ((i * 7) % 76)}%`,
                backgroundColor: confettiColors[i % confettiColors.length],
                animationDelay: `${(i % 8) * 65}ms`,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] border p-7 sm:p-10 text-center"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-card)',
            boxShadow: 'var(--shadow-hover)',
          }}
        >
          {/* Radial Halo + SVG Checkmark Stroke Draw */}
          <div className="relative w-24 h-24 mx-auto mb-5 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(21,115,71,0.22) 0%, rgba(21,115,71,0) 70%)',
              }}
            />
            <motion.div
              initial={{ scale: 0.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--status-success-dark)' }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <motion.path
                  d="M5 13l4 4L19 7"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </motion.div>
          </div>

          <p className="text-[12px] font-medium" style={{ color: 'var(--accent-gold-text)' }}>
            Order confirmed
          </p>
          <h1 className="mt-1 font-display font-semibold text-[28px] sm:text-[34px]" style={{ color: 'var(--text-primary)' }}>
            Thank you, {confirmedOrder.customerName}
          </h1>
          <p className="mt-2 text-[14px]" style={{ color: 'var(--text-secondary)' }}>
            Order <strong className="tabular-nums font-semibold">{confirmedOrder.id}</strong> is{' '}
            {confirmedOrder.channel === 'whatsapp'
              ? 'ready in WhatsApp and saved locally for tracking.'
              : 'queued in the live tracking view.'}
          </p>

          <div
            className="mt-6 p-4 rounded-[16px] border text-left space-y-2 text-[13px]"
            style={{
              backgroundColor: 'var(--surface-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Order ID</span>
              <span className="font-semibold tabular-nums">{confirmedOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Fulfillment</span>
              <span className="font-medium capitalize">{confirmedOrder.fulfillment}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Time slot</span>
              <span className="font-medium">{confirmedOrder.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-secondary)' }}>Payment</span>
              <span className="font-medium">{confirmedOrder.paymentMethod}</span>
            </div>
            {confirmedOrder.items.length > 0 && (
              <ul
                className="pt-2 border-t space-y-1 text-[12px]"
                style={{ borderColor: 'var(--border-divider)', color: 'var(--text-secondary)' }}
              >
                {confirmedOrder.items.map((item) => (
                  <li key={item.lineKey} className="flex justify-between gap-2">
                    <span className="truncate">
                      {item.name} ({item.variantLabel}) x {item.quantity}
                    </span>
                    <span className="tabular-nums shrink-0 font-medium" style={{ color: 'var(--text-primary)' }}>
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-between pt-2 border-t text-[15px] font-semibold" style={{ borderColor: 'var(--border-divider)' }}>
              <span>Total</span>
              <span className="tabular-nums">₹{confirmedOrder.total}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 print:hidden">
            <button
              type="button"
              onClick={() => handleCopyReceipt(confirmedOrder)}
              className="h-10 rounded-[10px] border inline-flex items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer transition-colors hover:bg-[var(--surface-subtle)] active:scale-[0.98]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: receiptCopied ? 'var(--brand-primary-text)' : 'var(--text-primary)',
                backgroundColor: 'var(--surface-canvas)',
              }}
            >
              {receiptCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2]" /> Copied receipt
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 stroke-[1.75]" /> Copy ID &amp; receipt
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="h-10 rounded-[10px] border inline-flex items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer transition-colors hover:bg-[var(--surface-subtle)] active:scale-[0.98]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--surface-canvas)',
              }}
            >
              <Printer className="w-3.5 h-3.5 stroke-[1.75]" /> Print receipt
            </button>
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-2.5 print:hidden">
            <button
              type="button"
              onClick={() => {
                setConfirmationOrderId(null);
                setActivePage('tracking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 h-11 rounded-full inline-flex items-center justify-center gap-2 text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-92"
              style={{
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--on-primary)',
              }}
            >
              <Bike className="w-4 h-4 stroke-[1.75]" /> Track live order
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmationOrderId(null);
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 h-11 rounded-full border text-[13px] font-medium cursor-pointer transition-colors hover:bg-[var(--surface-subtle)]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              Back to home
            </button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 md:pb-16">
      <button
        type="button"
        onClick={() => setActivePage('home')}
        className="inline-flex items-center gap-2 text-[13px] font-bold mb-6 hover:opacity-75 cursor-pointer"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ArrowLeft className="w-4 h-4" /> Back to Menu
      </button>

      <h1 className="font-display font-semibold text-[30px] sm:text-[38px] mb-6" style={{ color: 'var(--text-primary)' }}>
        Checkout
      </h1>

      {cart.length === 0 ? (
        <div
          className="rounded-[24px] border p-10 text-center"
          style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-card)' }}
        >
          <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            Your cart is currently empty. Add verified dishes from the menu to continue.
          </p>
          <button
            type="button"
            onClick={() => setActivePage('home')}
            className="mt-4 h-11 px-6 rounded-full text-[13px] font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left 7-col Form */}
          <div className="lg:col-span-7 space-y-5">
            {/* Fulfillment */}
            <div
              className="rounded-[20px] border p-5"
              style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-card)' }}
            >
              <h2 className="text-[15px] font-bold mb-3">1. Fulfillment Mode</h2>
              <div className="grid grid-cols-2 gap-3">
                {(['delivery', 'pickup'] as const).map((mode) => {
                  const active = fulfillment === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFulfillment(mode)}
                      className="p-3.5 rounded-[14px] border flex items-center gap-3 text-left transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                        backgroundColor: active ? 'var(--brand-primary-soft)' : 'var(--surface-canvas)',
                      }}
                    >
                      {mode === 'delivery' ? (
                        <Truck className="w-5 h-5 shrink-0" style={{ color: 'var(--brand-primary-text)' }} />
                      ) : (
                        <Store className="w-5 h-5 shrink-0" style={{ color: 'var(--brand-primary-text)' }} />
                      )}
                      <div>
                        <p className="text-[13.5px] font-bold">
                          {mode === 'delivery' ? 'Local Delivery' : 'Self-Pickup'}
                        </p>
                        <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          {mode === 'delivery' ? 'Free on ₹400+ orders' : 'Ready at IT Chowk counter'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Customer Details */}
            <div
              className="rounded-[20px] border p-5 space-y-4"
              style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-card)' }}
            >
              <h2 className="text-[15px] font-bold flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: 'var(--accent-gold-text)' }} />
                2. Your Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="co-name" className="block text-[12px] font-semibold mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Rahul Kumar"
                    className="w-full h-11 px-3.5 rounded-xl border text-[13.5px] outline-none"
                    style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)' }}
                  />
                </div>
                <div>
                  <label htmlFor="co-phone" className="block text-[12px] font-semibold mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit WhatsApp number"
                    className="w-full h-11 px-3.5 rounded-xl border text-[13.5px] outline-none"
                    style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)' }}
                  />
                </div>
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label htmlFor="co-addr" className="block text-[12px] font-semibold mb-1.5">
                    Delivery Address (Darbhanga) *
                  </label>
                  <textarea
                    id="co-addr"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/Flat no., Landmark near Rajkumarganj / Kathalbari..."
                    className="w-full p-3.5 rounded-xl border text-[13.5px] outline-none resize-none"
                    style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)' }}
                  />
                </div>
              )}
            </div>

            {/* Time Slot */}
            <div
              className="rounded-[20px] border p-5"
              style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-card)' }}
            >
              <h2 className="text-[15px] font-bold flex items-center gap-2 mb-3">
                <Clock3 className="w-4 h-4" style={{ color: 'var(--accent-gold-text)' }} />
                3. Preferred Time
              </h2>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => {
                  const active = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className="h-9 px-3.5 rounded-full border text-[12px] font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--brand-primary)' : 'transparent',
                        borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                        color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Method */}
            <div
              className="rounded-[20px] border p-5"
              style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-card)' }}
            >
              <h2 className="text-[15px] font-bold mb-3">4. Payment Preference</h2>
              <div className="space-y-2.5">
                {PAYMENT_METHODS.map((pm) => {
                  const Icon = pm.icon;
                  const active = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className="w-full p-3.5 rounded-[12px] border flex items-center justify-between transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                        backgroundColor: active ? 'var(--brand-primary-soft)' : 'transparent',
                      }}
                    >
                      <span className="inline-flex items-center gap-3 text-[13.5px] font-semibold">
                        <Icon className="w-4 h-4" style={{ color: 'var(--brand-primary-text)' }} />
                        {pm.label}
                      </span>
                      {active && <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--brand-primary-text)' }} />}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Zero online payment gateway charge — settle directly on delivery/pickup or confirm via WhatsApp.
              </p>
            </div>
          </div>

          {/* Right 5-col Sticky Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              className="rounded-[24px] border p-6 space-y-4"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-card)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h2 className="font-display font-semibold text-[22px]">Order Summary</h2>
              <ul className="divide-y max-h-[260px] overflow-y-auto pr-1" style={{ borderColor: 'var(--border-divider)' }}>
                {cart.map((l) => (
                  <li key={l.lineKey} className="py-2.5 flex justify-between gap-2 text-[13px]">
                    <div>
                      <p className="font-semibold">
                        {l.name} <span style={{ color: 'var(--text-muted)' }}>× {l.quantity}</span>
                      </p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {l.variantLabel}
                        {l.spice ? ` • ${l.spice}` : ''}
                      </p>
                    </div>
                    <span className="font-bold tabular-nums shrink-0">₹{l.unitPrice * l.quantity}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 text-[13px] pt-2 border-t" style={{ borderColor: 'var(--border-divider)' }}>
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Subtotal</span>
                  <span className="tabular-nums font-semibold">₹{totals.subtotal}</span>
                </div>
                {totals.discountAmount > 0 && (
                  <div className="flex justify-between text-[#157347] font-semibold">
                    <span>Coupon ({couponCode})</span>
                    <span className="tabular-nums">-₹{totals.discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Delivery Fee</span>
                  <span className="tabular-nums font-semibold">
                    {totals.deliveryFee === 0 ? 'FREE' : `₹${totals.deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Platform / Packaging</span>
                  <span className="tabular-nums font-semibold">₹{totals.platformFee}</span>
                </div>
                <div className="flex justify-between pt-3 border-t text-[18px] font-semibold" style={{ borderColor: 'var(--border-divider)' }}>
                  <span>Total Payable</span>
                  <span className="tabular-nums">₹{totals.total}</span>
                </div>
              </div>

              {error && (
                <p className="text-[12px] font-bold text-[#C93B3B] bg-[#C93B3B]/8 px-3 py-2 rounded-xl">
                  {error}
                </p>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handlePlaceOrder('whatsapp')}
                  className="w-full h-11 rounded-full flex items-center justify-center gap-2 text-[13px] font-semibold cursor-pointer transition-[transform,opacity] active:scale-[0.98] hover:opacity-92"
                  style={{ backgroundColor: 'var(--status-success-dark)', color: '#FFFFFF' }}
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" /> Send order via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaceOrder('demo')}
                  className="w-full h-11 rounded-full border flex items-center justify-center gap-2 text-[13px] font-medium cursor-pointer transition-[transform,opacity] active:scale-[0.98] hover:opacity-92"
                  style={{
                    backgroundColor: 'var(--brand-primary)',
                    color: 'var(--on-primary)',
                    borderColor: 'var(--brand-primary)',
                  }}
                >
                  <Bike className="w-4 h-4 stroke-[1.75]" /> Place demo order &amp; track live
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
