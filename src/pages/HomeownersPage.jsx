import SmoothScrollProvider from "@/components/shared/SmoothScrollProvider";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HomeownersHero3D from "@/features/homeowners/components/HomeownersHero3D";
import HomeownersStepsAndReady from "@/features/homeowners/components/HomeownersStepsAndReady";
import HomeownerEnquiry3D from "@/features/homeowners/components/HomeownerEnquiry3D";

export default function HomeownersPage() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />
        <main>
          <HomeownersHero3D />
          <HomeownersStepsAndReady />
          <HomeownerEnquiry3D />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}