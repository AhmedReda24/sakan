import { SmoothScrollProvider, Navbar, Footer } from "@/components/shared";
import AboutHero3D from "@/features/about/components/AboutHero3D";
import AboutStoryTimeline from "@/features/about/components/AboutStoryTimeline";
import VerificationXRay from "@/features/about/components/VerificationXRay";
import TeamHoloGrid from "@/features/about/components/TeamHoloGrid";
import ExpansionAndPillars from "@/features/about/components/ExpansionAndPillars";

export default function AboutPage() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />
        <main>
          <AboutHero3D />
          <AboutStoryTimeline />
          <VerificationXRay />
          <TeamHoloGrid />
          <ExpansionAndPillars />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}