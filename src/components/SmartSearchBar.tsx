import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Plus, ArrowRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { searchMenuItems } from '../utils/fuzzySearch';
import { DietaryIcon } from './DietaryIcon';

const FEATURED_BG_DISHES = [
  { name: 'Chicken Lolly Pop (6Pc)', img: '/images/chicken-lollipop.jpg', veg: false },
  { name: 'Paneer Chilly', img: '/images/chilli-paneer.jpg', veg: true },
  { name: 'Veg. Hakka Noodles', img: '/images/hakka-noodles.jpg', veg: true },
  { name: 'Chicken Dum Biryani', img: '/images/hero-biryani.jpg', veg: false },
  { name: 'Veg. Manchurian', img: '/images/manchurian.jpg', veg: true },
  { name: 'Paneer Tikka', img: '/images/paneer-tikka.jpg', veg: true },
  { name: 'Veg. Spring Roll', img: '/images/spring-rolls.jpg', veg: true },
  { name: 'Crispy Chicken Chilly', img: '/images/sticky-chicken.jpg', veg: false },
];

const QUICK_CHIPS = ['Lollipop', 'Paneer Chilly', 'Hakka Noodles', 'Biryani', 'Manchurian', 'Spring Roll'];

interface SmartSearchBarProps {
  onNavigateMenu: () => void;
  compact?: boolean;
}

export function SmartSearchBar({ onNavigateMenu, compact = false }: SmartSearchBarProps) {
  const {
    searchQuery,
    setSearchQuery,
    pureVegOnly,
    addToCart,
    setActiveDishId,
  } = useStore();

  const [focused, setFocused] = useState(false);
  const [bgIdx, setBgIdx] = useState(0);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const bgPool = useMemo(
    () => (pureVegOnly ? FEATURED_BG_DISHES.filter((d) => d.veg) : FEATURED_BG_DISHES),
    [pureVegOnly]
  );

  // Rotate featured dishes subtly in the search bar background
  useEffect(() => {
    const t = window.setInterval(() => {
      setBgIdx((i) => (i + 1) % bgPool.length);
    }, 3000);
    return () => window.clearInterval(t);
  }, [bgPool.length]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const matches = useMemo(
    () => searchMenuItems(MENU_ITEMS, searchQuery, pureVegOnly),
    [searchQuery, pureVegOnly]
  );
  const topMatches = matches.slice(0, 6);
  const usedFuzzy =
    topMatches.length > 0 &&
    (topMatches[0].usedFuzzy ||
      !topMatches[0].item.name.toLowerCase().includes(searchQuery.trim().toLowerCase()));
  const currentBg = bgPool[bgIdx % bgPool.length];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    inputRef.current?.blur();
    onNavigateMenu();
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className={`relative overflow-hidden rounded-full border flex items-center gap-2 transition-[border-color,box-shadow] duration-200 ${
          compact ? 'h-10 px-3' : 'h-10 px-3.5'
        }`}
        style={{
          backgroundColor: 'var(--surface-card)',
          borderColor: focused ? 'var(--accent-gold, #C48B28)' : 'var(--border-hairline)',
          boxShadow: focused ? '0 0 0 3px rgba(196, 139, 40, 0.14)' : 'none',
        }}
      >
        {/* Subtle Animated Dish Image Backdrop on the Right Side when empty */}
        {!searchQuery && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 overflow-hidden opacity-24"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentBg.img}
                src={currentBg.img}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
                style={{
                  maskImage: 'linear-gradient(90deg, transparent 0%, black 58%)',
                  WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 58%)',
                }}
              />
            </AnimatePresence>
          </div>
        )}

        <Search
          className="w-4 h-4 shrink-0 relative z-10"
          strokeWidth={1.65}
          style={{ color: 'var(--text-muted)' }}
        />

        <div className="relative flex-1 min-w-0 z-10 flex items-center">
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onFocus={() => setFocused(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setFocused(false);
                inputRef.current?.blur();
              }
            }}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search dishes (supports spelling corrections)"
            className="w-full bg-transparent text-[13px] outline-none relative z-10"
            style={{ color: 'var(--text-primary)' }}
          />
          {!searchQuery && (
            <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentBg.name}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[12.5px] truncate"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Search <strong className="font-medium">{currentBg.name}</strong>
                </motion.span>
              </AnimatePresence>
            </div>
          )}
        </div>

        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer shrink-0"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        )}
      </form>

      {/* Interactive Dropdown Panel */}
      <AnimatePresence>
        {focused && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 mt-2 rounded-2xl border overflow-hidden z-50 min-w-[280px]"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-card)',
              boxShadow: 'var(--shadow-hover)',
            }}
          >
            {!searchQuery.trim() ? (
              <div className="p-4 space-y-3">
                <p
                  className="text-[12px] font-semibold flex items-center gap-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--brand-saffron, #D45D1E)' }}
                  />
                  Popular searches
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        setSearchQuery(chip);
                        inputRef.current?.focus();
                      }}
                      className="px-3 py-1 rounded-full border text-[12px] font-medium cursor-pointer transition-colors hover:border-[var(--accent-gold)]"
                      style={{
                        backgroundColor: 'var(--surface-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
                <p className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  Spelling tolerant — try “chiken lolipop”, “pneer chily”, or “hakaa nodles”
                </p>
              </div>
            ) : topMatches.length === 0 ? (
              <div className="p-4 text-center">
                <p className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  No dishes matched “{searchQuery}”
                </p>
                <p className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>
                  {pureVegOnly
                    ? 'Pure Veg mode is on. Turn it off to include non-veg items.'
                    : 'Try searching Paneer, Chicken, Noodles, or Biryani.'}
                </p>
              </div>
            ) : (
              <div>
                {usedFuzzy && (
                  <div
                    className="px-3.5 py-2 text-[11.5px] font-medium border-b flex items-center gap-2"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      borderColor: 'var(--border-divider)',
                      color: 'var(--accent-gold-text)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--brand-saffron, #D45D1E)' }}
                    />
                    <span className="truncate">
                      Showing closest match for “{searchQuery}” →{' '}
                      <strong className="font-semibold">{topMatches[0].item.name}</strong>
                    </span>
                  </div>
                )}

                <ul
                  className="divide-y max-h-[300px] overflow-y-auto"
                  style={{ borderColor: 'var(--border-divider)' }}
                >
                  {topMatches.map(({ item }) => {
                    const price = item.variants[0]?.price;
                    return (
                      <li
                        key={item.id}
                        className="flex items-center gap-2.5 px-3 py-2 transition-colors hover:bg-[var(--surface-subtle)]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setFocused(false);
                            setActiveDishId(item.id);
                          }}
                          className="flex-1 min-w-0 flex items-center gap-2.5 text-left cursor-pointer"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <DietaryIcon type={item.dietary} size="sm" />
                              <span
                                className="text-[13px] font-medium truncate"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {item.name}
                              </span>
                            </div>
                            <span
                              className="text-[11.5px] font-medium tabular-nums"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {item.priceVerified && price !== null
                                ? `₹${price}${
                                    item.variants.length > 1 ? ' / ₹' + item.variants[1].price : ''
                                  }`
                                : 'Ask price'}
                            </span>
                          </div>
                        </button>

                        {item.priceVerified && price !== null && (
                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                item,
                                variantLabel: item.variants[0].label,
                                unitPrice: price,
                                spice: item.spiceOptions?.[1] || item.spiceOptions?.[0],
                                addOns: [],
                                quantity: 1,
                              })
                            }
                            aria-label={`Quick add ${item.name}`}
                            className="h-7 px-2.5 rounded-full inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer shrink-0 transition-opacity hover:opacity-90"
                            style={{
                              backgroundColor: 'var(--brand-primary)',
                              color: 'var(--on-primary)',
                            }}
                          >
                            <Plus className="w-3 h-3" strokeWidth={1.85} /> Add
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    setFocused(false);
                    onNavigateMenu();
                  }}
                  className="w-full py-2.5 px-3.5 text-[12.5px] font-medium flex items-center justify-center gap-1.5 border-t cursor-pointer transition-colors hover:bg-[var(--surface-subtle)]"
                  style={{
                    borderColor: 'var(--border-divider)',
                    backgroundColor: 'var(--surface-canvas)',
                    color: 'var(--brand-primary-text)',
                  }}
                >
                  View all {matches.length} result{matches.length === 1 ? '' : 's'} in menu
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.65} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
