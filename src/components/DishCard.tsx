import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, Minus, Star, MessageCircle } from 'lucide-react';
import { BRAND } from '../config/brand';
import type { MenuItem } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { DietaryIcon } from './DietaryIcon';
import { TiltCard3D } from './TiltCard3D';

interface DishCardProps {
  item: MenuItem;
  index?: number;
  variant?: 'card' | 'mobile-row';
}

function formatBadge(badge: NonNullable<MenuItem['badge']>) {
  switch (badge) {
    case 'BESTSELLER':
      return {
        label: 'Bestseller',
        bg: '#A32920',
        color: '#FFFFFF',
      };
    case "CHEF'S PICK":
      return {
        label: "Chef's pick",
        bg: 'var(--accent-gold, #C48B28)',
        color: '#141008',
      };
    case 'HALF / FULL':
      return {
        label: 'Half / Full',
        bg: '#B84A14',
        color: '#FFFFFF',
      };
    case 'ASK PRICE':
      return {
        label: 'Ask rate',
        bg: 'rgba(13, 43, 29, 0.90)',
        color: '#FFFFFF',
      };
    case 'POPULAR':
    default:
      return {
        label: 'Popular',
        bg: 'var(--brand-primary)',
        color: 'var(--on-primary)',
      };
  }
}

export function DishCard({ item, index = 0, variant = 'card' }: DishCardProps) {
  const {
    favorites,
    toggleFavorite,
    addToCart,
    getItemQuantity,
    decrementItemDefault,
    setActiveDishId,
  } = useStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const isFav = favorites.includes(item.id);
  const qtyInCart = getItemQuantity(item.id);
  const activeVariant = item.variants[selectedVariantIdx] || item.variants[0];
  const hasMultipleVariants = item.variants.length > 1;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.priceVerified || activeVariant.price === null) {
      setActiveDishId(item.id);
      return;
    }
    addToCart({
      item,
      variantLabel: activeVariant.label,
      unitPrice: activeVariant.price,
      spice: item.spiceOptions?.[1] || item.spiceOptions?.[0],
      addOns: [],
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 600);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    decrementItemDefault(item.id);
  };

  const whatsappInquiryUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hi Desi Tadka, could you please share today's price and availability for *${item.name}*?`
  )}`;

  const badgeStyle = item.badge ? formatBadge(item.badge) : null;

  // Compact Horizontal Mobile Row (fits 5-6 dishes per screen)
  if (variant === 'mobile-row') {
    return (
      <motion.article
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.26, delay: Math.min(index, 4) * 0.025, ease: [0.22, 1, 0.36, 1] }}
        className="flex gap-3 p-2.5 rounded-[14px] border transition-colors hover:bg-[var(--surface-elevated)]"
        style={{
          backgroundColor: 'var(--surface-card)',
          borderColor: 'var(--border-card)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="relative w-[78px] h-[78px] rounded-[10px] overflow-hidden shrink-0"
          style={{ backgroundColor: 'var(--surface-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setActiveDishId(item.id)}
            aria-label={`View details for ${item.name}`}
            className="block w-full h-full cursor-pointer"
          >
            <img src={item.imageUrl} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(item.id);
            }}
            aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
            className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center bg-black/45 backdrop-blur-xs cursor-pointer transition-transform active:scale-[0.92]"
          >
            <Heart
              className="w-3 h-3 stroke-[1.75]"
              fill={isFav ? '#DF5A4B' : 'none'}
              style={{ color: isFav ? '#DF5A4B' : '#FFFFFF' }}
            />
          </button>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveDishId(item.id)}
                className="flex items-center gap-1.5 min-w-0 text-left cursor-pointer"
              >
                <DietaryIcon type={item.dietary} size="sm" />
                <h3
                  className="text-[13.5px] font-semibold leading-tight truncate"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.name}
                </h3>
              </button>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium tabular-nums shrink-0" style={{ color: 'var(--text-secondary)' }}>
                <Star className="w-3 h-3 fill-current" style={{ color: 'var(--accent-gold, #C48B28)' }} />
                {item.rating.toFixed(1)}
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] truncate" style={{ color: 'var(--text-secondary)' }}>
              {item.description}
            </p>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              {item.priceVerified && activeVariant.price !== null ? (
                <>
                  <span className="text-[14px] font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    ₹{activeVariant.price}
                  </span>
                  {hasMultipleVariants && (
                    <div className="flex items-center gap-1">
                      {item.variants.map((v, vi) => {
                        const selected = vi === selectedVariantIdx;
                        return (
                          <button
                            key={v.label}
                            type="button"
                            onClick={() => setSelectedVariantIdx(vi)}
                            className="py-0.5 px-1.5 rounded-[6px] text-[10px] font-medium border tabular-nums cursor-pointer transition-colors"
                            style={{
                              backgroundColor: selected ? 'var(--brand-saffron-soft, #FCEFE6)' : 'transparent',
                              borderColor: selected ? 'var(--brand-saffron, #D45D1E)' : 'var(--border-hairline)',
                              color: selected ? 'var(--brand-saffron-text, #9E3F0E)' : 'var(--text-secondary)',
                            }}
                          >
                            {v.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <span className="text-[11px] font-medium" style={{ color: 'var(--accent-gold-text)' }}>
                  Ask rate
                </span>
              )}
            </div>

            {item.priceVerified && activeVariant.price !== null ? (
              qtyInCart > 0 ? (
                <div
                  className="h-7 px-1 rounded-full inline-flex items-center gap-1.5 shrink-0"
                  style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                >
                  <button
                    type="button"
                    onClick={handleDecrement}
                    aria-label={`Decrease ${item.name}`}
                    className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-[11.5px] font-semibold tabular-nums min-w-[12px] text-center">
                    {qtyInCart}
                  </span>
                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    aria-label={`Increase ${item.name}`}
                    className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="h-7 px-3 rounded-full inline-flex items-center gap-1 text-[11.5px] font-medium cursor-pointer active:scale-[0.98] transition-transform shrink-0"
                  style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                >
                  Add <Plus className="w-3 h-3 stroke-[2]" />
                </button>
              )
            ) : (
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-medium border shrink-0 transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--accent-gold-soft)',
                  color: 'var(--accent-gold-text)',
                }}
              >
                <MessageCircle className="w-3 h-3 stroke-[1.75]" /> Ask
              </a>
            )}
          </div>
        </div>
      </motion.article>
    );
  }

  // Compact Editorial 3D-Tilt Card (Desktop Grid + Mobile Popular Horizontal Rail)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.34,
        delay: Math.min(index, 5) * 0.03,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <TiltCard3D maxTilt={4.5} className="h-full rounded-[16px]">
        <article
          className="group h-full flex flex-col overflow-hidden rounded-[16px] border transition-[background-color,box-shadow,border-color] duration-200 hover:shadow-[var(--shadow-hover)]"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-card)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Compact image frame */}
          <div
            className="relative h-[132px] sm:h-[136px] w-full overflow-hidden shrink-0"
            style={{ backgroundColor: 'var(--surface-subtle)' }}
          >
            <button
              type="button"
              onClick={() => setActiveDishId(item.id)}
              aria-label={`View details for ${item.name}`}
              className="block w-full h-full cursor-pointer text-left"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </button>
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'var(--grad-card-top)' }}
            />

            {badgeStyle && (
              <span
                className="absolute top-2 left-2 px-2 py-0.5 rounded-[8px] text-[10.5px] font-medium pointer-events-none"
                style={{
                  backgroundColor: badgeStyle.bg,
                  color: badgeStyle.color,
                }}
              >
                {badgeStyle.label}
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(item.id);
              }}
              aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
              className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-sm cursor-pointer bg-white/92 transition-transform active:scale-[0.9]"
            >
              <Heart
                className="w-3.5 h-3.5 stroke-[1.75]"
                fill={isFav ? '#A32920' : 'none'}
                style={{ color: isFav ? '#A32920' : '#3C4640' }}
              />
            </button>

            <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[8px] text-[10.5px] font-medium backdrop-blur-sm bg-black/60 text-white pointer-events-none tabular-nums">
              <Star className="w-2.5 h-2.5 fill-[#DFB660] text-[#DFB660]" />
              {item.rating.toFixed(1)}
            </span>
          </div>

          {/* Compact card body */}
          <div className="flex flex-col flex-1 p-3">
            <button
              type="button"
              onClick={() => setActiveDishId(item.id)}
              className="flex items-center gap-1.5 min-w-0 text-left cursor-pointer hover:underline decoration-[#C48B28]/60 underline-offset-2"
            >
              <DietaryIcon type={item.dietary} size="sm" />
              <h3
                className="font-semibold leading-snug truncate text-[14px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.name}
              </h3>
            </button>

            <p className="mt-1 text-[11.5px] leading-snug line-clamp-1" style={{ color: 'var(--text-secondary)' }}>
              {item.description}
            </p>

            {hasMultipleVariants && item.priceVerified && (
              <div className="mt-2 flex items-center gap-1">
                {item.variants.map((v, vi) => {
                  const selected = vi === selectedVariantIdx;
                  return (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(vi)}
                      className="flex-1 py-0.5 px-1.5 rounded-[8px] text-[10.5px] font-medium border transition-colors tabular-nums cursor-pointer"
                      style={{
                        backgroundColor: selected ? 'var(--brand-saffron-soft, #FCEFE6)' : 'transparent',
                        borderColor: selected ? 'var(--brand-saffron, #D45D1E)' : 'var(--border-hairline)',
                        color: selected ? 'var(--brand-saffron-text, #9E3F0E)' : 'var(--text-secondary)',
                      }}
                    >
                      {v.label} ₹{v.price}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
              {item.priceVerified && activeVariant.price !== null ? (
                <>
                  <div className="flex items-baseline gap-1.5 leading-none">
                    <span className="font-semibold tabular-nums text-[15px]" style={{ color: 'var(--text-primary)' }}>
                      ₹{activeVariant.price}
                    </span>
                    <span className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                      {activeVariant.label}
                    </span>
                  </div>

                  {qtyInCart > 0 ? (
                    <div
                      className="h-7 px-1 rounded-full inline-flex items-center gap-1.5 border"
                      style={{
                        backgroundColor: 'var(--brand-primary)',
                        borderColor: 'var(--brand-primary)',
                        color: 'var(--on-primary)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={handleDecrement}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[11.5px] font-semibold tabular-nums min-w-[12px] text-center">
                        {qtyInCart}
                      </span>
                      <button
                        type="button"
                        onClick={handleQuickAdd}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleQuickAdd}
                      aria-label={`Add ${item.name} to cart`}
                      className="h-7 px-2.5 rounded-full inline-flex items-center gap-1 text-[11.5px] font-medium cursor-pointer shrink-0 transition-transform active:scale-[0.98]"
                      style={{
                        backgroundColor: justAdded ? 'var(--status-success-dark)' : 'var(--brand-primary)',
                        color: 'var(--on-primary)',
                      }}
                    >
                      {justAdded ? 'Added' : 'Add'}
                      <Plus className="w-3 h-3 stroke-[2]" />
                    </button>
                  )}
                </>
              ) : (
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium" style={{ color: 'var(--accent-gold-text)' }}>
                    Rate on ask
                  </span>
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-medium border transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold-text)',
                    }}
                  >
                    <MessageCircle className="w-3 h-3 stroke-[1.75]" /> Ask
                  </a>
                </div>
              )}
            </div>
          </div>
        </article>
      </TiltCard3D>
    </motion.div>
  );
}
