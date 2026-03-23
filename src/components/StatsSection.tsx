import useScrollReveal from "@/hooks/useScrollReveal";

const stats = [
  { value: "¼ inch", label: "Smallest gap mice squeeze through", detail: "About the width of a pencil" },
  { value: "50–75", label: "Droppings per mouse per day", detail: "The most reliable infestation sign" },
  { value: "60+", label: "Offspring from one pair per year", detail: "Why speed matters" },
  { value: "3 weeks", label: "Mouse gestation period", detail: "Populations grow exponentially" },
];

const StatsSection = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="py-16 md:py-24 border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headRef} className="mb-10 text-center">
          <h2 className="font-display text-2xl font-600 text-foreground md:text-3xl text-balance">
            Why early action matters
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => {
            const ref = useScrollReveal(i * 80);
            return (
              <div key={i} ref={ref as any} className="text-center">
                <p className="font-display text-4xl font-700 text-primary md:text-5xl">{s.value}</p>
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
