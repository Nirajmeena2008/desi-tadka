import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, Clock, Minus, Plus, MessageCircle, Share2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { MENU_ITEMS } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { DietaryIcon } from './DietaryIcon';

export function DishDetailModal() {
  const { activeDishId, setActiveDishId, favorites, toggleFavorite, addToCart, pushToast } = useStore();
  const item = MENU_ITEMS.find((m) => m.id === activeDishId) || null;

  const [variantIdx, setVariantIdx] = useState(0);
  const [spice, setSpice] = useState('');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!item) return;
    setVariantIdx(0);
    setSpice(item.spiceOptions?.[1] || item.spiceOptions?.[0] || '');
    setSelectedAddOns([]);
    setNote('');
    setQty(1);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDishId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, setActiveDishId]);

  if (!item) return null;

  const isFav = favorites.includes(item.id);
  const variant = item.variants[variantIdx] || item.variants[0];
  const chosenAddOns = (item.addOns || []).filter((a) => selectedAddOns.includes(a.id));
  const addOnsTotal = chosenAddOns.reduce((s, a) => s + a.priceDelta, 0);
  const lineTotal = variant.price !== null ? (variant.price + addOnsTotal) * qty : null;

  const toggleAddon = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (!item.priceVerified || variant.price === null) return;
    addToCart({
      item,
      variantLabel: variant.label,
      unitPrice: variant.price,
      spice: spice || undefined,
      addOns: chosenAddOns,
      note,
      quantity: qty,
    });
    setActiveDishId(null);
  };

  const whatsappAskUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hi Desi Tadka, please share today's dine-in / takeaway price and availability for *${item.name}*${
      note ? ` (Note: ${note})` : ''
    }.`
  )}`;

  const handleShareDish = async () => {
    const priceSnippet =
      item.priceVerified && variant.price !== null ? ` (₹${variant.price} ${variant.label})` : '';
    const shareText = `${item.name}${priceSnippet} at ${BRAND.name}, Darbhanga — ${window.location.href}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${item.name} — ${BRAND.name}`,
          text: `${item.name}${priceSnippet} at ${BRAND.name}, Darbhanga`,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = shareText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    pushToast({ message: `Shared link copied for ${item.name}`, tone: 'success' });
  };

  const badgeMeta = item.badge
    ? item.badge === 'BESTSELLER'
      ? { label: 'Bestseller', bg: '#A32920', color: '#FFFFFF' }
      : item.badge === "CHEF'S PICK"
        ? { label: "Chef's pick", bg: 'var(--accent-gold, #C48B28)', color: '#141008' }
        : item.badge === 'HALF / FULL'
          ? { label: 'Half / Full', bg: '#B84A14', color: '#FFFFFF' }
          : item.badge === 'ASK PRICE'
            ? { label: 'Ask rate', bg: 'rgba(13, 43, 29, 0.90)', color: '#FFFFFF' }
            : { label: 'Popular', bg: 'var(--brand-primary)', color: 'var(--on-primary)' }
    : null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5"
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveDishId(null)}
          className="absolute inset-0 bg-[#06180F]/60 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full sm:max-w-[820px] max-h-[92vh] sm:max-h-[86vh] overflow-hidden rounded-t-[28px] sm:rounded-[24px] flex flex-col sm:grid sm:grid-cols-12 shadow-2xl"
          style={{ backgroundColor: 'var(--surface-card)' }}
        >
          {/* Left Hero Photo */}
          <div className="relative sm:col-span-5 aspect-[16/10] sm:aspect-auto sm:h-full shrink-0" style={{ backgroundColor: 'var(--surface-subtle)' }}>
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: 'var(--grad-card-top)' }}
            />
            <button
              type="button"
              onClick={() => setActiveDishId(null)}
              aria-label="Close dish details"
              className="sm:hidden absolute top-3.5 left-3.5 w-9 h-9 rounded-full flex items-center justify-center bg-black/55 text-white backdrop-blur-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleShareDish}
                aria-label={`Share ${item.name}`}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/92 backdrop-blur-xs cursor-pointer transition-transform active:scale-[0.92]"
              >
                <Share2 className="w-4 h-4 stroke-[1.75]" style={{ color: '#122018' }} />
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(item.id)}
                aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-white/92 backdrop-blur-xs cursor-pointer transition-transform active:scale-[0.92]"
              >
                <Heart
                  className="w-4 h-4 stroke-[1.75]"
                  fill={isFav ? '#A32920' : 'none'}
                  style={{ color: isFav ? '#A32920' : '#122018' }}
                />
              </button>
            </div>
            {badgeMeta && (
              <span
                className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[8px] text-[11px] font-medium"
                style={{
                  backgroundColor: badgeMeta.bg,
                  color: badgeMeta.color,
                }}
              >
                {badgeMeta.label}
              </span>
            )}
          </div>

          {/* Right Configuration Panel */}
          <div className="sm:col-span-7 flex flex-col max-h-[60vh] sm:max-h-[86vh] overflow-hidden">
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <DietaryIcon type={item.dietary} showLabel size="md" />
                  <h2
                    className="mt-2 font-display font-semibold text-[22px] sm:text-[26px] leading-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDishId(null)}
                  aria-label="Close dish details"
                  className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center shrink-0 hover:bg-black/5 cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
                <span className="inline-flex items-center gap-1 font-bold tabular-nums">
                  <Star className="w-4 h-4 fill-current" style={{ color: 'var(--accent-gold)' }} />
                  {item.rating.toFixed(1)} ({item.reviewCount} ratings)
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-secondary)' }}>
                  <Clock className="w-3.5 h-3.5" />
                  {item.prepTime}
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10.5px] font-bold"
                  style={{
                    backgroundColor: item.priceVerified ? 'var(--brand-primary-soft)' : 'var(--accent-gold-soft)',
                    color: item.priceVerified ? 'var(--brand-primary-text)' : 'var(--accent-gold-text)',
                  }}
                >
                  {item.priceVerified ? 'Verified Menu Price' : 'Confirm Today’s Rate'}
                </span>
              </div>

              <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.description}
              </p>

              {/* Variant Selector */}
              {item.priceVerified && item.variants.length > 0 && (
                <div>
                  <h3 className="text-[12.5px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Portion size
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.variants.map((v, i) => {
                      const active = i === variantIdx;
                      return (
                        <button
                          key={v.label}
                          type="button"
                          onClick={() => setVariantIdx(i)}
                          className="h-10 px-4 rounded-[10px] border text-[13px] font-medium tabular-nums transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--brand-primary)' : 'var(--surface-canvas)',
                            borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                            color: active ? 'var(--on-primary)' : 'var(--text-primary)',
                          }}
                        >
                          {v.label} — ₹{v.price}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Spice Level */}
              {item.priceVerified && item.spiceOptions && item.spiceOptions.length > 0 && (
                <div>
                  <h3 className="text-[12.5px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Spice level
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.spiceOptions.map((opt) => {
                      const active = spice === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSpice(opt)}
                          className="h-9 px-3.5 rounded-full border text-[12px] font-medium transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--brand-saffron-soft, #FCEFE6)' : 'transparent',
                            borderColor: active ? 'var(--brand-saffron, #D45D1E)' : 'var(--border-hairline)',
                            color: active ? 'var(--brand-saffron-text, #9E3F0E)' : 'var(--text-secondary)',
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Optional Add-ons */}
              {item.priceVerified && item.addOns && item.addOns.length > 0 && (
                <div>
                  <h3 className="text-[12.5px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    Optional add-ons
                  </h3>
                  <div className="space-y-2">
                    {item.addOns.map((addon) => {
                      const checked = selectedAddOns.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className="flex items-center justify-between p-3 rounded-[12px] border cursor-pointer transition-colors"
                          style={{
                            borderColor: checked ? 'var(--brand-primary)' : 'var(--border-hairline)',
                            backgroundColor: checked ? 'var(--brand-primary-soft)' : 'transparent',
                          }}
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleAddon(addon.id)}
                              className="accent-[var(--brand-primary)] w-4 h-4"
                            />
                            <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {addon.label}
                            </span>
                          </div>
                          <span className="text-[12.5px] font-medium tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                            +₹{addon.priceDelta}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Cooking Note */}
              <div>
                <label
                  htmlFor="dish-note"
                  className="block text-[12.5px] font-semibold mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Special cooking note (optional)
                </label>
                <textarea
                  id="dish-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., Less oil, extra crispy, no onion..."
                  className="w-full p-3 rounded-xl border text-[13.5px] outline-none resize-none"
                  style={{
                    borderColor: 'var(--border-input)',
                    backgroundColor: 'var(--surface-canvas)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div
              className="p-4 sm:p-5 border-t flex items-center gap-3"
              style={{
                borderColor: 'var(--border-divider)',
                backgroundColor: 'var(--surface-card)',
              }}
            >
              {item.priceVerified && lineTotal !== null ? (
                <>
                  <div
                    className="h-12 px-2 rounded-full border inline-flex items-center gap-3"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-[14px] font-semibold tabular-nums min-w-[18px] text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 h-11 rounded-full text-[13.5px] font-semibold tabular-nums cursor-pointer transition-[transform,opacity] active:scale-[0.98] hover:opacity-92"
                    style={{
                      backgroundColor: 'var(--brand-primary)',
                      color: 'var(--on-primary)',
                    }}
                  >
                    Add to cart — ₹{lineTotal}
                  </button>
                </>
              ) : (
                <a
                  href={whatsappAskUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full h-11 rounded-full flex items-center justify-center gap-2 text-[13.5px] font-semibold transition-opacity hover:opacity-92"
                  style={{ backgroundColor: 'var(--status-success-dark)', color: '#FFFFFF' }}
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                  Ask today’s price on WhatsApp
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
