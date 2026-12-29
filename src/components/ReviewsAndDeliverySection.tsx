import { motion } from 'framer-motion';
import { Star, Quote, ExternalLink, Clock, Bike } from 'lucide-react';
import { BRAND } from '../config/brand';

function getRatingBarColor(stars: number): string {
  if (stars === 5) return 'var(--status-success, #1E8E5A)';
  if (stars === 4) return 'var(--accent-gold, #C48B28)';
  if (stars === 3) return 'var(--brand-saffron, #D45D1E)';
  return '#B85A4E'; // warm muted terracotta for 1-2 star bars
}

export function ReviewsAndDeliverySection() {
  return (
    <section id="reviews-section" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <p
          className="inline-flex items-center gap-2 text-[12.5px] font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--brand-crimson, #A32920)' }}
          />
          Reviews and delivery
        </p>
        <h2
          className="mt-1.5 font-display font-medium tracking-[-0.015em] text-[28px] sm:text-[36px] leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Rated {BRAND.rating.overall.toFixed(1)} across{' '}
          <span className="tabular-nums">{BRAND.rating.totalReviews.toLocaleString('en-IN')}</span>{' '}
          Google reviews
        </h2>
      </div>

      {/* Rating Breakdown + Verified Testimonials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Left: Google Rating Card */}
        <div
          className="lg:col-span-4 rounded-[20px] border p-6 flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-card)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div>
            <div className="flex items-end gap-3">
              <span
                className="font-display font-medium text-[50px] leading-none tabular-nums"
                style={{ color: 'var(--text-primary)' }}
              >
                {BRAND.rating.overall.toFixed(1)}
              </span>
              <div className="pb-1.5">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4"
                      strokeWidth={1.6}
                      fill={n <= 4 ? 'var(--accent-gold, #C48B28)' : 'none'}
                      style={{ color: 'var(--accent-gold, #C48B28)' }}
                    />
                  ))}
                </div>
                <p
                  className="text-[12px] font-medium mt-1 tabular-nums"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {BRAND.rating.totalReviews.toLocaleString('en-IN')} Google reviews
                </p>
              </div>
            </div>

            {/* Warm Appetizing Histogram Bars */}
            <div className="mt-6 space-y-2.5">
              {BRAND.rating.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2.5 text-[12px]">
                  <span
                    className="w-7 font-medium tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {row.stars}★
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--surface-subtle)' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: getRatingBarColor(row.stars) }}
                    />
                  </div>
                  <span
                    className="w-11 text-right tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {row.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border text-[12.5px] font-medium transition-colors hover:border-[var(--accent-gold)]"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            Read all reviews on Google
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.65} />
          </a>
        </div>

        {/* Right: Verified Testimonial Cards Only */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {BRAND.testimonials.map((t, idx) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[20px] border p-6 flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-card)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-medium"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold-text)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          idx === 0
                            ? 'var(--brand-crimson, #A32920)'
                            : idx === 1
                              ? 'var(--brand-primary)'
                              : 'var(--brand-saffron, #D45D1E)',
                      }}
                    />
                    {t.highlight}
                  </span>
                  <Quote
                    className="w-4 h-4 opacity-30"
                    strokeWidth={1.6}
                    style={{ color: 'var(--accent-gold-text)' }}
                  />
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-current"
                      strokeWidth={1.5}
                      style={{ color: 'var(--accent-gold, #C48B28)' }}
                    />
                  ))}
                </div>
                <p
                  className="text-[13.5px] leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  “{t.quote}”
                </p>
              </div>
              <div
                className="mt-5 pt-3 border-t"
                style={{ borderColor: 'var(--border-divider)' }}
              >
                <p className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {t.name}
                </p>
                <p className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  {t.source}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Order via Delivery Apps Banner */}
      <div
        className="relative overflow-hidden mt-8 rounded-[20px] border p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        style={{
          backgroundColor: 'var(--accent-gold-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, var(--brand-crimson, #A32920), var(--accent-gold, #C48B28), var(--brand-saffron, #D45D1E))',
          }}
        />
        <div>
          <p
            className="inline-flex items-center gap-2 text-[12px] font-medium"
            style={{ color: 'var(--accent-gold-text)' }}
          >
            <Bike className="w-4 h-4" strokeWidth={1.6} />
            Delivery partners
          </p>
          <h3
            className="mt-1 font-display font-medium tracking-[-0.01em] text-[22px] sm:text-[26px]"
            style={{ color: 'var(--text-primary)' }}
          >
            Order direct with zero fees, or on Zomato and Swiggy
          </h3>
          <p className="mt-1 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            Direct WhatsApp orders skip marketplace markups, or open your preferred app below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto shrink-0">
          {BRAND.deliveryPartners.map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noreferrer"
              className="group min-w-[208px] p-4 rounded-2xl border flex items-center justify-between gap-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor:
                  partner.name === 'Zomato'
                    ? 'rgba(226, 55, 68, 0.28)'
                    : 'rgba(212, 93, 30, 0.3)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <p className="text-[15px] font-semibold" style={{ color: partner.color }}>
                  {partner.name}
                </p>
                <p
                  className="text-[12px] mt-1 flex items-center gap-1.5 tabular-nums"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Bike className="w-3.5 h-3.5" strokeWidth={1.6} /> {partner.fee}
                </p>
                <p
                  className="text-[11.5px] mt-0.5 flex items-center gap-1.5 tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Clock className="w-3.5 h-3.5" strokeWidth={1.6} /> {partner.eta}
                </p>
              </div>
              <ExternalLink
                className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity shrink-0"
                strokeWidth={1.65}
                style={{ color: 'var(--text-secondary)' }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
