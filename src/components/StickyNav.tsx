import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import mggLogo from "@/assets/mgg-logo.png";

const links = [
  { label: "Assessment", href: "#diagnostic-quiz" },
  { label: "Guides", href: "#featured-guides" },
  { label: "Quiz", href: "#knowledge-quiz" },
  { label: "FAQ", href: "#faq" },
];

const StickyNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 shadow-sm backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="https://micegoneguide.com" className="flex items-center gap-2" target="_blank" rel="noopener noreferrer">
          <img src={mggLogo} alt="Mice Gone Guide" className="h-9 w-9 rounded-full" width={36} height={36} />
          <span className="font-display text-lg font-600 text-foreground">Mice Gone Guide</span>
        </a>

        {/* Desktop */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleClick(l.href)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-muted font-body"
            >
              {l.label}
            </button>
          ))}
          <a
            href="https://micegoneguide.com/how-to-get-rid-of-mice/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-md active:scale-[0.97] font-body"
          >
            Get Started
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleClick(l.href)}
              className="block w-full py-2.5 text-left text-sm font-medium text-muted-foreground hover:text-foreground font-body"
            >
              {l.label}
            </button>
          ))}
          <a
            href="https://micegoneguide.com/how-to-get-rid-of-mice/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block w-full rounded-md bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground font-body"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
};

export default StickyNav;
