import VolunteerForm from './VolunteerForm';
import { volunteerSteps } from '../../data/volunteerData';

const stepIcons = {
  apply: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 12h6" />
      <path d="M9 8h6" />
      <path d="M9 16h3" />
    </svg>
  ),
  train: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  serve: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
};

const circleColors = {
  orange: 'bg-orange text-white',
  blue: 'bg-[#1E9BE9] text-white',
  white: 'bg-white/10 text-white border border-white/20',
};

function Volunteer() {
  return (
    <section
      id="join-us"
      className="bg-[#0B2A4A] py-20 max-sm:py-12 scroll-mt-20"
      aria-labelledby="volunteer-heading"
    >
      <div className="max-w-[1152px] mx-auto px-10 max-lg:px-6 max-sm:px-5">
        <div className="grid grid-cols-[440px_1fr] gap-16 items-start max-lg:grid-cols-1 max-lg:gap-10">

          {/* Left — text + steps */}
          <div>
            <h2
              id="volunteer-heading"
              className="font-heading text-4xl max-sm:text-3xl font-bold text-white leading-[1.2] mb-6"
            >
              Become a<br />Rescue Volunteer
            </h2>
            <p className="font-body text-lg leading-7 text-white/90 mb-10 max-sm:mb-8">
              Stand ready to support communities across Nepal when emergencies
              occur. Every trained volunteer strengthens local resilience.
            </p>

            {/* Steps */}
            <div className="flex flex-col gap-7">
              {volunteerSteps.map((step) => (
                <div key={step.id} className="flex gap-4 items-start">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${circleColors[step.color]}`}
                    aria-hidden="true"
                  >
                    {stepIcons[step.icon]}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm leading-5 text-white/70">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form card */}
          <VolunteerForm />
        </div>
      </div>
    </section>
  );
}

export default Volunteer;
