import useScrollReveal from "@/hooks/useScrollReveal";
import { ArrowRight, Bug, Rat, ShieldCheck, Zap, Home, Leaf } from "lucide-react";

const guides = [
  {
    icon: Bug,
    title: "Best Mouse Traps Compared",
    desc: "Snap traps vs. electronic vs. live catch — which works best for your situation and budget.",
    link: "https://micegoneguide.com/best-mouse-traps/",
  },
  {
    icon: Rat,
    title: "Mice vs. Rats — Key Differences",
    desc: "Size, behavior, droppings, and damage patterns — identify which rodent you're dealing with.",
    link: "https://micegoneguide.com/mice-vs-rats/",
  },
  {
    icon: ShieldCheck,
    title: "Mouse-Proofing Your Garage",
    desc: "Garages are the #1 entry point. Seal doors, vents, and utility gaps to block access.",
    link: "https://micegoneguide.com/how-to-keep-mice-out-of-your-garage/",
  },
  {
    icon: Zap,
    title: "Do Ultrasonic Repellers Work?",
    desc: "The truth about ultrasonic mouse repellers — what research says vs. marketing claims.",
    link: "https://micegoneguide.com/ultrasonic-mouse-repellers/",
  },
  {
    icon: Home,
    title: "Mice in Walls — What to Do",
    desc: "Hear scratching inside walls? Learn how to locate, trap, and prevent wall-dwelling mice.",
    link: "https://micegoneguide.com/how-to-get-mice-out-of-walls/",
  },
  {
    icon: Leaf,
    title: "Essential Oils for Mouse Control",
    desc: "Which essential oils show promise, proper application methods, and realistic expectations.",
    link: "https://micegoneguide.com/essential-oils-for-mice/",
  },
];

const MoreGuides = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headRef} className="mb-12 text-center">
          <span className="inline-block rounded-full bg-muted px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">
            Deep Dives
          </span>
          <h2 className="mt-4 font-display text-3xl font-600 text-foreground md:text-4xl text-balance leading-[1.15]">
            More expert guides
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground font-body text-pretty">
            In-depth articles on specific topics — from trap comparisons to wall infestations.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => {
            const ref = useScrollReveal(i * 70);
            return (
              <a
                key={g.title}
                href={g.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition-all duration-200 hover:shadow-md hover:border-primary/25 active:scale-[0.98]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/8">
                  <g.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                </div>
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
