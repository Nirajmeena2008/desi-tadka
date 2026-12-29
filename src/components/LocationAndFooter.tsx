import { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Accessibility,
  Car,
  Wind,
  ExternalLink,
  Map,
  Copy,
  Check,
  Share2,
} from 'lucide-react';
import { BRAND, getLiveOpenStatus } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { BrandMark } from './BrandMark';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback below */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function LocationAndFooter() {
  const { pushToast } = useStore();
  const status = getLiveOpenStatus();
  const [showLiveIframe, setShowLiveIframe] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${BRAND.coordinates.lat},${BRAND.coordinates.lng}&z=16&output=embed`;

  const handleCopyAddress = async () => {
    const payload = `${BRAND.name} — ${BRAND.addressFull} (${BRAND.plusCode})`;
    const ok = await copyText(payload);
    if (ok) {
      setCopiedAddress(true);
      pushToast({ message: 'Address copied to clipboard', tone: 'success' });
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } else {
      pushToast({ message: 'Could not copy address automatically', tone: 'danger' });
    }
  };

  const handleShareRestaurant = async () => {
    const shareData = {
      title: `${BRAND.name} (${BRAND.hindiName}) — Darbhanga`,
      text: `${BRAND.name}, ${BRAND.addressShort}. Call ${BRAND.phoneDisplay}.`,
      url: typeof window !== 'undefined' ? window.location.href : BRAND.googleMapsUrl,
    };
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
    }
    const ok = await copyText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
    pushToast({
      message: ok ? 'Restaurant details copied to share' : 'Unable to share link',
      tone: ok ? 'success' : 'danger',
    });
  };

  return (
    <footer
      id="location-section"
      className="on-dark relative mt-10 pt-14 pb-24 md:pb-12"
      style={{
        backgroundColor: 'var(--surface-footer)',
        color: 'var(--text-inverse)',
      }}
    >
      {/* Terracotta-to-Brass Hairline Divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(163,41,32,0) 0%, var(--brand-crimson, #A32920) 28%, var(--accent-gold, #C48B28) 52%, var(--brand-saffron, #D45D1E) 76%, rgba(212,93,30,0) 100%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: Contact/Hours + Stylized Darbhanga Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/12">
          {/* Brand + Address + Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <BrandMark inverted showHindi />
              <p
                className="mt-3 inline-flex items-center gap-2 text-[12.5px] font-medium"
                style={{ color: 'var(--accent-gold-bright)' }}
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--brand-crimson, #A32920)' }}
                />
                {BRAND.parentBranding}
              </p>
              <p
                className="mt-2 text-[14px] leading-relaxed"
                style={{ color: 'var(--text-inverse-muted)' }}
              >
                {BRAND.tagline} Serving Darbhanga’s favorite North Indian curries, sizzling
                Indo-Chinese starters, tandoori kebabs and royal dum biryani.
              </p>
            </div>

            <div className="space-y-3 text-[13.5px]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 mt-0.5 shrink-0"
                  strokeWidth={1.65}
                  style={{ color: 'var(--accent-gold-bright)' }}
                />
                <div>
                  <p className="font-medium leading-snug">{BRAND.addressFull}</p>
                  <p className="text-[12px] opacity-75 tabular-nums mt-0.5">
                    Plus Code: {BRAND.plusCode}
                  </p>
                </div>
              </div>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-3 font-semibold tabular-nums hover:underline"
              >
                <Phone
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.65}
                  style={{ color: 'var(--accent-gold-bright)' }}
                />
                {BRAND.phoneDisplay}
              </a>
            </div>

            {/* Opening Hours Table */}
            <div className="rounded-2xl p-4 bg-white/[0.05] border border-white/12">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold">
                  <Clock
                    className="w-4 h-4"
                    strokeWidth={1.65}
                    style={{ color: 'var(--accent-gold-bright)' }}
                  />
                  Opening hours (IST)
                </span>
                <span
                  className="text-[11.5px] font-medium px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: status.isOpen
                      ? 'rgba(52, 211, 153, 0.16)'
                      : 'rgba(248, 113, 113, 0.18)',
                    color: status.isOpen ? '#7CE4B8' : '#FCA5A5',
                  }}
                >
                  {status.label}
                </span>
              </div>
              <dl className="grid grid-cols-1 gap-1 text-[12.5px]">
                {BRAND.hours.map((h) => {
                  const isToday = h.dayIndex === status.dayIndex;
                  return (
                    <div
                      key={h.day}
                      className={`flex justify-between px-2 py-1 rounded-md ${
                        isToday ? 'bg-white/10 font-semibold text-[#FBF6EE]' : 'opacity-80'
                      }`}
                    >
                      <dt>
                        {h.day}
                        {isToday ? ' (Today)' : ''}
                      </dt>
                      <dd className="tabular-nums">{h.hoursLabel}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          {/* Stylized Darbhanga Map + Actions + Amenities */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <div
              className="relative rounded-[20px] overflow-hidden border border-white/15 flex-1 min-h-[280px] sm:min-h-[300px]"
              style={{ backgroundColor: 'var(--surface-map-land)' }}
            >
              {showLiveIframe ? (
                <iframe
                  title="Desi Tadka Darbhanga Location Map"
                  src={mapEmbedUrl}
                  className="w-full h-full min-h-[280px] sm:min-h-[300px] border-0"
                  style={{ backgroundColor: 'var(--surface-map-land)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-full min-h-[280px] sm:min-h-[300px] object-cover block"
                  role="img"
                  aria-label="Stylized map locating Desi Tadka at IT Chowk, Rajkumarganj, Darbhanga"
                >
                  <rect width="600" height="320" fill="var(--surface-map-land)" />
                  <rect x="24" y="24" width="146" height="92" rx="20" fill="var(--surface-map-park)" />
                  <rect x="400" y="192" width="176" height="104" rx="22" fill="var(--surface-map-park)" />
                  <circle cx="348" cy="58" r="28" fill="var(--surface-map-park)" />
                  <path d="M-20 264 L620 94" stroke="var(--surface-map-road)" strokeWidth="18" />
                  <path d="M104 -20 L236 340" stroke="var(--surface-map-road)" strokeWidth="14" />
                  <path d="M-20 156 L620 156" stroke="var(--surface-map-road)" strokeWidth="11" />
                  <path d="M364 -20 L424 340" stroke="var(--surface-map-road)" strokeWidth="12" />
                  <text
                    x="58"
                    y="76"
                    fontSize="11"
                    fontWeight="600"
                    fill="var(--surface-map-label)"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Rajkumarganj Park
                  </text>
                  <text
                    x="434"
                    y="250"
                    fontSize="11"
                    fontWeight="600"
                    fill="var(--surface-map-label)"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Kathalbari
                  </text>
                  <text
                    x="46"
                    y="220"
                    fontSize="11"
                    fontWeight="600"
                    fill="var(--surface-map-label)"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    IT Chowk Road
                  </text>
                  <g transform="translate(294, 156)">
                    <circle r="34" fill="#A32920" opacity="0.16" />
                    <circle r="20" fill="#C48B28" opacity="0.28" />
                    <circle r="13" fill="#0F3322" stroke="#FBF6EE" strokeWidth="3" />
                    <circle r="4.5" fill="#A32920" />
                  </g>
                  <rect x="200" y="96" width="188" height="34" rx="17" fill="#0F3322" />
                  <circle cx="222" cy="113" r="4" fill="#D45D1E" />
                  <text
                    x="301"
                    y="117"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="600"
                    fill="#FBF6EE"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Desi Tadka · IT Chowk
                  </text>
                  <text
                    x="294"
                    y="198"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="var(--surface-map-ink)"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Plus Code: 5V4X+8H · 26.1558°N, 85.8989°E
                  </text>
                </svg>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowLiveIframe((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium shadow-md bg-[#FBF6EE] text-[#122018] cursor-pointer hover:bg-white transition-colors"
                >
                  <Map className="w-3.5 h-3.5" strokeWidth={1.65} />
                  {showLiveIframe ? 'Show stylized map' : 'Load live Google map'}
                </button>
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold shadow-md transition-opacity hover:opacity-92"
                  style={{ backgroundColor: 'var(--accent-gold, #C48B28)', color: '#0D2B1D' }}
                >
                  Open directions
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} />
                </a>
              </div>
            </div>

            {/* Quick Location Utility Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="h-11 px-4 rounded-xl bg-white/[0.06] border border-white/14 hover:bg-white/[0.1] transition-colors inline-flex items-center justify-center gap-2 text-[12.5px] font-medium cursor-pointer"
                style={{ color: 'var(--text-inverse)' }}
              >
                {copiedAddress ? (
                  <Check
                    className="w-4 h-4 shrink-0"
                    strokeWidth={1.75}
                    style={{ color: '#7CE4B8' }}
                  />
                ) : (
                  <Copy
                    className="w-4 h-4 shrink-0"
                    strokeWidth={1.65}
                    style={{ color: 'var(--accent-gold-bright)' }}
                  />
                )}
                <span>{copiedAddress ? 'Address copied' : 'Copy address'}</span>
              </button>

              <button
                type="button"
                onClick={handleShareRestaurant}
                className="h-11 px-4 rounded-xl bg-white/[0.06] border border-white/14 hover:bg-white/[0.1] transition-colors inline-flex items-center justify-center gap-2 text-[12.5px] font-medium cursor-pointer"
                style={{ color: 'var(--text-inverse)' }}
              >
                <Share2
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.65}
                  style={{ color: 'var(--accent-gold-bright)' }}
                />
                <span>Share restaurant</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12px]">
              <div className="p-3 rounded-xl bg-white/[0.05] border border-white/12 flex items-center gap-2.5">
                <Wind
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.65}
                  style={{ color: 'var(--accent-gold-bright)' }}
                />
                <span>AC private lattice booths</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.05] border border-white/12 flex items-center gap-2.5">
                <Accessibility
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.65}
                  style={{ color: 'var(--accent-gold-bright)' }}
                />
                <span>Wheelchair seating and toilet</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.05] border border-white/12 flex items-center gap-2.5">
                <Car
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.65}
                  style={{ color: 'var(--accent-gold-bright)' }}
                />
                <span>Free lot (compact at peak)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] opacity-75">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.hindiName}) — {BRAND.parentBranding}.
          </p>
          <p>IT Chowk, Rajkumarganj, Darbhanga, Bihar 846004</p>
        </div>
      </div>
    </footer>
  );
}
