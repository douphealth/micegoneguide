import useScrollReveal from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";
import guideRemoval from "@/assets/guide-removal.jpg";
import guideSigns from "@/assets/guide-signs.jpg";
import guidePrevention from "@/assets/guide-prevention.jpg";
import guideRepellents from "@/assets/guide-repellents.jpg";
import guideCleanup from "@/assets/guide-cleanup.jpg";

const guides = [
  {
    title: "How to Get Rid of Mice",
    desc: "Complete step-by-step removal using traps, exclusion, and sanitation — works in 7–14 days.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
    tag: "Most Popular",
    tagColor: "bg-accent text-accent-foreground",
    image: guideRemoval,
    alt: "Homeowner inspecting kitchen for mouse entry points",
  },
  {
    title: "Signs of a Mouse Infestation",
    desc: "Learn to spot droppings, gnaw marks, grease trails, and nesting materials before it gets worse.",
    link: "https://micegoneguide.com/signs-of-mice-infestation/",
    tag: "Start Here",
    tagColor: "bg-primary text-primary-foreground",
    image: guideSigns,
    alt: "Mouse droppings on wooden floor near baseboard",
  },
  {
    title: "How to Keep Mice Away",
    desc: "Seal gaps, secure food, install door sweeps, and set early-warning traps before fall arrives.",
    link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
    tag: "Prevention",
    tagColor: "bg-muted text-foreground",
    image: guidePrevention,
    alt: "Sealing pipe gaps under kitchen sink to prevent mice",
  },
  {
    title: "Natural Mouse Repellents",
    desc: "Peppermint oil, clove, cayenne, and predator urine — what works, what doesn't, and when to upgrade.",
    link: "https://micegoneguide.com/natural-mouse-repellents/",
    tag: "DIY",
    tagColor: "bg-muted text-foreground",
    image: guideRepellents,
    alt: "Natural mouse repellent ingredients including peppermint and essential oils",
  },
  {
    title: "Safe Droppings Cleanup",
    desc: "Bleach protocol, PPE requirements, and disposal steps to avoid hantavirus and salmonella exposure.",
    link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/",
    tag: "Safety",
    tagColor: "bg-accent/20 text-accent",
    image: guideCleanup,
    alt: "Person wearing protective gear cleaning and disinfecting surfaces",
  },
];

const FeaturedGuides = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="bg-muted/30 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={headRef} className="mb-12 text-center">
          <h2 className="font-display text-3xl font-600 text-foreground md:text-4xl text-balance">
            Most popular guides
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground font-body text-pretty">
            The five guides homeowners read most — each one a complete, 
            evidence-based walkthrough you can follow today.
          </p>
        </div>

        {/* Hero card — first guide gets large treatment */}
        {(() => {
          const g = guides[0];
          const ref = useScrollReveal(0);
          return (
            <a
              href={g.link}
              target="_blank"
              rel="noopener noreferrer"
              ref={ref as any}
              className="group mb-6 flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow duration-200 hover:shadow-xl active:scale-[0.99] md:flex-row"
            >
              <div className="relative h-56 overflow-hidden md:h-auto md:w-1/2">
                <img
                  src={g.image}
                  alt={g.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold font-body ${g.tagColor}`}>
                  {g.tag}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 md:w-1/2">
                <h3 className="font-display text-2xl font-600 text-foreground md:text-3xl">
                  {g.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground font-body text-pretty">
                  {g.desc}
                </p>
                <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all font-body">
                  Read the full guide <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </a>
          );
        })()}

        {/* Remaining guides in a grid with images */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {guides.slice(1).map((g, i) => {
            const ref = useScrollReveal((i + 1) * 70);
            return (
              <a
                key={g.title}
                href={g.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-200 hover:shadow-lg hover:-translate-y-1 active:scale-[0.98]"
              >
                <div className="relative h-28 sm:h-40 overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold font-body ${g.tagColor}`}>
                    {g.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                  <div>
                    <h3 className="font-display text-sm sm:text-lg font-600 text-foreground group-hover:text-primary transition-colors">
                      {g.title}
                    </h3>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground font-body text-pretty line-clamp-2">
                      {g.desc}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-4 flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary group-hover:gap-2 transition-all font-body">
                    Read guide <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedGuides;
