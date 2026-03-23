import useScrollReveal from "@/hooks/useScrollReveal";
import { Shield, FlaskConical, Home, RefreshCw } from "lucide-react";

const items = [
  { icon: FlaskConical, label: "Evidence-Based", desc: "Grounded in pest science" },
  { icon: RefreshCw, label: "Updated 2026", desc: "Reviewed & refreshed" },
  { icon: Home, label: "Tested Methods", desc: "Real homes, real results" },
  { icon: Shield, label: "Safety First", desc: "Kid & pet safe guidance" },
];

const TrustBar = () => {
  const ref = useScrollReveal(0);

  return (
    <section ref={ref} className="border-y border-border bg-muted/50 py-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-8 sm:px-6 md:gap-16">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <item.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
            <div>
              <p className="text-sm font-semibold text-foreground font-body">{item.label}</p>
              <p className="text-xs text-muted-foreground font-body">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBar;
