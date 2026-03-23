import useScrollReveal from "@/hooks/useScrollReveal";
import { Ruler, Bug, Baby, Timer } from "lucide-react";

const stats = [
  { value: "¼ inch", label: "Smallest gap mice squeeze through", detail: "About the width of a pencil", icon: Ruler, color: "text-primary", bg: "bg-primary/10" },
  { value: "50–75", label: "Droppings per mouse per day", detail: "The most reliable infestation sign", icon: Bug, color: "text-accent", bg: "bg-accent/10" },
  { value: "60+", label: "Offspring from one pair per year", detail: "Why speed matters", icon: Baby, color: "text-destructive", bg: "bg-destructive/10" },
  { value: "3 weeks", label: "Mouse gestation period", detail: "Populations grow exponentially", icon: Timer, color: "text-primary", bg: "bg-primary/10" },
];

const StatsSection = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/40 to-background" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={headRef} className="mb-12 text-center">
          <span className="inline-block rounded-full bg-destructive/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-destructive font-body mb-3">
            Critical Facts
          </span>
          <h2 className="font-display text-2xl font-600 text-foreground md:text-3xl text-balance">
            Why early action matters
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => {
            const ref = useScrollReveal(i * 80);
            return (
              <div key={i} ref={ref as any} className="group text-center rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
                <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${s.bg} transition-transform group-hover:scale-110`}>
                  <s.icon className={`h-6 w-6 ${s.color}`} strokeWidth={1.5} />
                </div>
                <p className={`font-display text-3xl font-700 ${s.color} md:text-4xl`}>{s.value}</p>
                <p className="mt-2 text-sm font-semibold text-foreground font-body">{s.label}</p>
                <p className="mt-1 text-xs text-muted-foreground font-body">{s.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
