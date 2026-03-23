import { AlertTriangle, Clock } from "lucide-react";
import useScrollReveal from "@/hooks/useScrollReveal";

const getSeasonalMessage = () => {
  const month = new Date().getMonth(); // 0-indexed
  if (month >= 8 && month <= 10) {
    // Sep-Nov: Fall
    return {
      badge: "Peak Season Alert",
      title: "Fall is peak mouse invasion season",
      desc: "Mice seek indoor shelter as temperatures drop. Now is the time to seal entry points and set traps before populations explode.",
      cta: "Start Prevention Now",
      link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
      urgent: true,
    };
  }
  if (month >= 11 || month <= 1) {
    // Dec-Feb: Winter
    return {
      badge: "Winter Advisory",
      title: "Mice are already inside — act now",
      desc: "Cold weather means mice that entered in fall are nesting and breeding. Trap placement and exclusion work best before spring litters arrive.",
      cta: "Start Removal Guide",
      link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
      urgent: true,
    };
  }
  if (month >= 2 && month <= 4) {
    // Mar-May: Spring
    return {
      badge: "Spring Reminder",
      title: "Spring litters are arriving — check for signs",
      desc: "Mice that overwintered indoors are now producing spring litters. Inspect for droppings, gnaw marks, and nesting materials.",
      cta: "Check for Signs",
      link: "https://micegoneguide.com/signs-of-mice-infestation/",
      urgent: false,
    };
  }
  // Jun-Aug: Summer
  return {
    badge: "Summer Prep",
    title: "Prepare now to avoid fall invasions",
    desc: "Summer is the best time to seal gaps, install door sweeps, and mouse-proof your home before the fall rush begins.",
    cta: "Prevention Guide",
    link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
    urgent: false,
  };
};

const SeasonalBanner = () => {
  const msg = getSeasonalMessage();
  const ref = useScrollReveal(0);

  return (
    <section ref={ref} className={`py-6 ${msg.urgent ? "bg-accent/10 border-y border-accent/20" : "bg-primary/5 border-y border-primary/10"}`}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 sm:px-6 md:flex-row md:gap-6">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${msg.urgent ? "bg-accent/20" : "bg-primary/10"}`}>
          {msg.urgent ? <AlertTriangle className="h-5 w-5 text-accent" /> : <Clock className="h-5 w-5 text-primary" />}
        </div>
        <div className="text-center md:text-left">
          <span className={`text-xs font-bold uppercase tracking-wider font-body ${msg.urgent ? "text-accent" : "text-primary"}`}>
            {msg.badge}
          </span>
          <p className="mt-0.5 text-sm font-semibold text-foreground font-body">{msg.title}</p>
          <p className="mt-0.5 text-sm text-muted-foreground font-body text-pretty">{msg.desc}</p>
        </div>
        <a
          href={msg.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`shrink-0 rounded-md px-5 py-2.5 text-sm font-semibold transition-shadow hover:shadow-md active:scale-[0.97] font-body ${
            msg.urgent
              ? "bg-accent text-accent-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          {msg.cta}
        </a>
      </div>
    </section>
  );
};

export default SeasonalBanner;
