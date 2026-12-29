import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  TicketPercent,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  Store,
  Users,
  Copy,
  Check,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { DietaryIcon } from './DietaryIcon';

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateLineQty,
    removeLine,
    clearCart,
    fulfillment,
    setFulfillment,
    couponCode,
    applyCoupon,
    removeCoupon,
    totals,
    setActivePage,
    pushToast,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [splitCount, setSplitCount] = useState<number | null>(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(codeInput);
    setCouponFeedback({ ok: res.ok, msg: res.message });
    if (res.ok) setCodeInput('');
  };

  const progressPct = Math.min(
    100,
    Math.round((totals.discountedSubtotal / BRAND.freeDeliveryThreshold) * 100)
  );

  const perPersonAmount = splitCount ? Math.ceil(totals.total / splitCount) : null;

  const handleCopySummary = async () => {
    const lines = cart.map(
      (l, i) =>
        `${i + 1}. ${l.name} (${l.variantLabel}${l.spice ? `, ${l.spice}` : ''}) x${l.quantity} = ₹${
          l.unitPrice * l.quantity
        }${l.addOns.length ? ` [+${l.addOns.map((a) => a.label).join(', ')}]` : ''}${
          l.note ? ` [Note: ${l.note}]` : ''
        }`
    );
    const text = [
      `*${BRAND.name} — Order summary*`,
      `Mode: ${fulfillment === 'delivery' ? 'Local delivery' : 'Self-pickup'}`,
      '',
      ...lines,
      '',
      `Subtotal: ₹${totals.subtotal}`,
      couponCode ? `Discount (${couponCode}): -₹${totals.discountAmount}` : null,
      `Delivery fee: ${totals.deliveryFee === 0 ? 'Free' : `₹${totals.deliveryFee}`}`,
      `Packaging fee: ₹${totals.platformFee}`,
      `*Grand total: ₹${totals.total}*`,
      perPersonAmount && splitCount
        ? `Split (${splitCount} people): ₹${perPersonAmount} per person`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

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
    setSummaryCopied(true);
    pushToast({ message: 'Order summary copied to clipboard', tone: 'success' });
    window.setTimeout(() => setSummaryCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-[#06180F]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full sm:w-[430px] h-full flex flex-col shadow-2xl"
            style={{ backgroundColor: 'var(--surface-card)' }}
          >
            {/* Header */}
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--border-divider)' }}
            >
              <div>
                <h2 className="font-display font-semibold text-[22px]" style={{ color: 'var(--text-primary)' }}>
                  Your cart
                </h2>
                <p className="text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {cart.length} {cart.length === 1 ? 'item' : 'items'}, saved automatically
                </p>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    aria-label="Clear entire cart"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[var(--brand-crimson-soft,#FAEBE9)] transition-colors cursor-pointer"
                    style={{ color: 'var(--brand-crimson, #A32920)' }}
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.75]" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'var(--surface-subtle)' }}
                >
                  <ShoppingBag className="w-9 h-9" style={{ color: 'var(--accent-gold-text)' }} />
                </div>
                <h3 className="font-bold text-[18px]" style={{ color: 'var(--text-primary)' }}>
                  Your feast awaits
                </h3>
                <p className="mt-1.5 text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                  Add verified dishes like Chicken Lollipop (₹285), Paneer Chilly, or Veg Hakka Noodles to begin.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-5 h-11 px-6 rounded-full text-[13px] font-medium cursor-pointer transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--brand-primary)',
                    color: 'var(--on-primary)',
                  }}
                >
                  Browse menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {/* Fulfillment Toggle */}
                  <div
                    className="grid grid-cols-2 p-1 rounded-full border"
                    style={{
                      backgroundColor: 'var(--surface-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    {(['delivery', 'pickup'] as const).map((mode) => {
                      const active = fulfillment === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setFulfillment(mode)}
                          className="h-9 rounded-full inline-flex items-center justify-center gap-1.5 text-[12px] font-medium transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--brand-primary)' : 'transparent',
                            color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                          }}
                        >
                          {mode === 'delivery' ? (
                            <>
                              <Truck className="w-3.5 h-3.5 stroke-[1.75]" /> Local delivery
                            </>
                          ) : (
                            <>
                              <Store className="w-3.5 h-3.5 stroke-[1.75]" /> Self-pickup
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Free Delivery Meter */}
                  {fulfillment === 'delivery' && (
                    <div
                      className="p-3 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--accent-gold-soft)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      <p className="text-[12px] font-medium tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {totals.amountForFreeDelivery === 0
                          ? 'Free local delivery unlocked'
                          : `Add ₹${totals.amountForFreeDelivery} more for free delivery (₹400+)`}
                      </p>
                      <div className="mt-2 h-1.5 rounded-full bg-black/10 overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ width: `${progressPct}%` }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: 'var(--status-success-dark)' }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Line Items */}
                  <ul className="space-y-3">
                    {cart.map((line) => (
                      <li
                        key={line.lineKey}
                        className="flex gap-3 p-3 rounded-[16px] border"
                        style={{
                          backgroundColor: 'var(--surface-canvas)',
                          borderColor: 'var(--border-card)',
                        }}
                      >
                        <img
                          src={line.imageUrl}
                          alt={line.name}
                          className="w-[68px] h-[68px] rounded-[12px] object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <DietaryIcon type={line.dietary} size="sm" />
                              <h3 className="text-[13.5px] font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                                {line.name}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeLine(line.lineKey)}
                              aria-label={`Remove ${line.name}`}
                              className="text-[#C93B3B] opacity-70 hover:opacity-100 cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                            {line.variantLabel}
                            {line.spice ? ` • ${line.spice}` : ''}
                            {line.addOns.length > 0 ? ` • +${line.addOns.map((a) => a.label).join(', ')}` : ''}
                          </p>
                          {line.note && (
                            <p className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--accent-gold-text)' }}>
                              Note: {line.note}
                            </p>
                          )}

                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-[14px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                              ₹{line.unitPrice * line.quantity}
                            </span>

                            <div
                              className="h-7 px-1 rounded-full border inline-flex items-center gap-2"
                              style={{
                                borderColor: 'var(--border-hairline)',
                                backgroundColor: 'var(--surface-card)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => updateLineQty(line.lineKey, -1)}
                                aria-label={`Decrease ${line.name}`}
                                className="w-5 h-5 flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-[12px] font-bold tabular-nums min-w-[14px] text-center">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateLineQty(line.lineKey, 1)}
                                aria-label={`Increase ${line.name}`}
                                className="w-5 h-5 flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Coupon Input */}
                  <div
                    className="p-3.5 rounded-[16px] border"
                    style={{
                      backgroundColor: 'var(--surface-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <TicketPercent className="w-4 h-4 stroke-[1.75]" style={{ color: 'var(--brand-saffron, #D45D1E)' }} />
                      <span className="text-[12.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Apply promo code
                      </span>
                    </div>

                    {couponCode ? (
                      <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#1E8E5A]/15 border border-[#1E8E5A]/35">
                        <span className="text-[12.5px] font-medium tabular-nums" style={{ color: 'var(--brand-primary-text)' }}>
                          {couponCode} applied (-₹{totals.discountAmount})
                        </span>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="text-[11.5px] font-medium underline cursor-pointer"
                          style={{ color: 'var(--brand-crimson, #A32920)' }}
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <input
                          type="text"
                          value={codeInput}
                          onChange={(e) => setCodeInput(e.target.value)}
                          placeholder="SAVE20 or FIRST50"
                          className="flex-1 h-9 px-3 rounded-[10px] border text-[12.5px] outline-none"
                          style={{
                            borderColor: 'var(--border-input)',
                            backgroundColor: 'var(--surface-card)',
                            color: 'var(--text-primary)',
                          }}
                        />
                        <button
                          type="submit"
                          className="h-9 px-4 rounded-[10px] text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: 'var(--brand-primary)',
                            color: 'var(--on-primary)',
                          }}
                        >
                          Apply
                        </button>
                      </form>
                    )}

                    {couponFeedback && !couponCode && (
                      <p
                        className="mt-1.5 text-[11px] font-semibold"
                        style={{ color: couponFeedback.ok ? 'var(--brand-primary-text)' : 'var(--status-danger)' }}
                      >
                        {couponFeedback.msg}
                      </p>
                    )}
                    <div className="mt-2 flex gap-2">
                      {BRAND.coupons.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => {
                            const res = applyCoupon(c.code);
                            setCouponFeedback({ ok: res.ok, msg: res.message });
                          }}
                          className="px-2 py-0.5 rounded-md border border-dashed text-[10px] font-bold cursor-pointer hover:opacity-80"
                          style={{
                            borderColor: 'var(--accent-gold)',
                            color: 'var(--accent-gold-text)',
                          }}
                        >
                          Use {c.code}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bill Summary */}
                  <div className="space-y-2 text-[13px] pt-1">
                    <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                      <span>Item subtotal</span>
                      <span className="font-medium tabular-nums">₹{totals.subtotal}</span>
                    </div>
                    {totals.discountAmount > 0 && (
                      <div className="flex justify-between font-medium" style={{ color: 'var(--brand-primary-text)' }}>
                        <span>Promo discount ({couponCode})</span>
                        <span className="tabular-nums">-₹{totals.discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                      <span>Delivery fee ({fulfillment === 'pickup' ? 'pickup' : 'local'})</span>
                      <span className="font-medium tabular-nums">
                        {totals.deliveryFee === 0 ? 'Free' : `₹${totals.deliveryFee}`}
                      </span>
                    </div>
                    <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                      <span>Packaging fee</span>
                      <span className="font-medium tabular-nums">₹{totals.platformFee}</span>
                    </div>
                    <div
                      className="flex justify-between pt-2.5 mt-2 border-t text-[16px] font-semibold"
                      style={{ borderColor: 'var(--border-divider)', color: 'var(--text-primary)' }}
                    >
                      <span>Grand total</span>
                      <span className="tabular-nums">₹{totals.total}</span>
                    </div>
                  </div>

                  {/* Split-the-Bill Calculator */}
                  <div
                    className="p-3.5 rounded-[16px] border space-y-2.5"
                    style={{
                      backgroundColor: 'var(--surface-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <Users className="w-3.5 h-3.5 stroke-[1.75]" style={{ color: 'var(--brand-saffron, #D45D1E)' }} />
                        Split the bill
                      </span>
                      <span
                        className="text-[12px] font-semibold tabular-nums"
                        style={{
                          color: perPersonAmount ? 'var(--brand-saffron-text, #9E3F0E)' : 'var(--text-muted)',
                        }}
                      >
                        {perPersonAmount && splitCount
                          ? `₹${perPersonAmount} per person`
                          : 'Pick group size'}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Split bill by number of people">
                      {[2, 3, 4, 5, 6].map((n) => {
                        const active = splitCount === n;
                        return (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setSplitCount(active ? null : n)}
                            aria-pressed={active}
                            className="h-8 rounded-[10px] border text-[12px] font-medium tabular-nums transition-colors cursor-pointer active:scale-[0.97]"
                            style={{
                              backgroundColor: active ? 'var(--brand-primary)' : 'var(--surface-card)',
                              borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                              color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                            }}
                          >
                            {n}
                          </button>
                        );
                      })}
                    </div>
                    {perPersonAmount && splitCount && (
                      <p className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        ₹{totals.total} divided equally among {splitCount} diners (rounded up to the nearest rupee)
                      </p>
                    )}
                  </div>
                </div>

                {/* Sticky Checkout CTA + Copy Summary */}
                <div
                  className="p-4 border-t space-y-2"
                  style={{ borderColor: 'var(--border-divider)', backgroundColor: 'var(--surface-card)' }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setActivePage('checkout');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full h-11 rounded-full flex items-center justify-center gap-2 text-[13.5px] font-semibold cursor-pointer transition-[transform,opacity] active:scale-[0.98] hover:opacity-92 tabular-nums"
                    style={{
                      backgroundColor: 'var(--brand-primary)',
                      color: 'var(--on-primary)',
                    }}
                  >
                    Proceed to checkout — ₹{totals.total}
                    <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full h-9 rounded-full border flex items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer transition-colors hover:bg-[var(--surface-subtle)] active:scale-[0.98]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: summaryCopied ? 'var(--brand-primary-text)' : 'var(--text-secondary)',
                      backgroundColor: 'var(--surface-canvas)',
                    }}
                  >
                    {summaryCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2]" /> Copied summary
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 stroke-[1.75]" /> Copy order summary
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
