import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import SituationPicker from "@/components/SituationPicker";
import FeaturedGuides from "@/components/FeaturedGuides";
import CategoryExplorer from "@/components/CategoryExplorer";
import FooterCTA from "@/components/FooterCTA";
import SiteFooter from "@/components/SiteFooter";

const Index = () => (
  <main className="min-h-screen">
    <HeroSection />
    <TrustBar />
    <SituationPicker />
    <FeaturedGuides />
    <CategoryExplorer />
    <FooterCTA />
    <SiteFooter />
  </main>
);

export default Index;
