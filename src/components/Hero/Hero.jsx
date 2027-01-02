import Button from '../Button/Button';
import { heroData } from '../../data/heroData';
import heroImg from '../../assets/blue-sky-hero.webp';

function Hero() {
  const { heading, paragraph, primaryButton, secondaryButton } = heroData;

  return (
    <section className="group relative w-full h-[clamp(380px,50vw,508px)] max-sm:h-auto max-sm:min-h-[400px] overflow-hidden" id="home">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Blue Sky Rescue Nepal volunteers on a mountain rescue mission"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="w-full h-full object-cover object-[center_30%] transition-transform duration-[8s] ease-out group-hover:scale-125"
        />
        <div className="absolute inset-0 bg-navy opacity-70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1152px] mx-auto px-10 max-lg:px-8 max-sm:px-5 max-sm:py-12 h-full flex items-center">
        <div className="max-w-[620px] max-sm:max-w-full">
          <h1 className="font-heading text-[clamp(32px,4vw,48px)] font-bold leading-[1.2] text-white mb-5">
            {heading[0]}
            <br />
            {heading[1]}
          </h1>
          <p className="font-body text-[clamp(15px,1.5vw,18px)] font-normal leading-relaxed text-white/85 mb-8 max-w-[520px] max-sm:mb-7">
            {paragraph}
          </p>
          <div className="flex gap-4 flex-wrap max-sm:flex-col">
            <Button href={primaryButton.href} variant="primary">
              {primaryButton.label}
            </Button>
            <Button href={secondaryButton.href} variant="outline">
              {secondaryButton.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
