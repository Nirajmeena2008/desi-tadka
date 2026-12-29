import { BRAND } from '../config/brand';

interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
  showHindi?: boolean;
}

/**
 * Refined flat botanical & brass mark paired with editorial display serif wordmark
 * and subtle terracotta dot echoing Desi Tadka's storefront signboard.
 */
export function BrandMark({ inverted = false, compact = false, showHindi = false }: BrandMarkProps) {
  const iconSize = compact ? 26 : 32;

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="18"
          cy="18"
          r="16.25"
          stroke={inverted ? 'var(--accent-gold-bright)' : 'var(--accent-gold, #C48B28)'}
          strokeWidth="1.25"
          strokeOpacity={inverted ? '0.62' : '0.52'}
        />
        <path
          d="M11 25C14.6 22.3 19.9 16.9 24.4 10.2"
          stroke={inverted ? 'var(--accent-gold-bright)' : 'var(--accent-gold, #C48B28)'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M15.4 20.6C12.5 19.9 11.2 17.6 11.6 15.3C14.1 15.6 15.7 17.7 15.4 20.6Z"
          fill={inverted ? 'var(--accent-gold-bright)' : 'var(--accent-gold, #C48B28)'}
        />
        <path
          d="M18.8 17.2C16.2 15.8 15.6 13.3 16.5 11.3C18.8 12.2 19.8 14.5 18.8 17.2Z"
          fill={inverted ? 'var(--accent-gold-bright)' : 'var(--accent-gold, #C48B28)'}
          opacity="0.86"
        />
        <path
          d="M17.8 19.7C20.5 20.4 22.7 19.5 24 17.5C21.6 16.5 19.2 17.4 17.8 19.7Z"
          fill={inverted ? 'var(--accent-gold-bright)' : 'var(--accent-gold, #C48B28)'}
          opacity="0.78"
        />
        <circle
          cx="24.5"
          cy="10"
          r="2"
          fill="var(--brand-crimson, #A32920)"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-semibold whitespace-nowrap tracking-[-0.01em] ${
              compact ? 'text-[16px] sm:text-[18px]' : 'text-[17px] sm:text-[22px]'
            }`}
            style={{ color: inverted ? 'var(--text-inverse)' : 'var(--text-primary)' }}
          >
            {BRAND.name}
          </span>
          {showHindi && (
            <span
              className="hidden 2xl:inline text-[11px] font-medium tracking-normal opacity-80 whitespace-nowrap"
              style={{ color: inverted ? 'var(--accent-gold-bright)' : 'var(--accent-gold-text)' }}
            >
              {BRAND.hindiName}
            </span>
          )}
        </div>
        <span
          className={`mt-1 inline-flex items-center gap-1.5 font-sans-ui font-medium whitespace-nowrap ${
            compact ? 'text-[9.5px]' : 'text-[10.5px]'
          }`}
          style={{ color: inverted ? 'var(--text-inverse-muted)' : 'var(--text-muted)' }}
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--brand-crimson, #A32920)' }}
          />
          <span>Darbhanga</span>
        </span>
      </div>
    </div>
  );
}
