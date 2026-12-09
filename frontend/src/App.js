import "@/App.css";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { HeroBackground } from "@/components/site/HeroBackground";
import { PartnerSection } from "@/components/site/PartnerSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { CategoriesSection } from "@/components/site/CategoriesSection";

function App() {
  return (
    <div className="so-page" data-testid="home-page">
      <main>
        <div className="so-stage">
          <HeroBackground />
          <Header />
          <Hero />
        </div>
        <PartnerSection />
        <ServicesSection />
        <CategoriesSection />
      </main>
    </div>
  );
}

export default App;
