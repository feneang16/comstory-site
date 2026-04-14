import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { CasesHighlightSection } from "@/components/CasesHighlightSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IndustriesSection } from "@/components/IndustriesSection";
import { PainPointsSection } from "@/components/PainPointsSection";
import { SolutionsOverviewSection } from "@/components/SolutionsOverviewSection";

export default function Home() {
  return (
    <div className="min-h-full bg-[#0f172a] text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <PainPointsSection />
        <SolutionsOverviewSection />
        <CasesHighlightSection />
        <IndustriesSection />
        <CapabilitiesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
