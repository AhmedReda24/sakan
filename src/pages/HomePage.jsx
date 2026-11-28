import { useState } from "react";
import { SmoothScrollProvider, Navbar, Footer } from "@/components/shared";
import HeroSection from "@/features/home/components/HeroSection";
import StatsMarquee from "@/features/home/components/StatsMarquee";
import AiMatchmakerSection from "@/features/home/components/AiMatchmakerSection";
import WhySakanBento from "@/features/home/components/WhySakanBento";
import BrokerVsSakanSlider from "@/features/home/components/BrokerVsSakanSlider";
import HowItWorksStack from "@/features/home/components/HowItWorksStack";
import PropertyListingsSection from "@/features/home/components/PropertyListingsSection";
import HomeownerCalculator from "@/features/home/components/HomeownerCalculator";
import TestimonialsMarquee from "@/features/home/components/TestimonialsMarquee";
import ContactSection from "@/features/home/components/ContactSection";

const DEFAULT_FILTERS = {
  campus: "all",
  area: "all",
  budget: "any",
  roomType: "any",
  gender: "all",
};

export default function HomePage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />
        <main>
          <HeroSection filters={filters} setFilters={setFilters} />
          <StatsMarquee />
          <AiMatchmakerSection />
          <WhySakanBento />
          <BrokerVsSakanSlider />
          <HowItWorksStack />
          <PropertyListingsSection
            filters={filters}
            onResetFilters={resetFilters}
          />
          <HomeownerCalculator />
          <TestimonialsMarquee />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}