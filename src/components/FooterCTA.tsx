import useScrollReveal from "@/hooks/useScrollReveal";
import footerBg from "@/assets/footer-cta-bg.jpg";

const FooterCTA = () => {
  const ref = useScrollReveal(0);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-32">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={footerBg}
          alt="Protected suburban home at sunset"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <h2 className="font-display text-3xl font-600 text-primary-foreground md:text-4xl text-balance">
          Don't wait — mice multiply fast
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80 font-body text-pretty">
          A single pair can produce over 60 offspring per year. 
          Start with the removal guide and take back your home today.
        </p>
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
          <a
            href="https://micegoneguide.com/how-to-get-rid-of-mice/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-shadow hover:shadow-lg active:scale-[0.97] font-body"
          >
            Start the Removal Guide
          </a>
          <a
            href="https://micegoneguide.com/how-to-keep-mice-away-from-your-home/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-md active:scale-[0.97] font-body"
          >
            Prevent Future Infestations
          </a>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;
