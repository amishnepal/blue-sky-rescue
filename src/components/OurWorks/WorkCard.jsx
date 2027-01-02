/* ---- Service icons ---- */
const serviceIcons = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  medical: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  ),
  relief: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M12 4v16" />
      <path d="M2 10h20" />
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  boat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M2 20c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
      <path d="M4 16l1.33-4h13.34L20 16" />
      <path d="M12 4v8" />
      <path d="M8 8h8" />
    </svg>
  ),
  handshake: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
    </svg>
  ),
};

/* ---- Pin icon ---- */
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function WorkCard({ image, imageAlt, date, dateTime, location, title, description, services, gallery, onCardClick }) {
  return (
    <article
      onClick={gallery ? onCardClick : undefined}
      className={`group bg-white border border-border-light rounded-xl shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${gallery ? 'cursor-pointer' : ''}`}
    >
      {/* Image */}
      <div className="w-full h-64 max-md:aspect-[16/10] max-md:h-auto overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          width={640}
          height={360}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Body */}
      <div className="p-8 max-sm:p-6 flex flex-col gap-3">
        {/* Date + location row */}
        <div className="flex items-center gap-3 flex-wrap">
          <time
            dateTime={dateTime}
            className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8F0FE] text-navy text-[13px] font-semibold font-body whitespace-nowrap"
          >
            {date}
          </time>
          <span className="inline-flex items-center gap-1 text-gray-nav text-sm font-body">
            <PinIcon />
            {location}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-2xl font-bold text-navy leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="font-body text-base text-gray-600 leading-relaxed">
          {description}
        </p>

        {/* Services */}
        <ul className="flex flex-col gap-2 mt-1">
          {services.map((s) => (
            <li key={s.label} className="flex items-center gap-2.5 text-navy/80 font-body text-sm">
              <span className="text-[#2B7A9E] shrink-0" aria-hidden="true">
                {serviceIcons[s.icon]}
              </span>
              {s.label}
            </li>
          ))}
        </ul>

        {gallery && (
          <button
            type="button"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-orange hover:text-orange/80 transition-colors duration-150 self-start"
          >
            Read More
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    </article>
  );
}

export default WorkCard;
