import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { HeroBackground } from "@/components/site/HeroBackground";
import { PartnerSection } from "@/components/site/PartnerSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { CategoriesSection } from "@/components/site/CategoriesSection";
import { ApproachSection } from "@/components/site/ApproachSection";
import { FormulationSection } from "@/components/site/FormulationSection";
import { ClientsSection } from "@/components/site/ClientsSection";
import { FaqSection } from "@/components/site/FaqSection";
import { SiteFooter } from "@/components/site/SiteFooter";

export default function HomePage() {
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
        <ApproachSection />
        <FormulationSection />
        <ClientsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
