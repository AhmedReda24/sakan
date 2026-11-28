import { useState } from "react";
import { SmoothScrollProvider, Navbar, Footer } from "@/components/shared";
import ProfileHeroAndPass3D from "@/features/profile/components/ProfileHeroAndPass3D";
import ProfileMainContent from "@/features/profile/components/ProfileMainContent";
import ProfileSidebar from "@/features/profile/components/ProfileSidebar";
import { useLanguage } from "@/context/LanguageContext";
import { useSaved } from "@/context/SavedContext";

export default function ProfilePage() {
  const { isAr } = useLanguage();
  const { savedHomes, removeSaved } = useSaved();

  const [user, setUser] = useState({
    name: isAr ? "أحمد رضا" : "Ahmed Reda",
    email: "ahmed.reda@eng.suez.edu.eg",
    phone: "+20 10 1234 5678",
    university: isAr ? "جامعة قناة السويس" : "Suez Canal University",
    studentId: "221600514",
    gender: isAr ? "ذكر" : "Male",
    joined: isAr ? "مارس 2026" : "March 2026",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80&fm=webp",
  });

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />

        <main className="pt-28 pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-10">
          <ProfileHeroAndPass3D
            user={user}
            onUpdateUser={setUser}
            savedCount={savedHomes.length}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <ProfileMainContent
                savedHomes={savedHomes}
                onRemoveSaved={removeSaved}
              />
            </div>
            <div className="lg:col-span-4">
              <ProfileSidebar user={user} />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}