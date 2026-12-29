import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Receipt,
  ChefHat,
  Bike,
  CheckCircle2,
  Phone,
  Store,
  FastForward,
  MapPin,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { useStore } from '../context/StoreContext';

/**
 * Live Order Tracking View
 * Stylized zero-dependency inline SVG map of IT Chowk / Rajkumarganj, Darbhanga
 * with animated cubic-Bezier scooter rider marker & pulsing 4-stage stepper!
 */
export function OrderTrackingView() {
  const {
    orders,
    activeTrackingOrderId,
    setActivePage,
    advanceOrderStage,
    setOrderStage,
  } = useStore();

  const order = orders.find((o) => o.id === activeTrackingOrderId) || orders[0];

  // Auto-advance demo timer every 9 seconds
  useEffect(() => {
    if (!order || order.stage >= 3) return;
    const t = window.setTimeout(() => {
      advanceOrderStage(order.id);
    }, 9000);
    return () => window.clearTimeout(t);
  }, [order?.id, order?.stage, advanceOrderStage]);

  if (!order) {
    return (
      <section className="max-w-[700px] mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-[30px] font-semibold">No active orders yet</h1>
        <p className="mt-2 text-[14px]" style={{ color: 'var(--text-secondary)' }}>
          Place a direct or demo order to watch live Darbhanga tracking in action.
        </p>
        <button
          type="button"
          onClick={() => setActivePage('home')}
          className="mt-5 h-11 px-6 rounded-full text-[13px] font-bold cursor-pointer"
          style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
        >
          Browse Menu
        </button>
      </section>
    );
  }

  const isPickup = order.fulfillment === 'pickup';
  const stages = isPickup
    ? [
        { label: 'Order Placed', sub: 'Received at counter', icon: Receipt },
        { label: 'Preparing', sub: 'Fresh on the flame', icon: ChefHat },
        { label: 'Ready for Pickup', sub: 'Packed hot & ready', icon: Store },
        { label: 'Picked Up', sub: 'Enjoy your meal!', icon: CheckCircle2 },
      ]
    : [
        { label: 'Order Placed', sub: 'Confirmed by kitchen', icon: Receipt },
        { label: 'Preparing', sub: 'Tossed in hot wok', icon: ChefHat },
        { label: 'On the Way', sub: 'Near Rajkumarganj', icon: Bike },
        { label: 'Delivered', sub: 'Enjoy Desi Tadka!', icon: CheckCircle2 },
      ];

  const etaLabels = isPickup
    ? ['Ready in ~25 min', 'Ready in ~12 min', 'Ready NOW!', 'Picked Up']
    : ['Arriving in ~32 min', 'Arriving in ~20 min', 'Arriving in ~8 min', 'Delivered'];

  // Bezier rider marker coordinates matching the SVG path
  const riderPositions = [
    { x: 112, y: 268 },
    { x: 165, y: 230 },
    { x: 350, y: 158 },
    { x: 478, y: 105 },
  ];
  const riderPos = riderPositions[order.stage] || riderPositions[0];

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 md:pb-14">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => setActivePage('home')}
          className="inline-flex items-center gap-2 text-[13px] font-bold hover:opacity-75 cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold"
            style={{ backgroundColor: 'var(--accent-gold-soft)', color: 'var(--accent-gold-text)' }}
          >
            <span className="relative w-2 h-2 rounded-full live-pulse" style={{ backgroundColor: 'var(--status-success)' }} />
            Demo Live Tracker • {order.id}
          </span>
          {order.stage < 3 && (
            <button
              type="button"
              onClick={() => advanceOrderStage(order.id)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border text-[11px] font-bold cursor-pointer"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
            >
              <FastForward className="w-3 h-3" /> Next Stage
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7-col Stylized Inline SVG Map (Darbhanga — IT Chowk to Destination) */}
        <div
          className="lg:col-span-7 relative rounded-[26px] overflow-hidden border min-h-[340px] sm:min-h-[430px]"
          style={{
            borderColor: 'var(--border-card)',
            backgroundColor: 'var(--surface-map-land)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <svg
            viewBox="0 0 600 380"
            className="w-full h-full block"
            role="img"
            aria-label="Stylized delivery tracking map of IT Chowk, Rajkumarganj, Darbhanga"
          >
            {/* Park & greenery patches */}
            <rect x="24" y="34" width="120" height="84" rx="18" fill="var(--surface-map-park)" />
            <rect x="380" y="240" width="180" height="105" rx="22" fill="var(--surface-map-park)" />
            <circle cx="290" cy="70" r="34" fill="var(--surface-map-park)" />

            {/* Stylized Darbhanga roads */}
            <path d="M-10 310 L620 120" stroke="var(--surface-map-road)" strokeWidth="18" fill="none" />
            <path d="M60 -10 L210 390" stroke="var(--surface-map-road)" strokeWidth="14" fill="none" />
            <path d="M310 -10 L410 390" stroke="var(--surface-map-road)" strokeWidth="12" fill="none" />
            <path d="M-10 185 L620 185" stroke="var(--surface-map-road)" strokeWidth="10" fill="none" />
            <path d="M120 390 Q260 220 510 55" stroke="var(--surface-map-road)" strokeWidth="16" fill="none" />

            {/* Active Delivery Route (Cubic Bezier) */}
            <path
              d="M112 268 C210 210, 320 175, 478 105"
              stroke="var(--border-input)"
              strokeWidth="6"
              strokeDasharray="8 8"
              fill="none"
            />
            <motion.path
              d="M112 268 C210 210, 320 175, 478 105"
              stroke="var(--brand-primary)"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0.08 }}
              animate={{ pathLength: order.stage === 0 ? 0.08 : order.stage === 1 ? 0.28 : order.stage === 2 ? 0.68 : 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Road / Locality Labels */}
            <text x="58" y="318" fontSize="11" fontWeight="700" fill="var(--surface-map-label)" fontFamily="Plus Jakarta Sans, sans-serif">
              IT Chowk
            </text>
            <text x="235" y="176" fontSize="11" fontWeight="600" fill="var(--surface-map-label)" fontFamily="Plus Jakarta Sans, sans-serif">
              Rajkumarganj Rd
            </text>
            <text x="412" y="298" fontSize="11" fontWeight="600" fill="var(--surface-map-label)" fontFamily="Plus Jakarta Sans, sans-serif">
              Kathalbari
            </text>

            {/* Restaurant Pin */}
            <g transform="translate(112, 268)">
              <circle r="14" fill="var(--brand-primary)" />
              <circle r="5" fill="var(--accent-gold-bright)" />
              <text x="-30" y="-22" fontSize="11" fontWeight="800" fill="var(--surface-map-ink)" fontFamily="Plus Jakarta Sans, sans-serif">
                Desi Tadka
              </text>
            </g>

            {/* Destination Pin */}
            <g transform="translate(478, 105)">
              <circle r="16" fill="var(--accent-gold)" opacity="0.24" />
              <circle r="10" fill="var(--status-success-dark)" />
              <circle r="3.5" fill="#FFFFFF" />
              <text x="-26" y="-22" fontSize="11" fontWeight="800" fill="var(--surface-map-ink)" fontFamily="Plus Jakarta Sans, sans-serif">
                {isPickup ? 'Pickup Counter' : 'Your Door'}
              </text>
            </g>

            {/* Animated Rider Scooter Marker */}
            {!isPickup && (
              <motion.g
                animate={{ x: riderPos.x, y: riderPos.y }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <circle r="22" fill="var(--accent-gold-bright)" opacity="0.26" />
                <circle r="14" fill="var(--brand-primary)" stroke="#FFFFFF" strokeWidth="3" />
                <circle r="4.5" fill="var(--accent-gold-bright)" />
              </motion.g>
            )}
          </svg>

          {/* Floating Map Pill */}
          <div
            className="absolute top-4 left-4 px-3.5 py-2 rounded-2xl border backdrop-blur-md flex items-center gap-2 text-[12px] font-bold"
            style={{
              backgroundColor: 'var(--surface-nav-glass)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <MapPin className="w-4 h-4" style={{ color: 'var(--accent-gold-text)' }} />
            <span>{isPickup ? BRAND.addressShort : order.address || 'Darbhanga'}</span>
          </div>
        </div>

        {/* Right 5-col Live Timeline Card */}
        <div
          className="lg:col-span-5 rounded-[26px] border p-6 sm:p-7 flex flex-col justify-between gap-6"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-card)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]" style={{ color: 'var(--accent-gold-text)' }}>
              {isPickup ? 'Self-Pickup Status' : 'Live Delivery Status'}
            </p>
            <h1 className="mt-1 font-display font-semibold text-[30px] leading-tight" style={{ color: 'var(--text-primary)' }}>
              {etaLabels[order.stage]}
            </h1>
            <p className="mt-1 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
              Order <strong>{order.id}</strong> • {order.items.reduce((s, i) => s + i.quantity, 0)} items • ₹{order.total}
            </p>

            {/* 4-Stage Stepper */}
            <ol className="mt-7 space-y-5">
              {stages.map((st, idx) => {
                const Icon = st.icon;
                const done = idx < order.stage;
                const current = idx === order.stage;
                return (
                  <li key={st.label} className="relative flex items-start gap-4">
                    {idx < stages.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[17px] top-9 w-[2px] h-7"
                        style={{
                          backgroundColor: done ? 'var(--brand-primary)' : 'var(--border-divider)',
                        }}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setOrderStage(order.id, idx)}
                      aria-label={`Set status to ${st.label}`}
                      className={`relative w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                        current ? 'live-pulse' : ''
                      }`}
                      style={{
                        backgroundColor:
                          done || current ? 'var(--brand-primary)' : 'var(--surface-subtle)',
                        color: done || current ? '#FFFFFF' : 'var(--text-muted)',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                    <div className="pt-0.5">
                      <p
                        className="text-[14px] font-bold"
                        style={{
                          color: done || current ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {st.label}
                      </p>
                      <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                        {st.sub}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Kitchen / Rider Call Strip */}
          <div
            className="p-4 rounded-2xl border flex items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--surface-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <p className="text-[13px] font-bold">{isPickup ? 'Desi Tadka Counter' : 'Desi Tadka Express'}</p>
              <p className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>
                {BRAND.phoneDisplay} • IT Chowk
              </p>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--status-success-dark)', color: '#FFFFFF' }}
              aria-label="Call restaurant"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
