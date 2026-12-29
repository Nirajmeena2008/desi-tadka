import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, RotateCw, ZoomIn, Camera } from 'lucide-react';
import { AUTHENTIC_GALLERY } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { TiltCard3D } from './TiltCard3D';

/**
 * Interactive 3D physical printed menu book with layered page-edge stack,
 * warm spine seam, and dynamic cast shadow shifting across the flip,
 * paired with Desi Tadka's unedited Darbhanga storefront and dish photos.
 */
export function MenuBook3D() {
  const [flipped, setFlipped] = useState(false);
  const { setLightboxImage } = useStore();

  return (
    <section
      id="ambiance-section"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16"
    >
      <div className="jaali-hairline mb-8 sm:mb-10" aria-hidden="true" />

      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <p
            className="inline-flex items-center gap-2 text-[13px] font-medium"
            style={{ color: 'var(--accent-gold-text)' }}
          >
            <span className="brass-dot-divider" aria-hidden="true" />
            Dining room and printed menu
          </p>
          <h2
            className="mt-1.5 font-display font-medium text-[28px] sm:text-[36px] leading-[1.12] tracking-[-0.015em]"
            style={{ color: 'var(--text-primary)' }}
          >
            Wooden lattice booths and real menu prices
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.55] max-w-[580px]" style={{ color: 'var(--text-secondary)' }}>
            Inside our air-conditioned Darbhanga dining room with laser-cut wooden dividers,
            warm pendant lighting, and dishes served on porcelain and brass-handled kadhais.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] border text-[12.5px] font-medium self-start"
          style={{
            backgroundColor: 'var(--brand-crimson-soft)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--brand-crimson)',
          }}
        >
          <Camera className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          Unedited photos from IT Chowk
        </div>
      </div>

      {/* Main Split: Physical 3D Menu Book + Authentic Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Tactile 3D Flippable Printed Menu Book */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="relative perspective-1200 w-full max-w-[336px] sm:max-w-[356px] pb-6">
            {/* Realistic ambient table shadow shifting during the 3D flip */}
            <motion.div
              aria-hidden="true"
              animate={{
                x: flipped ? -14 : 14,
                scaleX: flipped ? 0.96 : 1,
                opacity: flipped ? 0.46 : 0.38,
              }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute bottom-1 inset-x-5 h-7 rounded-full blur-xl"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(16, 12, 8, 0.55) 0%, transparent 72%)',
              }}
            />

            <motion.div
              animate={{
                rotateY: flipped ? 180 : -4,
                rotateX: flipped ? 1 : 1.5,
              }}
              whileHover={{
                rotateY: flipped ? 176 : 4,
              }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              aria-label={flipped ? 'Flip menu book back to cover' : 'Flip menu book to printed price sheet'}
              className="preserve-3d relative aspect-[3/4] w-full rounded-[14px] cursor-pointer"
            >
              {/* Physical spine strip along the left seam */}
              <div
                aria-hidden="true"
                className="absolute inset-y-[2px] left-0 w-[10px] rounded-l-[2px]"
                style={{
                  transform: 'translateX(-5px) rotateY(-90deg)',
                  background: 'linear-gradient(90deg, #240D0B 0%, #4A1C18 45%, #2B100E 100%)',
                  boxShadow: 'inset 0 0 0 1px rgba(196, 139, 40, 0.25)',
                }}
              />

              {/* Layered visible page-edge stack along the right side */}
              <div
                aria-hidden="true"
                className="absolute inset-y-[6px] right-0 w-[10px]"
                style={{
                  transform: 'translateX(5px) rotateY(90deg)',
                  background:
                    'repeating-linear-gradient(90deg, #FBF6EE 0px, #FBF6EE 1px, #DDD1BC 1px, #DDD1BC 2px)',
                  boxShadow: 'inset 0 6px 8px rgba(24, 16, 10, 0.14), inset 0 -6px 8px rgba(24, 16, 10, 0.12)',
                }}
              />

              {/* Recessed bottom page-edge peek for grounded physical thickness */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[6px] bottom-0 h-[10px]"
                style={{
                  transform: 'translateY(5px) rotateX(-90deg)',
                  background:
                    'repeating-linear-gradient(180deg, #FBF6EE 0px, #FBF6EE 1px, #D9CBB4 1px, #D9CBB4 2px)',
                }}
              />

              {/* Front Face: Real Printed Menu Cover */}
              <div
                className="backface-hidden absolute inset-0 rounded-r-[14px] rounded-l-[6px] overflow-hidden border bg-[#3B1816]"
                style={{
                  transform: 'translateZ(5px)',
                  borderColor: 'rgba(196, 139, 40, 0.42)',
                  boxShadow: '0 14px 32px -12px rgba(16, 10, 6, 0.48)',
                }}
              >
                <img
                  src="/images/authentic/menu-cover.jpg"
                  alt="Desi Tadka printed menu cover"
                  className="w-full h-full object-cover"
                />
                {/* Warm left spine seam shadow & subtle hinge crease */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-7"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(16, 8, 6, 0.56) 0%, rgba(16, 8, 6, 0.22) 32%, rgba(255, 244, 224, 0.12) 48%, rgba(16, 8, 6, 0.08) 58%, transparent 100%)',
                  }}
                />
                {/* Inner hairline frame echoing foil-stamped cover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8px] rounded-[8px] border"
                  style={{ borderColor: 'rgba(223, 182, 96, 0.28)' }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/82 via-black/42 to-transparent text-[#FBF6EE]">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#DFB660]">
                    <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                    Printed menu cover
                  </span>
                  <p className="text-[13.5px] font-medium mt-0.5 text-[#FBF6EE]">
                    Tap to open verified dine-in prices
                  </p>
                </div>
              </div>

              {/* Back Face: Verified Printed Menu Page */}
              <div
                className="backface-hidden absolute inset-0 rounded-l-[14px] rounded-r-[6px] overflow-hidden border bg-[#FBF6EE]"
                style={{
                  transform: 'rotateY(180deg) translateZ(5px)',
                  borderColor: 'rgba(196, 139, 40, 0.42)',
                  boxShadow: '0 14px 32px -12px rgba(16, 10, 6, 0.45)',
                }}
              >
                <img
                  src="/images/authentic/printed-menu-page.jpg"
                  alt="Verified printed menu page with 40 dine-in prices"
                  className="w-full h-full object-cover"
                />
                {/* Subtle right-edge binding seam shadow when flipped open */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-7"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(24, 14, 10, 0.34) 0%, rgba(24, 14, 10, 0.1) 45%, transparent 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#0C1913]/92 via-[#0C1913]/55 to-transparent flex items-center justify-between text-[#FBF6EE]">
                  <span className="text-[12.5px] font-medium tabular-nums">40 verified prices</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImage({
                        src: '/images/authentic/printed-menu-page.jpg',
                        title: 'Verified printed menu page',
                        caption: 'Source photograph for all 40 dine-in prices in our online menu.',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[#FBF6EE] text-[#181F1A] text-[12px] font-medium cursor-pointer transition-colors hover:bg-[#F2EAE0] active:scale-[0.98]"
                  >
                    <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Inspect
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border text-[13px] font-medium cursor-pointer transition-colors active:scale-[0.98]"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <RotateCw className="w-4 h-4" strokeWidth={1.5} style={{ color: 'var(--accent-gold-text)' }} />
            {flipped ? 'Show menu cover' : 'Flip to price sheet'}
          </button>
        </motion.div>

        {/* Right: Authentic Photo Grid (Storefront, Dishes, Lattice Booth) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {AUTHENTIC_GALLERY.map((photo, idx) => {
            const isSourceOrReal = photo.tag === 'Real Photo' || photo.tag === 'Source Menu';
            return (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx, 5) * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard3D maxTilt={4.5} className="rounded-[14px]">
                  <button
                    type="button"
                    onClick={() => setLightboxImage(photo)}
                    className="group relative block w-full aspect-[4/3] rounded-[14px] overflow-hidden border text-left cursor-pointer active:scale-[0.985]"
                    style={{
                      borderColor: 'var(--border-card)',
                      boxShadow: 'var(--shadow-card)',
                      transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 160ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/14 to-transparent"
                    />
                    <span
                      className="absolute top-2 left-2 px-2 py-0.5 rounded-[6px] text-[11px] font-medium backdrop-blur-xs"
                      style={
                        isSourceOrReal
                          ? {
                              backgroundColor: 'rgba(163, 41, 32, 0.9)',
                              color: '#FBF6EE',
                            }
                          : {
                              backgroundColor: 'rgba(16, 18, 15, 0.72)',
                              color: '#DFB660',
                              border: '1px solid rgba(223, 182, 96, 0.3)',
                            }
                      }
                    >
                      {photo.tag}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-2.5 text-[#FBF6EE]">
                      <p className="text-[12.5px] font-medium leading-tight">{photo.title}</p>
                      <p className="text-[11px] text-[#E6DFD3] line-clamp-1 mt-0.5">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
