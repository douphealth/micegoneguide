import useScrollReveal from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    title: "How to Get Rid of Mice",
    desc: "Complete step-by-step removal using traps, exclusion, and sanitation — works in 7–14 days.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
    tag: "Most Popular",
    tagColor: "bg-accent text-accent-foreground",
  },
  {
    title: "Signs of a Mouse Infestation",
    desc: "Learn to spot droppings, gnaw marks, grease trails, and nesting materials before it gets worse.",
    link: "https://micegoneguide.com/signs-of-mice-infestation/",
    tag: "Start Here",
    tagColor: "bg-primary text-primary-foreground",
  },
  {
    title: "How to Keep Mice Away",
    desc: "Seal gaps, secure food, install door sweeps, and set early-warning traps before fall arrives.",
    link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
    tag: "Prevention",
    tagColor: "bg-muted text-foreground",
  },
  {
    title: "Natural Mouse Repellents",
    desc: "Peppermint oil, clove, cayenne, and predator urine — what works, what doesn't, and when to upgrade.",
    link: "https://micegoneguide.com/natural-mouse-repellents/",
    tag: "DIY",
    tagColor: "bg-muted text-foreground",
  },
  {
    title: "Safe Droppings Cleanup",
    desc: "Bleach protocol, PPE requirements, and disposal steps to avoid hantavirus and salmonella exposure.",
    link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/",
    tag: "Safety",
    tagColor: "bg-accent/20 text-accent",
  },
];

const FeaturedGuides = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headRef} className="mb-12 text-center">
          <h2 className="font-display text-3xl font-600 text-foreground md:text-4xl text-balance">
            Most popular guides
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground font-body text-pretty">
            The five guides homeowners read most — each one a complete, 
            evidence-based walkthrough you can follow today.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => {
            const ref = useScrollReveal(i * 70);
            return (
              <a
                key={g.title}
                href={g.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-shadow duration-200 hover:shadow-lg active:scale-[0.98]"
              >
                <div>
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold font-body ${g.tagColor}`}>
                    {g.tag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-600 text-foreground">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground font-body text-pretty">
                    {g.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all font-body">
                  Read guide <ArrowRight className="h-4 w-4" />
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
