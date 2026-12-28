import InfoCard from './InfoCard';
import ValueCard from './ValueCard';
import { infoCards, valueCards } from '../../data/visionMissionData';

function VisionMission() {
  return (
    <section
      id="vision-mission"
      className="bg-[#EBF2FE] py-16 max-sm:py-10 scroll-mt-20"
      aria-labelledby="vision-mission-heading"
    >
      <div className="max-w-[1152px] mx-auto px-10 max-lg:px-6 max-sm:px-5">
        {/* Header row */}
        <div className="flex items-end justify-between gap-6 mb-10 max-sm:mb-8 max-md:flex-col max-md:items-start max-md:gap-4">
          <div>
            <h2
              id="vision-mission-heading"
              className="font-heading-alt text-4xl max-sm:text-3xl font-bold text-navy leading-tight"
            >
              Our Vision, Mission &amp; Core Values
            </h2>
            <p className="font-body text-lg text-slate-500 mt-3 max-w-[610px]">
              Building a disaster-resilient Nepal through trained rescue volunteers, rapid emergency response, and community preparedness programs across every province.
            </p>
          </div>

          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-light bg-white font-body text-sm font-semibold text-navy whitespace-nowrap shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Community-First Response
          </span>
        </div>

        {/* Row 1 — Vision & Mission */}
        <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
          {infoCards.map((card) => (
            <InfoCard key={card.id} {...card} />
          ))}
        </div>

        {/* Core Values label with line */}
        <div className="flex items-center gap-4 mt-12 mb-4 max-sm:mt-10">
          <span className="font-body text-sm font-semibold tracking-[2px] uppercase text-[#3B82F6] whitespace-nowrap">
            Core Values
          </span>
          <div className="flex-1 h-px bg-[#3B82F6]/20" />
        </div>

        {/* Row 2 — Core Values */}
        <ul className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-[480px]:grid-cols-1 list-none p-0">
          {valueCards.map((card) => (
            <ValueCard key={card.id} {...card} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default VisionMission;
