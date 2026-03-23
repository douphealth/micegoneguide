import heroImage from "@/assets/hero-home-protection.jpg";
import useScrollReveal from "@/hooks/useScrollReveal";

const HeroSection = () => {
  const headRef = useScrollReveal(0);
  const subRef = useScrollReveal(100);
  const ctaRef = useScrollReveal(200);

  return (
    <section className="relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Protected home interior"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 md:py-36">
        <div className="max-w-2xl">
          <div ref={headRef}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent font-body">
              Evidence-Based Mouse Control
            </p>
            <h1 className="font-display text-3xl font-700 leading-[1.1] text-foreground sm:text-4xl md:text-5xl lg:text-6xl text-balance">
              Find the right guide for your mouse problem
            </h1>
          </div>

          <div ref={subRef}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty font-body">
              Step-by-step removal, prevention, and safety guides tested in real homes. 
              Trusted by thousands of homeowners since 2024.
            </p>
          </div>

          <div ref={ctaRef} className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <a
              href="https://micegoneguide.com/how-to-get-rid-of-mice/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-lg active:scale-[0.97] font-body"
            >
              Get Rid of Mice Now
            </a>
            <a
              href="https://micegoneguide.com/signs-of-mice-infestation/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border border-primary/30 bg-background/60 px-6 py-3 text-sm font-semibold text-primary backdrop-blur-sm transition-shadow hover:shadow-md active:scale-[0.97] font-body"
            >
              Check for Signs First
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
