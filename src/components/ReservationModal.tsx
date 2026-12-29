import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Calendar, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useStore } from '../context/StoreContext';

const TIME_SLOTS = ['12:30 PM', '1:30 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];
const GUEST_OPTIONS = [2, 4, 6, 8];

export function ReservationModal() {
  const { reserveOpen, setReserveOpen, addReservation, profile } = useStore();
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [seating, setSeating] = useState<'Semi-Private Wooden Lattice Booth' | 'Standard AC Table'>(
    'Semi-Private Wooden Lattice Booth'
  );
  const [name, setName] = useState(() => (profile.name !== 'Guest Diner' ? profile.name : ''));
  const [phone, setPhone] = useState(() => profile.phone || '');
  const [note, setNote] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!reserveOpen) return;
    setConfirmedId(null);
    setError('');
    if (!name && profile.name !== 'Guest Diner') setName(profile.name);
    if (!phone && profile.phone) setPhone(profile.phone);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReserveOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reserveOpen, setReserveOpen]);

  const validate = () => {
    if (!name.trim()) return 'Please enter your name';
    if (!/^\d{10}$/.test(phone.replace(/\D/g, '').slice(-10)))
      return 'Please enter a valid 10-digit mobile number';
    return '';
  };

  const handleBook = (sendWa: boolean) => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError('');
    const saved = addReservation({
      name: name.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      guests,
      seating,
      note: note.trim() || undefined,
    });
    setConfirmedId(saved.id);

    if (sendWa) {
      const msg = [
        `*Table Reservation Request — ${BRAND.name} (${saved.id})*`,
        `Name: ${saved.name}`,
        `Phone: ${saved.phone}`,
        `Date: ${saved.date}`,
        `Time: ${saved.timeSlot}`,
        `Guests: ${saved.guests === 8 ? '8+' : saved.guests}`,
        `Seating: ${saved.seating}`,
        saved.note ? `Note: ${saved.note}` : null,
      ]
        .filter(Boolean)
        .join('\n');
      window.open(
        `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  return (
    <AnimatePresence>
      {reserveOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a Table or Private Booth"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReserveOpen(false)}
            className="absolute inset-0 bg-[#06180F]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full sm:max-w-[840px] max-h-[92vh] overflow-hidden rounded-t-[28px] sm:rounded-[26px] grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            style={{ backgroundColor: 'var(--surface-card)' }}
          >
            {/* Left Ambiance Photo Panel */}
            <div className="hidden md:block md:col-span-5 relative bg-[#0D2B1D]">
              <img
                src="/images/interior-wood.jpg"
                alt="Cozy AC restaurant booth ambiance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06180F]/95 via-[#06180F]/45 to-[#06180F]/25" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-flex items-center gap-2 text-[12px] font-medium text-[#E6C984]">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--accent-gold-bright, #D6A03E)' }}
                    aria-hidden="true"
                  />
                  Skip the dinner rush
                </span>
                <h3 className="mt-1.5 font-display font-semibold text-[24px] leading-snug">
                  Reserve a wooden lattice booth
                </h3>
                <p className="mt-2 text-[12.5px] text-white/80 leading-relaxed">
                  Compact seating gets lively during evening rush. Reserve ahead for semi-private
                  couple &amp; family booths in full AC comfort.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="md:col-span-7 p-5 sm:p-6 overflow-y-auto max-h-[88vh]">
              <div className="flex items-start justify-between gap-2 mb-5">
                <div>
                  <h2 className="font-display font-semibold text-[24px]" style={{ color: 'var(--text-primary)' }}>
                    Book a Table / Booth
                  </h2>
                  <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    IT Chowk, Rajkumarganj • {BRAND.phoneDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReserveOpen(false)}
                  aria-label="Close reservation modal"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {confirmedId ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-[#157347] text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-semibold text-[24px]">Request saved</h3>
                  <p className="text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                    Reference <strong className="tabular-nums font-semibold">{confirmedId}</strong> for{' '}
                    <strong className="font-semibold">{guests === 8 ? '8+' : guests} guests</strong> on{' '}
                    <strong className="font-semibold">{date}</strong> at{' '}
                    <strong className="font-semibold">{timeSlot}</strong> ({seating}).
                  </p>
                  <button
                    type="button"
                    onClick={() => setReserveOpen(false)}
                    className="mt-4 h-11 px-6 rounded-full text-[13px] font-semibold cursor-pointer"
                    style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--on-primary)' }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Seating Preference */}
                  <div>
                    <p className="text-[12.5px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Seating preference
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(
                        ['Semi-Private Wooden Lattice Booth', 'Standard AC Table'] as const
                      ).map((opt) => {
                        const active = seating === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSeating(opt)}
                            className="p-3 rounded-[12px] border text-left text-[12px] font-medium transition-colors cursor-pointer"
                            style={{
                              borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                              backgroundColor: active ? 'var(--brand-primary-soft)' : 'transparent',
                              color: active ? 'var(--brand-primary-text)' : 'var(--text-primary)',
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guest Count + Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <p className="text-[12.5px] font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                        <Users className="w-3.5 h-3.5 stroke-[1.75]" /> Guests
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {GUEST_OPTIONS.map((g) => {
                          const active = guests === g;
                          return (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setGuests(g)}
                              className="h-10 rounded-[10px] border text-[13px] font-medium tabular-nums cursor-pointer transition-colors"
                              style={{
                                backgroundColor: active ? 'var(--brand-primary)' : 'transparent',
                                borderColor: active ? 'var(--brand-primary)' : 'var(--border-hairline)',
                                color: active ? 'var(--on-primary)' : 'var(--text-primary)',
                              }}
                            >
                              {g === 8 ? '8+' : g}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="res-date" className="text-[12.5px] font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                        <Calendar className="w-3.5 h-3.5 stroke-[1.75]" /> Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full h-10 px-3 rounded-[10px] border text-[13px] outline-none"
                        style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <p className="text-[12.5px] font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                      <Clock className="w-3.5 h-3.5 stroke-[1.75]" /> Time slot
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className="h-8 px-3 rounded-full border text-[11.5px] font-semibold tabular-nums cursor-pointer"
                            style={{
                              backgroundColor: active ? 'var(--accent-gold-soft)' : 'transparent',
                              borderColor: active ? 'var(--accent-gold)' : 'var(--border-hairline)',
                              color: active ? 'var(--accent-gold-text)' : 'var(--text-secondary)',
                            }}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name *"
                      aria-label="Your name"
                      className="h-10 px-3.5 rounded-xl border text-[13px] outline-none"
                      style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)' }}
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit Mobile *"
                      aria-label="Mobile number"
                      className="h-10 px-3.5 rounded-xl border text-[13px] outline-none"
                      style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)' }}
                    />
                  </div>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note (e.g., Birthday setup, quieter corner)"
                    aria-label="Optional reservation note"
                    className="w-full h-10 px-3.5 rounded-xl border text-[13px] outline-none"
                    style={{ borderColor: 'var(--border-input)', backgroundColor: 'var(--surface-canvas)' }}
                  />

                  {error && (
                    <p className="text-[12px] font-bold text-[#C93B3B]">{error}</p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleBook(true)}
                      className="flex-1 h-11 rounded-full inline-flex items-center justify-center gap-2 text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-92"
                      style={{ backgroundColor: 'var(--status-success-dark)', color: '#FFFFFF' }}
                    >
                      <MessageCircle className="w-4 h-4 stroke-[1.75]" /> Send on WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBook(false)}
                      className="flex-1 h-11 rounded-full text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-92"
                      style={{
                        backgroundColor: 'var(--brand-primary)',
                        color: 'var(--on-primary)',
                      }}
                    >
                      Save request
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
