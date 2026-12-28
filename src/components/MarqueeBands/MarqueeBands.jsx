import Marquee from '../Marquee/Marquee';
import { backBandItems, frontBandItems } from '../../data/marqueeData';

function MarqueeBands() {
  return (
    <section className="relative py-10 max-sm:py-7 bg-bg overflow-hidden" aria-label="Service highlights">
      {/* Back band — navy, rotated +2deg, scrolls right */}
      <div className="relative z-[1] w-[120vw] -ml-[10vw] rotate-2">
        <Marquee items={backBandItems} direction="right" speed={30} variant="back" />
      </div>

      {/* Front band — orange, rotated -2deg, scrolls left, overlaps */}
      <div className="relative z-[2] w-[120vw] -ml-[10vw] -rotate-2 -mt-2.5 max-sm:-mt-1.5">
        <Marquee items={frontBandItems} direction="left" speed={25} variant="front" />
      </div>
    </section>
  );
}

export default MarqueeBands;
