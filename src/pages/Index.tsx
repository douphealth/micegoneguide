import StickyNav from "@/components/StickyNav";
import HeroSection from "@/components/HeroSection";
import SeasonalBanner from "@/components/SeasonalBanner";
import TrustBar from "@/components/TrustBar";
import TrendingCarousel from "@/components/TrendingCarousel";
import DiagnosticQuiz from "@/components/DiagnosticQuiz";
import StatsSection from "@/components/StatsSection";
import SituationPicker from "@/components/SituationPicker";
import FeaturedGuides from "@/components/FeaturedGuides";
import KnowledgeQuiz from "@/components/KnowledgeQuiz";
import MoreGuides from "@/components/MoreGuides";
import CategoryExplorer from "@/components/CategoryExplorer";
import FAQSection from "@/components/FAQSection";
import FooterCTA from "@/components/FooterCTA";
import SiteFooter from "@/components/SiteFooter";

const Index = () => (
  <main className="min-h-screen">
    <StickyNav />
    <HeroSection />
    <SeasonalBanner />
    <TrendingCarousel />
    <TrustBar />
    <div id="diagnostic-quiz">
      <DiagnosticQuiz />
    </div>
    <StatsSection />
    <SituationPicker />
    <div id="featured-guides">
      <FeaturedGuides />
    </div>
    <div id="knowledge-quiz">
      <KnowledgeQuiz />
    </div>
    <MoreGuides />
    <CategoryExplorer />
    <FAQSection />
    <FooterCTA />
    <SiteFooter />
  </main>
);

export default Index;
