import useScrollReveal from "@/hooks/useScrollReveal";
import { Ear, Search, ShieldCheck, Sparkles } from "lucide-react";

const situations = [
  {
    icon: Ear,
    title: "I hear scratching or noises",
    desc: "Sounds in walls, ceilings, or under floors — especially at night — are a common sign of active mice.",
    link: "https://micegoneguide.com/signs-of-mice-infestation/",
    cta: "Identify the signs →",
  },
  {
    icon: Search,
    title: "I found droppings or damage",
    desc: "Dark rice-shaped droppings, gnawed wires, or chewed packaging means mice are already active.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
    cta: "Start removal now →",
  },
  {
    icon: ShieldCheck,
    title: "I want to prevent mice",
    desc: "Seal entry points, secure food sources, and set early-warning traps before fall season.",
    link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
    cta: "Prevention guide →",
  },
  {
    icon: Sparkles,
    title: "I need to clean up safely",
    desc: "Mouse droppings carry hantavirus and salmonella. Follow the proper disinfection protocol.",
    link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/",
    cta: "Safe cleanup guide →",
  },
];

const SituationPicker = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={headRef} className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-600 text-foreground md:text-4xl text-balance">
            What's your situation?
          </h2>
          <p className="mt-3 text-lg text-muted-foreground font-body text-pretty">
            Pick the scenario that matches — we'll point you to the exact guide you need.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {situations.map((s, i) => {
            const ref = useScrollReveal(i * 80);
            return (
              <a
                key={s.title}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group flex gap-4 rounded-lg border border-border bg-card p-6 transition-shadow duration-200 hover:shadow-lg active:scale-[0.98]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <s.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-600 text-foreground">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground font-body text-pretty">
                    {s.desc}
                  </p>
                  <span className="mt-3 inline-block text-sm font-semibold text-accent group-hover:underline font-body">
                    {s.cta}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SituationPicker;
