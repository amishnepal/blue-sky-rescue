/** Small diamond SVG separator */
function Diamond({ className = '' }) {
  return (
    <svg
      className={`shrink-0 opacity-60 ${className}`}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      aria-hidden="true"
    >
      <rect x="6" y="0" width="6" height="6" rx="1" transform="rotate(45 6 6)" fill="currentColor" />
    </svg>
  );
}

const variantStyles = {
  back: {
    band: 'bg-navy text-[rgba(200,210,225,0.6)] h-[43px] max-sm:h-9',
    text: 'font-body text-sm max-sm:text-[11px] font-semibold tracking-[2px] max-sm:tracking-[1.5px] uppercase',
    diamond: 'w-2.5 h-2.5',
    gap: 'gap-5 px-5 max-sm:gap-3.5 max-sm:px-3.5',
  },
  front: {
    band: 'bg-orange text-navy h-[70px] max-sm:h-[52px] shadow-[0_4px_20px_rgba(0,0,0,0.15)]',
    text: 'font-heading text-[clamp(20px,2.5vw,28px)] max-sm:text-lg font-bold tracking-[1.5px] uppercase',
    diamond: 'w-3.5 h-3.5 opacity-50',
    gap: 'gap-5 px-5 max-sm:gap-3.5 max-sm:px-3.5',
  },
};

/**
 * @param {string[]}         items
 * @param {'left' | 'right'} direction
 * @param {number}           speed      seconds
 * @param {'back' | 'front'} variant
 */
function Marquee({ items, direction = 'left', speed = 25, variant = 'back' }) {
  const s = variantStyles[variant];
  const animClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  const renderTrack = (ariaHidden) => (
    <div
      className={`flex items-center shrink-0 min-w-full ${animClass} motion-reduce:paused`}
      aria-hidden={ariaHidden || undefined}
      style={{ '--marquee-speed': `${speed}s` }}
    >
      {items.map((text, i) => (
        <span key={`${text}-${i}`} className={`inline-flex items-center ${s.gap}`}>
          <Diamond className={s.diamond} />
          <span className={`${s.text} ${variant === 'front' && i % 2 === 1 ? 'text-transparent [-webkit-text-stroke:2px_#0B2545]' : ''}`}>
            {text}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`flex w-full overflow-hidden whitespace-nowrap ${s.band}`}>
      {renderTrack(false)}
      {renderTrack(true)}
    </div>
  );
}

export default Marquee;
