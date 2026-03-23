import { useEffect, useRef, useState } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { TrendingUp, Clock, ArrowRight, Flame } from "lucide-react";

const articles = [
  {
    title: "How to Get Rid of Mice — Complete Removal Guide",
    link: "https://micegoneguide.com/how-to-get-rid-of-mice/",
    category: "Removal",
    categoryColor: "bg-primary/15 text-primary",
    hot: true,
    readTime: "12 min",
    updated: "Recently Updated",
  },
  {
    title: "Signs of a Mouse Infestation You Can't Ignore",
    link: "https://micegoneguide.com/signs-of-mice-infestation/",
    category: "Detection",
    categoryColor: "bg-accent/15 text-accent",
    hot: true,
    readTime: "8 min",
    updated: "Trending",
  },
  {
    title: "How to Keep Mice Away From Your Home",
    link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/",
    category: "Prevention",
    categoryColor: "bg-primary/15 text-primary",
    hot: false,
    readTime: "10 min",
    updated: "Updated for 2026",
  },
  {
    title: "Natural Mouse Repellents — What Works & What Doesn't",
    link: "https://micegoneguide.com/natural-mouse-repellents/",
    category: "DIY",
    categoryColor: "bg-muted text-foreground",
    hot: false,
    readTime: "7 min",
    updated: "Recently Updated",
  },
  {
    title: "Safe Mouse Droppings Cleanup Protocol",
    link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/",
    category: "Safety",
    categoryColor: "bg-destructive/10 text-destructive",
    hot: true,
    readTime: "6 min",
    updated: "Critical Read",
  },
  {
    title: "Best Mouse Traps — Expert Comparison & Guide",
    link: "https://micegoneguide.com/best-mouse-traps/",
    category: "Traps",
    categoryColor: "bg-accent/15 text-accent",
    hot: false,
    readTime: "9 min",
    updated: "Updated for 2026",
  },
  {
    title: "Mice in Walls — How to Detect & Remove Them",
    link: "https://micegoneguide.com/mice-in-walls/",
    category: "Advanced",
    categoryColor: "bg-primary/15 text-primary",
    hot: false,
    readTime: "8 min",
    updated: "Trending",
  },
  {
    title: "Mice vs Rats — How to Tell the Difference",
    link: "https://micegoneguide.com/mice-vs-rats/",
    category: "Identification",
    categoryColor: "bg-muted text-foreground",
    hot: false,
    readTime: "5 min",
    updated: "Popular",
  },
];

// Double the items for seamless infinite scroll
const doubledArticles = [...articles, ...articles];

const TrendingCarousel = () => {
  const sectionRef = useScrollReveal(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const offsetRef = useRef(0);
  const rafRef = useRef<number>();

  // Live clock for "freshness" feel
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  // Smooth infinite scroll animation
  useEffect(() => {
    const speed = 0.4; // px per frame (~24px/s at 60fps)
    const track = trackRef.current;
    if (!track) return;

    const animate = () => {
      if (!isPaused) {
        offsetRef.current += speed;
        // Reset when we've scrolled past the first set
        const halfWidth = track.scrollWidth / 2;
        if (offsetRef.current >= halfWidth) {
          offsetRef.current -= halfWidth;
        }
        track.style.transform = `translateX(-${offsetRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPaused]);

  const timeStr = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <section ref={sectionRef} className="py-12 md:py-16 overflow-hidden border-y border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10">
              <TrendingUp className="h-4.5 w-4.5 text-destructive" strokeWidth={2} />
            </div>
            <div>
              <h2 className="font-display text-lg font-600 text-foreground sm:text-xl md:text-2xl">
                Trending Now
              </h2>
              <p className="text-xs text-muted-foreground font-body flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Live · Updated {timeStr}
              </p>
            </div>
          </div>
          <a
            href="https://micegoneguide.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary hover:underline font-body flex items-center gap-1"
          >
            View all articles <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Carousel track */}
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-background to-transparent" />

        <div ref={trackRef} className="flex gap-4 will-change-transform" style={{ width: "max-content" }}>
          {doubledArticles.map((a, i) => (
            <a
              key={`${a.title}-${i}`}
              href={a.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-[260px] sm:w-[300px] shrink-0 flex-col justify-between rounded-xl border border-border bg-card p-4 sm:p-5 transition-all duration-200 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 active:scale-[0.98]"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-semibold font-body ${a.categoryColor}`}>
                    {a.category}
                  </span>
                  {a.hot && (
                    <span className="inline-flex items-center gap-0.5 rounded-md bg-destructive/10 px-2 py-0.5 text-[11px] font-semibold text-destructive font-body">
                      <Flame className="h-3 w-3" /> Hot
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-600 text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {a.title}
                </h3>
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground font-body">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {a.readTime} read
                </span>
                <span className="font-semibold text-primary/70">{a.updated}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingCarousel;
