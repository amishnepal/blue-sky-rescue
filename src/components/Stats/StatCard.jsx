import useCountUp from '../../hooks/useCountUp';

/* ---- Icon components ---- */
const icons = {
  volunteers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  missions: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  people: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  districts: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),
};

function StatCard({ icon, value, suffix, label, started }) {
  const displayed = useCountUp(value, started);

  return (
    <div className="flex items-center gap-3 sm:gap-4 bg-white border border-border-light rounded-[10px] shadow-sm px-4 sm:px-6 py-5 h-[100px]">
      {/* Icon */}
      <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#E8F0FE] text-navy flex items-center justify-center">
        {icons[icon]}
      </div>

      {/* Number + label */}
      <div className="min-w-0">
        <p
          className="font-heading text-[22px] sm:text-[28px] font-bold leading-tight text-navy tabular-nums"
          aria-live="off"
          aria-atomic="true"
        >
          {/* Screen readers get the final value only */}
          <span aria-hidden="true">
            {displayed.toLocaleString('en-US')}{suffix}
          </span>
          <span className="sr-only">
            {value.toLocaleString('en-US')}{suffix}
          </span>
        </p>
        <p className="font-body text-sm text-gray-nav mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export default StatCard;
