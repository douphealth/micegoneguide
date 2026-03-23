import useScrollReveal from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";
import guideRemoval from "@/assets/guide-removal.jpg";
import guidePrevention from "@/assets/guide-prevention.jpg";
import guideSigns from "@/assets/guide-signs.jpg";

const categories = [
  {
    title: "Rodent Control",
    desc: "Broader rodent strategies beyond mice — rats, voles, and multi-species infestations.",
    link: "https://micegoneguide.com/category/rodent-control/",
    image: guideRemoval,
    alt: "Kitchen inspection for rodent control",
  },
  {
    title: "Home Pest Protection",
    desc: "Whole-home pest-proofing guides covering entry points, storage, and seasonal prep.",
    link: "https://micegoneguide.com/category/home-pest-protection/",
    image: guidePrevention,
    alt: "Sealing entry points for home pest protection",
  },
  {
    title: "Insect Infestations",
    desc: "Common insect problems that often accompany rodent issues — and how to deal with them.",
    link: "https://micegoneguide.com/category/insect-infestations/",
    image: guideSigns,
    alt: "Identifying pest signs in the home",
  },
];

const CategoryExplorer = () => {
  const headRef = useScrollReveal(0);

  return (
    <section className="py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div ref={headRef} className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-600 text-foreground md:text-4xl text-balance">
            Explore by topic
          </h2>
          <p className="mt-3 text-lg text-muted-foreground font-body text-pretty">
            Dive deeper into specific categories for comprehensive coverage.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((c, i) => {
            const ref = useScrollReveal(i * 90);
            return (
              <a
                key={c.title}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                ref={ref as any}
                className="group overflow-hidden rounded-xl border-2 border-primary/15 transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 active:scale-[0.98]"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/30" />
                  <h3 className="absolute bottom-4 left-5 font-display text-xl font-600 text-primary-foreground drop-shadow-md">
                    {c.title}
                  </h3>
                </div>
                <div className="bg-primary/5 p-5">
                  <p className="text-sm leading-relaxed text-muted-foreground font-body text-pretty">
                    {c.desc}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all font-body">
                    Browse articles <ArrowRight className="h-4 w-4" />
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

export default CategoryExplorer;
