const icons = {
  eye: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  flag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  ),
};

function InfoCard({ icon, title, tag, text, variant = 'light' }) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`relative rounded-2xl p-10 max-sm:p-7 flex flex-col justify-between min-h-[265px] overflow-hidden border ${
        isDark
          ? 'bg-[#0C1F3A] text-white border-[#0C1F3A]'
          : 'bg-white text-navy border-border-light shadow-sm'
      }`}
    >
      {/* Decorative concentric circles for dark variant */}
      {isDark && (
        <div className="absolute right-[-30px] bottom-[-30px] w-[200px] h-[200px] opacity-[0.07] pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
            <circle cx="100" cy="100" r="35" stroke="white" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="58" stroke="white" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="98" stroke="white" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* Top row: icon + tag */}
      <div className="flex items-start justify-between">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isDark ? 'bg-white/10 text-white' : 'bg-[#E8F0FE] text-navy'
          }`}
          aria-hidden="true"
        >
          {icons[icon]}
        </div>
        <span
          className={`font-body text-xs font-semibold tracking-[1.5px] uppercase mt-1 ${
            isDark ? 'text-white/40' : 'text-slate-400'
          }`}
        >
          {tag}
        </span>
      </div>

      {/* Bottom: title + text */}
      <div className="relative z-10">
        <h3
          className={`font-heading-alt text-[28px] max-sm:text-2xl font-bold leading-tight mb-3 ${
            isDark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
        </h3>
        <p
          className={`font-body text-xl max-sm:text-lg leading-7 ${
            isDark ? 'text-white/70' : 'text-slate-500'
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default InfoCard;
