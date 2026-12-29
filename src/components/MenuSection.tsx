import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ArrowUpDown, MessageCircle, Heart, Check } from 'lucide-react';
import { BRAND } from '../config/brand';
import { MENU_CATEGORIES, MENU_ITEMS, type DietaryType } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { searchMenuItems } from '../utils/fuzzySearch';
import { DishCard } from './DishCard';
import { CategoryStrip } from './CategoryStrip';
import { SmartSearchBar } from './SmartSearchBar';

export function MenuSection() {
  const {
    selectedCategory,
    setSelectedCategory,
    dietaryFilter,
    setDietaryFilter,
    pureVegOnly,
    favorites,
    showFavoritesOnly,
    setShowFavoritesOnly,
    searchQuery,
    setSearchQuery,
    priceSort,
    setPriceSort,
  } = useStore();

  const { verifiedItems, pendingItems, fuzzyHint } = useMemo(() => {
    const q = searchQuery.trim();
    let pool = MENU_ITEMS;
    let hint = '';

    if (q) {
      const fuzzyMatches = searchMenuItems(MENU_ITEMS, q, false);
      pool = fuzzyMatches.map((m) => m.item);
      if (fuzzyMatches.length > 0 && fuzzyMatches.every((m) => m.usedFuzzy)) {
        hint = fuzzyMatches[0].item.name;
      }
    }

    const matches = pool.filter((item) => {
      if (showFavoritesOnly && !favorites.includes(item.id)) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (dietaryFilter !== 'all' && item.dietary !== dietaryFilter) return false;
      return true;
    });

    const sortFn = (a: (typeof MENU_ITEMS)[number], b: (typeof MENU_ITEMS)[number]) => {
      const pa = a.variants[0]?.price ?? 9999;
      const pb = b.variants[0]?.price ?? 9999;
      if (priceSort === 'price-asc') return pa - pb;
      if (priceSort === 'price-desc') return pb - pa;
      if (q) return 0; // preserve fuzzy relevance order
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || b.rating - a.rating;
    };

    return {
      verifiedItems: matches.filter((m) => m.priceVerified).sort(sortFn),
      pendingItems: matches.filter((m) => !m.priceVerified),
      fuzzyHint: hint,
    };
  }, [selectedCategory, dietaryFilter, searchQuery, priceSort, showFavoritesOnly, favorites]);

  const activeCatMeta = MENU_CATEGORIES.find((c) => c.id === selectedCategory);

  const dietaryOptions: { id: 'all' | DietaryType; label: string; dot?: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'veg', label: 'Pure Veg', dot: '#157347' },
    { id: 'non-veg', label: 'Non-Veg', dot: '#B91C1C' },
    { id: 'egg', label: 'Egg', dot: '#946200' },
  ];

  return (
    <section
      id="menu-section"
      className="max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-11 scroll-mt-16"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
        <div>
          <p
            className="text-[12px] font-medium flex items-center gap-2"
            style={{ color: pureVegOnly ? 'var(--brand-primary-text)' : 'var(--accent-gold-text)' }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: pureVegOnly ? 'var(--status-success)' : 'var(--brand-crimson, #A32920)' }}
              aria-hidden="true"
            />
            Interactive digital menu
          </p>
          <h2
            className="mt-0.5 font-display font-semibold text-[24px] sm:text-[32px] leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {showFavoritesOnly
              ? 'Saved dishes'
              : activeCatMeta?.id === 'all'
                ? pureVegOnly
                  ? 'Pure veg menu'
                  : 'Full menu and order online'
                : activeCatMeta?.label}
          </h2>
        </div>

        {/* Search + Sort Bar */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="flex-1 md:w-[270px]">
            <SmartSearchBar compact onNavigateMenu={() => {}} />
          </div>

          <div
            className="h-10 px-2.5 rounded-full border inline-flex items-center gap-1 shrink-0"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <ArrowUpDown className="w-3.5 h-3.5 stroke-[1.75]" style={{ color: 'var(--text-muted)' }} />
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label="Sort dishes by"
              className="bg-transparent text-[12px] font-medium outline-none cursor-pointer pr-1"
              style={{ color: 'var(--text-primary)', backgroundColor: 'var(--surface-card)' }}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Circles Strip */}
      <div className="mb-3">
        <CategoryStrip />
      </div>

      {/* Dietary Pills, Saved Favorites Filter & Count */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b"
        style={{ borderColor: 'var(--border-divider)' }}
      >
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full py-0.5"
          role="group"
          aria-label="Dietary and saved filters"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 mr-0.5 shrink-0 stroke-[1.75]" style={{ color: 'var(--text-muted)' }} />
          {dietaryOptions.map((opt) => {
            const active = dietaryFilter === opt.id && !showFavoritesOnly;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDietaryFilter(opt.id);
                  if (showFavoritesOnly) setShowFavoritesOnly(false);
                }}
                className="relative h-8 px-3 rounded-full border inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors cursor-pointer shrink-0 active:scale-[0.98]"
                style={{
                  borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                  color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                  backgroundColor: active ? 'var(--brand-primary)' : 'var(--surface-card)',
                }}
              >
                {opt.dot && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: active ? '#FFFFFF' : opt.dot }}
                  />
                )}
                {opt.label}
              </button>
            );
          })}

          <span
            className="w-px h-4 mx-0.5 shrink-0"
            style={{ backgroundColor: 'var(--border-divider)' }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            aria-pressed={showFavoritesOnly}
            className="h-8 px-3 rounded-full border inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors cursor-pointer shrink-0 active:scale-[0.98]"
            style={{
              borderColor: showFavoritesOnly ? '#A32920' : 'var(--border-hairline)',
              backgroundColor: showFavoritesOnly ? '#A32920' : 'var(--surface-card)',
              color: showFavoritesOnly ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            <Heart
              className="w-3.5 h-3.5 stroke-[1.75]"
              fill={showFavoritesOnly ? '#FFFFFF' : 'none'}
              style={{ color: showFavoritesOnly ? '#FFFFFF' : 'var(--brand-crimson, #A32920)' }}
            />
            <span>Saved</span>
            <span
              className="tabular-nums text-[11px]"
              style={{ color: showFavoritesOnly ? 'rgba(255,255,255,0.88)' : 'var(--text-muted)' }}
            >
              {favorites.length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[12px] font-medium tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {fuzzyHint && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[8px] text-[11px] font-medium"
              style={{ backgroundColor: 'var(--accent-gold-soft)', color: 'var(--accent-gold-text)' }}
            >
              <Check className="w-3 h-3 stroke-[2]" /> Closest: {fuzzyHint}
            </span>
          )}
          <span>
            {verifiedItems.length} orderable, {pendingItems.length} ask rate
          </span>
        </div>
      </div>

      {/* Compact Verified Dishes Grid / Rows */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedCategory}-${dietaryFilter}-${priceSort}-${showFavoritesOnly ? 'fav' : 'all'}-${searchQuery.length > 0 ? 'q' : 'n'}`}
          initial={{ opacity: 0.55, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.4 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {verifiedItems.length > 0 && (
            <>
              <div className="sm:hidden flex flex-col gap-2">
                {verifiedItems.map((item, idx) => (
                  <DishCard key={item.id} item={item} index={idx} variant="mobile-row" />
                ))}
              </div>
              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {verifiedItems.map((item, idx) => (
                  <DishCard key={item.id} item={item} index={idx} variant="card" />
                ))}
              </div>
            </>
          )}

          {/* Confirmed Specialties */}
          {pendingItems.length > 0 && (
            <div
              className={verifiedItems.length > 0 ? 'mt-9 pt-7 border-t' : ''}
              style={{ borderColor: 'var(--border-divider)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                <div>
                  <h3 className="font-display font-semibold text-[20px] sm:text-[24px]" style={{ color: 'var(--text-primary)' }}>
                    Biryani, tandoor, curries and beverages
                  </h3>
                  <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    Confirmed guest favorites — ask today’s live rate on WhatsApp.
                  </p>
                </div>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Desi Tadka, could you please share today's full menu prices for Biryani, Paneer Tikka, Curries & Beverages?"
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[12px] font-medium shrink-0 self-start transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--status-success-dark)', color: '#FFFFFF' }}
                >
                  <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" /> Ask menu rates
                </a>
              </div>

              <div className="sm:hidden flex flex-col gap-2">
                {pendingItems.map((item, idx) => (
                  <DishCard key={item.id} item={item} index={idx} variant="mobile-row" />
                ))}
              </div>
              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {pendingItems.map((item, idx) => (
                  <DishCard key={item.id} item={item} index={idx} variant="card" />
                ))}
              </div>
            </div>
          )}

          {verifiedItems.length === 0 && pendingItems.length === 0 && (
            <div
              className="rounded-[18px] border p-8 text-center"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-card)',
              }}
            >
              <p className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {showFavoritesOnly ? 'No saved dishes in this filter' : 'No matching dishes found'}
              </p>
              <p className="mt-1 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                {showFavoritesOnly
                  ? 'Tap the heart on any dish to save it here, or switch back to the full menu.'
                  : 'Try clearing your search or toggling the Pure veg switch.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setDietaryFilter('all');
                  setShowFavoritesOnly(false);
                }}
                className="mt-3 h-9 px-4 rounded-full text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
              >
                {showFavoritesOnly ? 'Show all dishes' : 'Reset filters'}
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
