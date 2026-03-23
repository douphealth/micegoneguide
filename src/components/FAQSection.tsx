import { useState } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { ChevronDown, ExternalLink } from "lucide-react";

const faqs = [
  {
    q: "How do I know if I have mice or rats?",
    a: "Mice droppings are small (3–6mm), pointed, and rice-shaped. Rat droppings are larger (12–18mm) and capsule-shaped. Mice gnaw marks are small and clean; rat marks are larger and rougher. If you hear light scurrying in walls, it's likely mice — heavier thumping suggests rats.",
    link: "https://micegoneguide.com/signs-of-mice-infestation/",
    linkText: "Full identification guide →",
  },
  {
    q: "Are mice dangerous to my family's health?",
    a: "Yes. Mice carry hantavirus, salmonella, leptospirosis, and lymphocytic choriomeningitis (LCMV). Their droppings, urine, and saliva can contaminate food and surfaces. Dried droppings become airborne when disturbed, making proper cleanup protocol essential.",
    link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/",
    linkText: "Safe cleanup protocol →",
  },
  {
    q: "What's the fastest way to get rid of mice?",
    a: "A 3-step approach: (1) Set snap traps along walls with peanut butter bait — use at least 6–12 traps for a typical home. (2) Seal all entry points with steel wool and caulk. (3) Remove food sources by storing food in airtight containers. Most homeowners see results within 7–14 days.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
    linkText: "Complete removal guide →",
  },
  {
    q: "Does peppermint oil actually repel mice?",
    a: "Research shows peppermint oil has limited and short-term effectiveness. While mice may initially avoid concentrated peppermint areas, they quickly habituate. It works best as a supplement — never as a sole solution. Exclusion and traps are far more reliable.",
    link: "https://micegoneguide.com/natural-mouse-repellents/",
    linkText: "Natural repellent comparison →",
  },
  {
    q: "When should I call a professional exterminator?",
    a: "Consider professional help if: (1) DIY trapping hasn't worked after 2 weeks, (2) you're seeing mice in daylight (large population), (3) the infestation is in walls or HVAC systems, or (4) you suspect structural damage. Professionals have access to commercial-grade exclusion materials and tracking methods.",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
    linkText: "Full removal strategies →",
  },
  {
    q: "How do mice get into my house?",
    a: "Mice enter through gaps as small as ¼ inch (6mm) — the width of a pencil. Common entry points include: gaps around pipes and wires, door sweeps, garage door seals, foundation cracks, roof vents, and where siding meets the foundation. A thorough inspection and sealing is the #1 prevention method.",
    link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
    linkText: "Prevention & sealing guide →",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const headRef = useScrollReveal(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-muted/30">
      {/* FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div ref={headRef} className="mb-12 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary font-body">
            Common Questions
          </span>
          <h2 className="mt-4 font-display text-3xl font-600 text-foreground md:text-4xl text-balance leading-[1.15]">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-lg text-muted-foreground font-body text-pretty">
            Quick answers to the questions homeowners ask most — with links to our detailed guides.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-lg border-2 transition-all duration-200 ${
                  isOpen ? "border-primary/30 bg-card shadow-sm" : "border-border bg-card hover:border-primary/15"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <h3 className="font-display text-base font-600 text-foreground md:text-lg pr-4">
                    {faq.q}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-5">
                    <p className="text-sm leading-relaxed text-muted-foreground font-body text-pretty">
                      {faq.a}
                    </p>
                    <a
                      href={faq.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline font-body"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> {faq.linkText}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
