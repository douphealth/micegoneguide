import useScrollReveal from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";
import guideTraps from "@/assets/guide-traps.jpg";
import guideWalls from "@/assets/guide-walls.jpg";
import guideGarage from "@/assets/guide-garage.jpg";

const guides = [
  {
    title: "Best Mouse Traps Compared",
    desc: "Snap traps vs. electronic vs. live catch — which works best for your situation and budget.",
    link: "https://micegoneguide.com/best-mouse-traps/",
    image: guideTraps,
    alt: "Various mouse trap types arranged for comparison",
  },
  {
    title: "Mice in Walls — What to Do",
    desc: "Hear scratching inside walls? Learn how to locate, trap, and prevent wall-dwelling mice.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice-in-walls/",
    image: guideWalls,
    alt: "Interior wall with rodent damage hole",
  },
  {
    title: "Mouse-Proofing Your Garage",
    desc: "Garages are a common entry point. Seal doors, vents, and utility gaps to block access.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice-in-garage/",
    image: guideGarage,
    alt: "Homeowner inspecting garage door seal",
  },
];

const textGuides = [
  {
    title: "Mice vs. Rats — Key Differences",
    desc: "Size, behavior, droppings, and damage patterns — identify which rodent you're dealing with.",
    link: "https://micegoneguide.com/rats-vs-mice-whats-the-difference/",
  },
  {
    title: "Do Ultrasonic Repellers Work?",
    desc: "The truth about ultrasonic mouse repellers — what research says vs. marketing claims.",
    link: "https://micegoneguide.com/electronic-and-ultrasonic-pest-repellers/",
  },
  {
    title: "Essential Oils for Mouse Control",
    desc: "Which essential oils show promise, proper application methods, and realistic expectations.",
    link: "https://micegoneguide.com/peppermint-oil-for-mouse-repellent/",
  },
];

const MoreGuides = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={headRef} className="mb-12 text-center">
          <span className="inline-block rounded-full bg-muted px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">
            Deep Dives
          </span>
          <h2 className="mt-4 font-display text-3xl font-600 text-foreground md:text-4xl text-balance leading-[1.15]">
            More guides
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground font-body text-pretty">
            In-depth articles on specific topics — from trap comparisons to wall infestations.
          </p>
        </div>

        {/* Image cards row */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-5">
          {guides.map((g, i) => {
            const ref = useScrollReveal(i * 80);
            return (
              <a
                key={g.title}
                href={g.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:shadow-xl hover:-translate-y-1 active:scale-[0.98]"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/15 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-600 text-foreground group-hover:text-primary transition-colors">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground font-body text-pretty line-clamp-2">
                    {g.desc}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all font-body">
                    Read guide <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Text-only cards row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {textGuides.map((g, i) => {
            const ref = useScrollReveal((i + 3) * 70);
            return (
              <a
                key={g.title}
                href={g.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition-all duration-200 hover:shadow-md hover:border-primary/25 active:scale-[0.98]"
              >
                <div className="min-w-0">
                  <h3 className="font-body text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {g.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground font-body text-pretty">
                    {g.desc}
                  </p>
                </div>
                <ArrowRight className="ml-auto mt-1 h-4 w-4 shrink-0 text-muted-foreground/40 group-hover:text-primary transition-colors" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MoreGuides;
