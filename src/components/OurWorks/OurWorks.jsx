import { useState } from 'react';
import WorkCard from './WorkCard';
import WorkModal from './WorkModal';
import { ourWorksData } from '../../data/ourWorksData';

function OurWorks() {
  const [activeWork, setActiveWork] = useState(null);

  return (
    <section
      id="our-works"
      className="bg-bg py-20 max-sm:py-12 scroll-mt-20"
      aria-labelledby="our-works-heading"
    >
      <div className="max-w-[1152px] mx-auto px-10 max-lg:px-6 max-sm:px-5">
        <h2
          id="our-works-heading"
          className="font-heading text-4xl max-sm:text-3xl font-bold text-navy mb-3"
        >
          Our Rescue Operations
        </h2>
        <p className="text-gray-500 text-lg mb-10 max-sm:mb-8 max-w-[640px]">
          Real search and rescue operations and disaster relief missions led by our trained volunteers across Nepal.
        </p>

        <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
          {ourWorksData.map((work) => (
            <WorkCard key={work.id} {...work} onCardClick={() => setActiveWork(work)} />
          ))}
        </div>
      </div>

      {activeWork && activeWork.gallery && (
        <WorkModal work={activeWork} onClose={() => setActiveWork(null)} />
      )}
    </section>
  );
}

export default OurWorks;
