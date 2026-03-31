import mggLogo from "@/assets/mgg-logo.png";

const SiteFooter = () => (
  <footer className="border-t border-border bg-muted/40 py-10">
    <div className="mx-auto max-w-6xl px-6">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <img src={mggLogo} alt="Mice Gone Guide" className="h-9 w-9 rounded-full" width={36} height={36} loading="lazy" />
          <span className="font-display text-lg font-600 text-foreground">Mice Gone Guide</span>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-body">
          <a href="https://micegoneguide.com/how-to-get-rid-of-mice/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Get Rid of Mice</a>
          <a href="https://micegoneguide.com/how-to-keep-mice-away-from-your-home/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Prevention</a>
          <a href="https://micegoneguide.com/natural-mouse-repellents/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Natural Repellents</a>
          <a href="https://micegoneguide.com/category/rodent-control/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Rodent Control</a>
        </nav>
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground font-body">
        © {new Date().getFullYear()} Mice Gone Guide. Evidence-based pest control for homeowners.
      </p>
    </div>
  </footer>
);

export default SiteFooter;
