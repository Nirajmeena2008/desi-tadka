import { motion } from 'framer-motion';
import { Plus, Tag, ArrowRight } from 'lucide-react';
import { MENU_ITEMS, type DietaryType, type MenuItem } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { DietaryIcon } from './DietaryIcon';

interface ComboEntryDef {
  itemId: string;
  variantLabel?: string;
}

interface ComboDef {
  id: string;
  title: string;
  tagline: string;
  dietary: Exclude<DietaryType, 'egg'>;
  accentColor: string;
  accentSoft: string;
  accentText: string;
  serves: string;
  entries: ComboEntryDef[];
}

const VERIFIED_COMBO_DEFS: ComboDef[] = [
  {
    id: 'student-hangout-duo',
    title: 'Student hangout duo',
    tagline: 'Wok noodles paired with crispy chilly potato',
    dietary: 'veg',
    accentColor: 'var(--brand-saffron, #D45D1E)',
    accentSoft: 'var(--brand-saffron-soft, #FCEFE6)',
    accentText: 'var(--brand-saffron-text, #9E3F0E)',
    serves: 'Serves 2',
    entries: [
      { itemId: 'veg-hakka-noodles', variantLabel: 'Full' },
      { itemId: 'crispy-chilly-potato', variantLabel: 'Regular' },
    ],
  },
  {
    id: 'paneer-tadka-combo',
    title: 'Paneer tadka combo',
    tagline: 'Half paneer chilly, fried rice and crisp fries',
    dietary: 'veg',
    accentColor: 'var(--brand-primary, #0F3322)',
    accentSoft: 'var(--brand-primary-soft, #E8F0EC)',
    accentText: 'var(--brand-primary-text, #0F3322)',
    serves: 'Serves 2–3',
    entries: [
      { itemId: 'paneer-chilly', variantLabel: 'Half' },
      { itemId: 'veg-fried-rice', variantLabel: 'Full' },
      { itemId: 'finger-chips', variantLabel: 'Regular' },
    ],
  },
  {
    id: 'lollipop-party-platter',
    title: 'Lollipop party platter',
    tagline: 'Six crispy lollipops with smoky chicken chowmein',
    dietary: 'non-veg',
    accentColor: 'var(--brand-crimson, #A32920)',
    accentSoft: 'var(--brand-crimson-soft, #FAEBE9)',
    accentText: 'var(--brand-crimson, #A32920)',
    serves: 'Serves 2–3',
    entries: [
      { itemId: 'chicken-lolly-pop-6pc', variantLabel: '6 Pcs' },
      { itemId: 'chicken-chowmein', variantLabel: 'Full' },
    ],
  },
  {
    id: 'wok-special-feast',
    title: 'Wok special feast',
    tagline: 'Boneless chilly chicken, fried rice and spring roll',
    dietary: 'non-veg',
    accentColor: 'var(--accent-gold, #C48B28)',
    accentSoft: 'var(--accent-gold-soft, #F8F2E4)',
    accentText: 'var(--accent-gold-text, #8A5D12)',
    serves: 'Serves 3',
    entries: [
      { itemId: 'chicken-chilly-bl', variantLabel: 'Half' },
      { itemId: 'chicken-fried-rice', variantLabel: 'Full' },
      { itemId: 'veg-spring-roll', variantLabel: 'Regular' },
    ],
  },
];

interface ResolvedComboLine {
  item: MenuItem;
  variantLabel: string;
  price: number;
}

export function ChefCombos() {
  const { pureVegOnly, addComboToCart, applyCoupon, setCartOpen } = useStore();

  const resolvedCombos = VERIFIED_COMBO_DEFS.filter(
    (combo) => !pureVegOnly || combo.dietary === 'veg'
  )
    .map((combo) => {
      const lines: ResolvedComboLine[] = [];
      for (const entry of combo.entries) {
        const item = MENU_ITEMS.find((m) => m.id === entry.itemId);
        if (!item || !item.priceVerified) return null;
        const variant =
          (entry.variantLabel
            ? item.variants.find(
                (v) => v.label.toLowerCase() === entry.variantLabel!.toLowerCase()
              )
            : item.variants[0]) || item.variants[0];
        if (!variant || variant.price === null) return null;
        lines.push({
          item,
          variantLabel: variant.label,
          price: variant.price,
        });
      }
      const total = lines.reduce((sum, l) => sum + l.price, 0);
      const save20Discount = Math.round((total * 20) / 100);
      const afterSave20 = total - save20Discount;
      return {
        ...combo,
        lines,
        total,
        save20Discount,
        afterSave20,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  if (resolvedCombos.length === 0) return null;

  return (
    <section
      id="chef-combos"
      className="max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 pb-3 scroll-mt-16"
      aria-labelledby="chef-combos-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
        <div>
          <p
            className="text-[12px] font-medium flex items-center gap-2"
            style={{ color: pureVegOnly ? 'var(--brand-primary-text)' : 'var(--brand-crimson, #A32920)' }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--accent-gold, #C48B28)' }}
              aria-hidden="true"
            />
            {pureVegOnly ? 'Veg pairings from our printed menu' : 'Curated from verified menu prices'}
          </p>
          <h2
            id="chef-combos-heading"
            className="mt-0.5 font-display font-semibold text-[22px] sm:text-[28px] leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {pureVegOnly ? 'Veg chef combos' : 'Chef combos'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            applyCoupon('SAVE20');
            setCartOpen(true);
          }}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium hover:opacity-80 transition-opacity cursor-pointer self-start sm:self-auto"
          style={{ color: 'var(--accent-gold-text)' }}
        >
          <Tag className="w-3.5 h-3.5 stroke-[1.75]" />
          Use code SAVE20 at cart for 20% off
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Mobile horizontal snap-scroll rail / Desktop crisp grid */}
      <div
        className={`flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-3.5 px-3.5 pb-1.5 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:overflow-visible ${
          pureVegOnly ? 'sm:grid-cols-2 lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'
        } sm:gap-4`}
      >
        {resolvedCombos.map((combo, idx) => (
          <motion.article
            key={combo.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.32,
              delay: Math.min(idx, 3) * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-[82vw] max-w-[292px] sm:w-auto sm:max-w-none shrink-0 snap-start flex flex-col overflow-hidden rounded-[16px] border transition-shadow duration-200 hover:shadow-[var(--shadow-hover)]"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-card)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Warm culinary top accent bar */}
            <div
              className="h-1 w-full shrink-0"
              style={{ backgroundColor: combo.accentColor }}
              aria-hidden="true"
            />

            {/* Paired dish thumbnail strip */}
            <div
              className={`grid h-[96px] shrink-0 overflow-hidden border-b ${
                combo.lines.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
              }`}
              style={{ borderColor: 'var(--border-divider)' }}
            >
              {combo.lines.map((line, lineIdx) => (
                <div
                  key={`${combo.id}-${line.item.id}`}
                  className="relative h-full overflow-hidden"
                  style={{
                    borderLeft: lineIdx > 0 ? '1px solid var(--surface-card)' : undefined,
                    backgroundColor: 'var(--surface-subtle)',
                  }}
                >
                  <img
                    src={line.item.imageUrl}
                    alt={line.item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <DietaryIcon type={combo.dietary} size="sm" />
                  <h3
                    className="text-[14.5px] font-semibold leading-snug truncate"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {combo.title}
                  </h3>
                </div>
                <span
                  className="text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 tabular-nums"
                  style={{
                    backgroundColor: combo.accentSoft,
                    color: combo.accentText,
                  }}
                >
                  {combo.serves}
                </span>
              </div>

              <p
                className="mt-1 text-[12px] leading-snug"
                style={{ color: 'var(--text-secondary)' }}
              >
                {combo.tagline}
              </p>

              {/* Verified itemized sum */}
              <ul
                className="mt-3 pt-2.5 border-t space-y-1 text-[11.5px]"
                style={{ borderColor: 'var(--border-divider)' }}
              >
                {combo.lines.map((line) => (
                  <li
                    key={`${combo.id}-line-${line.item.id}`}
                    className="flex items-center justify-between gap-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span className="truncate">
                      {line.item.name}
                      {line.variantLabel === 'Half' || line.variantLabel === '6 Pcs'
                        ? ` (${line.variantLabel})`
                        : ''}
                    </span>
                    <span className="tabular-nums shrink-0 font-medium" style={{ color: 'var(--text-primary)' }}>
                      ₹{line.price}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Totals + SAVE20 preview + Add combo CTA */}
              <div
                className="mt-auto pt-3 border-t flex flex-col gap-2.5"
                style={{ borderColor: 'var(--border-divider)' }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <p
                      className="text-[17px] font-semibold tabular-nums leading-none"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      ₹{combo.total}
                    </p>
                    <p
                      className="mt-1 text-[11px] tabular-nums"
                      style={{ color: 'var(--brand-primary-text)' }}
                    >
                      ₹{combo.afterSave20} with code SAVE20
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addComboToCart(combo.entries)}
                    className="h-9 px-3.5 rounded-[10px] inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer transition-[transform,opacity] active:scale-[0.98] hover:opacity-92 shrink-0"
                    style={{
                      backgroundColor: 'var(--brand-primary)',
                      color: 'var(--on-primary)',
                    }}
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2]" />
                    Add combo
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
