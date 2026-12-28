import WorkCard from './WorkCard';
import { ourWorksData } from '../../data/ourWorksData';

function OurWorks() {
  return (
    <section
      id="our-works"
      className="bg-bg py-20 max-sm:py-12 scroll-mt-20"
      aria-labelledby="our-works-heading"
    >
      <div className="max-w-[1152px] mx-auto px-10 max-lg:px-6 max-sm:px-5">
        <h2
          id="our-works-heading"
          className="font-heading text-4xl max-sm:text-3xl font-bold text-navy mb-10 max-sm:mb-8"
        >
          Our Works
        </h2>

        <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
          {ourWorksData.map((work) => (
            <WorkCard key={work.id} {...work} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurWorks;
