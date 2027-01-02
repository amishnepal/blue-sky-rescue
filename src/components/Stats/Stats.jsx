import { useEffect, useRef, useState } from 'react';
import StatCard from './StatCard';
import { statsData } from '../../data/statsData';

function Stats() {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-bg py-12 max-sm:py-8"
      aria-label="Key statistics"
    >
      <div className="max-w-[1152px] mx-auto px-10 max-lg:px-6 max-sm:px-5">
        <h2 className="sr-only">Rescue Operation Impact — Volunteers, Missions &amp; Districts in Nepal</h2>
        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-[480px]:grid-cols-1">
          {statsData.map((stat) => (
            <StatCard
              key={stat.id}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              started={started}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
