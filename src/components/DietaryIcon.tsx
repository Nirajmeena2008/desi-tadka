import type { DietaryType } from '../data/menu';

interface DietaryIconProps {
  type: DietaryType;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Standard Indian FSSAI Dietary Indicator (never relies on color alone when showLabel=true)
 */
export function DietaryIcon({ type, showLabel = false, size = 'sm' }: DietaryIconProps) {
  const boxClass = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dotClass = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  const meta =
    type === 'veg'
      ? { color: '#157347', label: 'Veg' }
      : type === 'egg'
        ? { color: '#946200', label: 'Egg' }
        : { color: '#B91C1C', label: 'Non-Veg' };

  return (
    <span
      className="inline-flex items-center gap-1.5 shrink-0"
      title={meta.label}
      aria-label={meta.label}
    >
      <span
        className={`${boxClass} rounded-[3px] border flex items-center justify-center bg-white/95`}
        style={{ borderColor: meta.color }}
      >
        <span className={`${dotClass} rounded-full`} style={{ backgroundColor: meta.color }} />
      </span>
      {showLabel && (
        <span
          className="text-[11px] font-semibold tracking-wide"
          style={{ color: meta.color }}
        >
          {meta.label}
        </span>
      )}
    </span>
  );
}
