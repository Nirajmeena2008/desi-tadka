import { MotionConfig, motion } from 'framer-motion';
import { Star, Wind, ShoppingBag, Wallet, ArrowRight, TicketPercent } from 'lucide-react';
import { BRAND } from './config/brand';
import { MENU_ITEMS, POPULAR_VERIFIED_IDS } from './data/menu';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { DishCard } from './components/DishCard';
import { ChefCombos } from './components/ChefCombos';
import { MenuSection } from './components/MenuSection';
import { MenuBook3D } from './components/MenuBook3D';
import { ReviewsAndDeliverySection } from './components/ReviewsAndDeliverySection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { DishDetailModal } from './components/DishDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ReservationModal } from './components/ReservationModal';
import { OverlaysAndToasts } from './components/OverlaysAndToasts';

const MARQUEE_ITEMS = [
  'Chicken Lollipop (6Pc) — ₹285',
  'Paneer Chilly — ₹130 Half / ₹220 Full',
  'AC Semi-Private Wooden Lattice Booths',
  '4.0★ across 1,528+ Google Reviews',
  'Code SAVE20 — 20% Off Direct Orders',
  'Free Local Delivery Above ₹400',
  'Royal Chicken & Mutton Dum Biryani',
  'IT Chowk, Rajkumarganj, Darbhanga',
];

function AppShell() {
  const { activePage, setActivePage, applyCoupon, setCartOpen, setSelectedCategory, pureVegOnly } =
    useStore();

  const popularDishes = pureVegOnly
    ? MENU_ITEMS.filter((m) => m.priceVerified && m.dietary === 'veg')
        .sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || b.rating - a.rating)
        .slice(0, 4)
    : POPULAR_VERIFIED_IDS.map((id) => MENU_ITEMS.find((m) => m.id === id))
        .filter((x): x is (typeof MENU_ITEMS)[number] => Boolean(x))
        .slice(0, 4);

  const scrollToSection = (sectionId: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePromoClick = () => {
    applyCoupon('SAVE20');
    scrollToSection('menu-section');
    window.setTimeout(() => setCartOpen(false), 10);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigateSection={scrollToSection} />

      <main className="flex-1">
        {activePage === 'checkout' ? (
          <CheckoutView />
        ) : activePage === 'tracking' ? (
          <OrderTrackingView />
        ) : (
          <>
            {/* 1. Editorial 3D Hero Carousel */}
            <HeroCarousel onExploreMenu={() => scrollToSection('menu-section')} />

            {/* 2. Compact Highlights Strip */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-1"
              aria-label="Restaurant highlights"
            >
              <div
                className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-[16px] border"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-card)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {[
                  {
                    icon: Star,
                    title: `${BRAND.rating.overall.toFixed(1)}★ Rating`,
                    sub: `${BRAND.rating.totalReviews.toLocaleString('en-IN')}+ happy diners`,
                  },
                  {
                    icon: Wind,
                    title: 'AC Private Booths',
                    sub: 'Wooden lattice dividers',
                  },
                  {
                    icon: ShoppingBag,
                    title: 'Dine-in & Delivery',
                    sub: 'Direct WhatsApp & Apps',
                  },
                  {
                    icon: Wallet,
                    title: 'Value for Money',
                    sub: BRAND.priceRange,
                  },
                ].map((h) => {
                  const Icon = h.icon;
                  return (
                    <div key={h.title} className="flex items-center gap-2.5 px-1 py-0.5">
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: 'var(--accent-gold-soft)' }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold-text)' }} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11.5px] sm:text-[12.5px] font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                          {h.title}
                        </p>
                        <p className="text-[10px] sm:text-[10.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                          {h.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* Compact Sliding Marquee Ticker */}
            <div
              className="marquee-wrap mt-3.5 overflow-hidden border-y py-2 select-none"
              style={{
                background:
                  'linear-gradient(90deg, var(--brand-crimson-soft, #FAEBE9) 0%, var(--brand-primary-soft, #E8F0EC) 50%, var(--brand-saffron-soft, #FCEFE6) 100%)',
                borderColor: 'var(--border-hairline)',
              }}
              aria-hidden="true"
            >
              <div className="marquee-track flex items-center gap-7 text-[12px] font-medium">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                  <span
                    key={`${item}-${i}`}
                    className="inline-flex items-center gap-2.5 whitespace-nowrap"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--accent-gold, #C48B28)' }}
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* 3. Compact Popular Dishes (Snap Rail Mobile + 4-Col Desktop) */}
            <section className="max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-7 sm:pt-9 pb-3">
              <div className="flex items-end justify-between gap-4 mb-3.5">
                <div>
                  <p
                    className="text-[12px] font-medium flex items-center gap-2"
                    style={{ color: pureVegOnly ? 'var(--brand-primary-text)' : 'var(--accent-gold-text)' }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: pureVegOnly ? 'var(--status-success)' : 'var(--brand-saffron, #D45D1E)' }}
                      aria-hidden="true"
                    />
                    {pureVegOnly ? 'Pure veg selection' : 'Guest favorites'}
                  </p>
                  <h2
                    className="mt-0.5 font-display font-semibold text-[22px] sm:text-[28px] leading-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {pureVegOnly ? 'Popular veg dishes' : 'Popular dishes'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    scrollToSection('menu-section');
                  }}
                  className="inline-flex items-center gap-1 text-[12px] sm:text-[12.5px] font-medium hover:opacity-75 transition-opacity cursor-pointer shrink-0"
                  style={{ color: 'var(--brand-primary-text)' }}
                >
                  Full menu <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" />
                </button>
              </div>

              <div className="sm:hidden no-scrollbar -mx-3.5 px-3.5 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1.5">
                {popularDishes.map((item, idx) => (
                  <div key={item.id} className="w-[68vw] max-w-[245px] shrink-0 snap-start">
                    <DishCard item={item} index={idx} variant="card" />
                  </div>
                ))}
              </div>

              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {popularDishes.map((item, idx) => (
                  <DishCard key={item.id} item={item} index={idx} variant="card" />
                ))}
              </div>
            </section>

            {/* 4. Curated Verified Chef Combos */}
            <ChefCombos />

            {/* 5. Compact Weekend Special Promo Banner */}
            <section className="max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="on-dark relative overflow-hidden rounded-[20px] grid grid-cols-1 md:grid-cols-12 min-h-[168px]"
                style={{
                  background:
                    'linear-gradient(102deg, var(--brand-primary-deep, #071A11) 0%, var(--brand-primary, #0F3322) 56%, var(--brand-crimson, #A32920) 100%)',
                  boxShadow: 'var(--shadow-hero)',
                }}
              >
                <div className="md:col-span-8 p-5 sm:px-8 sm:py-6 flex flex-col justify-center relative z-10">
                  <span
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium"
                    style={{ color: 'var(--accent-gold-bright)' }}
                  >
                    <TicketPercent className="w-4 h-4 stroke-[1.75]" /> Weekend special — code SAVE20
                  </span>
                  <h2 className="mt-1 font-display font-semibold text-[22px] sm:text-[30px] leading-tight text-white">
                    Enjoy 20% off on direct orders
                  </h2>
                  <p className="mt-1.5 text-[12.5px] sm:text-[13px] max-w-[460px] text-[#DCE3DF]">
                    Apply <strong>SAVE20</strong> for 20% off verified items, plus free local delivery above ₹400.
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={handlePromoClick}
                      className="group inline-flex items-center gap-2.5 h-10 pl-4 pr-1.5 rounded-full text-[12px] font-semibold transition-transform hover:opacity-95 active:scale-[0.98] cursor-pointer"
                      style={{
                        background: 'var(--grad-cta-gold)',
                        color: '#0D2B1D',
                        boxShadow: 'var(--shadow-gold-glow)',
                      }}
                    >
                      <span>Apply and order</span>
                      <span className="w-7 h-7 rounded-full flex items-center justify-center bg-white text-[#0D2B1D] transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
                      </span>
                    </button>
                  </div>
                </div>

                <div className="hidden md:block md:col-span-4 relative min-h-[168px] overflow-hidden">
                  <img
                    src="/images/paneer-tikka.jpg"
                    alt="Rich brass kadhai paneer curry garnished with cream and coriander"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-24"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(122,36,28,0.92) 0%, rgba(122,36,28,0) 100%)',
                    }}
                  />
                </div>
              </motion.div>
            </section>

            {/* 6. Complete Compact Interactive Digital Menu */}
            <MenuSection />

            {/* 7. Interactive 3D Flippable Menu Book + Genuine Photos */}
            <MenuBook3D />

            {/* 8. Customer Reviews Histogram + Delivery Partners */}
            <ReviewsAndDeliverySection />
          </>
        )}
      </main>

      <LocationAndFooter />

      {/* Global Interactive Modals, Drawers & Toasts */}
      <DishDetailModal />
      <CartDrawer />
      <ReservationModal />
      <OverlaysAndToasts />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </MotionConfig>
  );
}
