function About() {
  return (
    <section
      id="about"
      className="bg-white py-16 max-sm:py-10 scroll-mt-20 min-h-[200px]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-[1152px] mx-auto px-10 max-lg:px-6 max-sm:px-5">
        <h2
          id="about-heading"
          className="font-heading text-4xl max-sm:text-3xl font-bold text-navy mb-4"
        >
          About Blue Sky Rescue Nepal
        </h2>
        <div className="max-w-[800px] space-y-4 font-body text-base text-gray-600 leading-relaxed">
          <p>
            Blue Sky Rescue Nepal (BSRN) is a volunteer-driven search and rescue organization
            based in Kathmandu, Nepal. Founded in 2026, we carry out rescue operations across
            35+ districts — responding to earthquakes, floods, landslides, and other natural disasters
            with rapid deployment teams and trained first responders.
          </p>
          <p>
            Our volunteers provide emergency medical aid, disaster relief distribution, evacuation
            support, and community preparedness training. From the Bhote Koshi flood rescue to
            earthquake response in Gorkha, every operation strengthens Nepal's disaster resilience
            and saves lives when it matters most.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
