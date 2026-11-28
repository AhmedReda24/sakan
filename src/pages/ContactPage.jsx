import { SmoothScrollProvider, Navbar, Footer } from "@/components/shared";
import ContactHeroAndForm3D from "@/features/contact/components/ContactHeroAndForm3D";
import ContactFaqAndCta from "@/features/contact/components/ContactFaqAndCta";

export default function ContactPage() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />
        <main>
          <ContactHeroAndForm3D />
          <ContactFaqAndCta />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}