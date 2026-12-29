import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { ThreeHeroAmbience } from './ThreeHeroAmbience';

interface HeroCarouselProps {
  onExploreMenu: () => void;
}

const SLIDES = [
  {
    id: 'lollipop',
    script: 'Good food, good mood',
    headline: 'Bold spices.\nCrisp crunch.',
    highlight: 'Worth sharing',
    subtitle:
      "Darbhanga's favorite foil-wrapped Chicken Lollipop, wok-tossed Indo-Chinese starters and sizzling North Indian fare.",
    image: '/images/chicken-lollipop.jpg',
    imageAlt: 'Crispy foil-wrapped Chicken Lollipop plated fresh',
  },
  {
    id: 'biryani',
    script: 'Royal handi aroma',
    headline: 'Steaming handi.\nSaffron rice.',
    highlight: 'Made fresh daily',
    subtitle:
      'Fragrant Chicken and Mutton Dum Biryani served with cool house raita, tangy gravy and crispy fried onions.',
    image: '/images/hero-biryani.jpg',
    imageAlt: 'Steaming copper handi of fragrant biryani on dark table',
  },
  {
    id: 'booths',
    script: 'Cozy AC dining',
    headline: 'Private booths.\nWarm glow.',
    highlight: 'Your table at IT Chowk',
    subtitle:
      'Unwind inside air-conditioned seating with laser-cut wooden lattice dividers at Rajkumarganj.',
    image: '/images/interior-wood.jpg',
    imageAlt: 'Warm wooden interior and emerald cushioned booths',
  },
];

export function HeroCarousel({ onExploreMenu }: HeroCarouselProps) {
  const { colorMode } = useStore();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      ref={heroRef}
      className="max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-2 sm:pt-3"
      aria-label="Featured highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="on-dark hero-grain relative overflow-hidden rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] min-h-[296px] sm:min-h-[364px] lg:min-h-[420px] flex items-center"
        style={{
          backgroundColor: '#0D2B1D',
          boxShadow: 'var(--shadow-hero)',
        }}
      >
        {/* Background Crossfading Photography */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 scale-105 will-change-transform">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center sm:object-right"
            />
          </AnimatePresence>
        </motion.div>

        {/* Warm Candlelit Terracotta-Cardamom Atmospheric Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(12, 22, 16, 0.96) 0%, rgba(16, 36, 26, 0.9) 38%, rgba(30, 26, 20, 0.56) 66%, rgba(12, 24, 18, 0.14) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 56% 78% at 14% 72%, rgba(163, 41, 32, 0.24) 0%, rgba(212, 93, 30, 0.08) 48%, transparent 76%)',
          }}
        />

        {/* Three.js WebGL 3D Jaali Lattice & Golden Spice Ember Canvas */}
        <ThreeHeroAmbience colorMode={colorMode} />

        {/* Subtle Jaali Corner Texture */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/3 opacity-16 jaali-pattern pointer-events-none"
        />

        {/* Content Stack */}
        <motion.div
          style={{ y: contentY }}
          className="relative z-10 w-full px-5 py-7 sm:px-10 sm:py-10 lg:px-14 lg:py-12 will-change-transform"
        >
          <div className="max-w-[580px]">
            {/* Restrained Meta Row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] sm:text-[12px] font-medium border backdrop-blur-sm leading-tight"
                style={{
                  backgroundColor: 'rgba(248, 242, 228, 0.1)',
                  borderColor: 'rgba(226, 194, 122, 0.34)',
                  color: '#F5EFE4',
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--brand-crimson, #A32920)' }}
                />
                <span className="sm:hidden">Bhagwati Sweets &amp; Confectionery</span>
                <span className="hidden sm:inline">{BRAND.parentBranding}</span>
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-[11.5px] font-medium tabular-nums backdrop-blur-sm border border-white/10"
                style={{
                  backgroundColor: 'rgba(10, 22, 16, 0.62)',
                  color: '#F5EFE4',
                }}
              >
                <Star className="w-3 h-3 fill-[#DFB660] text-[#DFB660]" strokeWidth={1.5} />
                {BRAND.rating.overall.toFixed(1)} ({BRAND.rating.totalReviews.toLocaleString('en-IN')}+)
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  className="font-script text-[24px] sm:text-[31px] leading-none mb-2"
                  style={{ color: 'var(--accent-gold-bright)' }}
                >
                  {slide.script}
                </p>

                <h1 className="font-display font-medium tracking-[-0.02em] leading-[1.06] text-[30px] sm:text-[44px] lg:text-[52px] whitespace-pre-line text-[#FBF6EE]">
                  {slide.headline}
                  <span className="block mt-1" style={{ color: 'var(--accent-gold-bright)' }}>
                    {slide.highlight}
                  </span>
                </h1>

                <p className="mt-3 text-[13px] sm:text-[15px] leading-relaxed max-w-[460px] text-[#D7DFDA]">
                  {slide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Single Primary Action: Order */}
            <div className="mt-6">
              <button
                type="button"
                onClick={onExploreMenu}
                className="group inline-flex items-center gap-3 h-11 sm:h-12 pl-6 pr-2 rounded-full text-[13.5px] font-semibold transition-transform active:scale-[0.98] cursor-pointer"
                style={{
                  background: 'var(--grad-cta-gold)',
                  color: '#0D2B1D',
                  boxShadow: '0 8px 24px rgba(10, 18, 12, 0.36)',
                }}
              >
                <span>Order</span>
                <span className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FBF6EE] text-[#0D2B1D] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Minimal Carousel Dots Bottom-Right */}
        <div
          className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-sm bg-[#06180F]/55 border border-white/12"
          role="tablist"
          aria-label="Hero slides"
        >
          {SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${i + 1}: ${s.script}`}
                onClick={() => setIndex(i)}
                className="h-1.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer"
                style={{
                  width: active ? '24px' : '8px',
                  backgroundColor: active ? 'var(--accent-gold-bright)' : 'rgba(255,255,255,0.58)',
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
