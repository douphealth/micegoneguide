import useScrollReveal from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Rodent Control",
    desc: "Broader rodent strategies beyond mice — rats, voles, and multi-species infestations.",
    link: "https://micegoneguide.com/category/rodent-control/",
  },
  {
    title: "Home Pest Protection",
    desc: "Whole-home pest-proofing guides covering entry points, storage, and seasonal prep.",
    link: "https://micegoneguide.com/category/home-pest-protection/",
  },
  {
    title: "Insect Infestations",
    desc: "Common insect problems that often accompany rodent issues — and how to deal with them.",
    link: "https://micegoneguide.com/category/insect-infestations/",
  },
];

const CategoryExplorer = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headRef} className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-600 text-foreground md:text-4xl text-balance">
            Explore by topic
          </h2>
          <p className="mt-3 text-lg text-muted-foreground font-body text-pretty">
            Dive deeper into specific categories for comprehensive coverage.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((c, i) => {
            const ref = useScrollReveal(i * 90);
            return (
              <a
                key={c.title}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group rounded-lg border-2 border-primary/15 bg-primary/5 p-6 transition-all duration-200 hover:border-primary/30 hover:shadow-md active:scale-[0.98]"
              >
                <h3 className="font-display text-xl font-600 text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground font-body text-pretty">
                  {c.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all font-body">
                  Browse articles <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryExplorer;
