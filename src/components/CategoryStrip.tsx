import {
  ConciergeBell,
  Sprout,
  Flame,
  UtensilsCrossed,
  Soup,
  Beef,
  CupSoda,
} from 'lucide-react';
import { MENU_CATEGORIES, type CategoryMeta, type MenuCategoryId } from '../data/menu';
import { useStore } from '../context/StoreContext';

function getCatIcon(icon: CategoryMeta['icon']) {
  switch (icon) {
    case 'cloche':
      return ConciergeBell;
    case 'veg-starter':
      return Sprout;
    case 'non-veg-starter':
      return Flame;
    case 'noodles':
      return UtensilsCrossed;
    case 'biryani':
      return Soup;
    case 'tandoor':
      return Beef;
    case 'curry':
      return Soup;
    case 'drink':
      return CupSoda;
  }
}

interface CategoryStripProps {
  onSelect?: (id: MenuCategoryId) => void;
}

export function CategoryStrip({ onSelect }: CategoryStripProps) {
  const { selectedCategory, setSelectedCategory } = useStore();

  return (
    <div
      className="no-scrollbar flex items-center gap-4 sm:gap-6 lg:gap-7 overflow-x-auto py-2 px-1"
      role="tablist"
      aria-label="Menu categories"
    >
      {MENU_CATEGORIES.map((cat) => {
        const Icon = getCatIcon(cat.icon);
        const active = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              setSelectedCategory(cat.id);
              onSelect?.(cat.id);
            }}
            className="group flex flex-col items-center gap-2 shrink-0 cursor-pointer focus-visible:outline-offset-4"
          >
            <span
              className={`relative w-14 h-14 sm:w-[64px] sm:h-[64px] rounded-full flex items-center justify-center border transition-[background-color,border-color,transform] duration-200 active:scale-[0.96] ${
                active
                  ? ''
                  : 'group-hover:bg-[var(--brand-saffron-soft,#FCEFE6)] group-hover:border-[var(--brand-saffron,#D45D1E)]/45'
              }`}
              style={{
                backgroundColor: active ? 'var(--brand-primary)' : 'var(--surface-card)',
                borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                boxShadow: active ? 'var(--shadow-hover)' : 'var(--shadow-card)',
              }}
            >
              <Icon
                className="w-5 h-5 sm:w-[22px] sm:h-[22px] stroke-[1.5]"
                style={{
                  color: active ? 'var(--accent-gold-bright)' : 'var(--text-secondary)',
                }}
              />
              {cat.verifiedCount && (
                <span
                  className="absolute -bottom-1 -right-1 min-w-[20px] h-5 px-1 rounded-full text-[10px] font-semibold tabular-nums flex items-center justify-center border-2"
                  style={{
                    backgroundColor: active ? 'var(--accent-gold, #C48B28)' : 'var(--surface-subtle)',
                    color: active ? 'var(--on-accent, #0D2B1D)' : 'var(--text-secondary)',
                    borderColor: 'var(--surface-canvas)',
                  }}
                >
                  {cat.verifiedCount}
                </span>
              )}
            </span>
            <span
              className="text-[12px] sm:text-[12.5px] whitespace-nowrap transition-colors"
              style={{
                fontWeight: active ? 600 : 500,
                color: active ? 'var(--brand-primary-text)' : 'var(--text-secondary)',
              }}
            >
              {cat.shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
