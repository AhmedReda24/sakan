import { createContext, useContext, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, CheckCircle2, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SavedContext = createContext();

const DEFAULT_SAVED = [
  {
    id: "prop-1",
    title: "Cozy Loft near Campus",
    titleAr: "غرفة مريحة قرب الجامعة",
    location: "Shebeen Street, Ismailia",
    locationAr: "شارع شبين، الإسماعيلية",
    price: 2600,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80&fm=webp",
  },
  {
    id: "prop-2",
    title: "Studio with Balcony",
    titleAr: "ستوديو ببلكونة",
    location: "El-Sheikh Zayed, Ismailia",
    locationAr: "الشيخ زايد، الإسماعيلية",
    price: 2950,
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80&fm=webp",
  },
];

export function SavedProvider({ children }) {
  const { isAr } = useLanguage();

  const [savedHomes, setSavedHomes] = useState(() => {
    try {
      const stored = localStorage.getItem("sakan_saved_homes");
      return stored ? JSON.parse(stored) : DEFAULT_SAVED;
    } catch {
      return DEFAULT_SAVED;
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("sakan_saved_homes", JSON.stringify(savedHomes));
    } catch {
      // ignore storage errors
    }
  }, [savedHomes]);

  const showToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev ? null : prev));
    }, 2800);
  };

  const isSaved = (id) => savedHomes.some((item) => item.id === id);

  const toggleSave = (property) => {
    const exists = isSaved(property.id);
    const propTitle = isAr
      ? property.titleAr || property.title
      : property.title;

    if (exists) {
      setSavedHomes((prev) => prev.filter((item) => item.id !== property.id));
      showToast(
        isAr
          ? `تمت إزالة "${propTitle}" من المفضلة`
          : `Removed "${propTitle}" from saved homes`,
        "info"
      );
    } else {
      const normalized = {
        id: property.id,
        title: property.title,
        titleAr: property.titleAr || property.title,
        location: property.location,
        locationAr: property.locationAr || property.location,
        price: property.price,
        image: property.image || property.images?.[0],
      };
      setSavedHomes((prev) => [normalized, ...prev]);
      showToast(
        isAr
          ? `تم حفظ "${propTitle}" في ملفك الشخصي ❤️`
          : `Saved "${propTitle}" to your profile ❤️`,
        "success"
      );
    }
  };

  const removeSaved = (id) => {
    setSavedHomes((prev) => prev.filter((item) => item.id !== id));
    showToast(
      isAr ? "تم الحذف من قائمة المفضلة" : "Removed from saved homes",
      "info"
    );
  };

  return (
    <SavedContext.Provider
      value={{ savedHomes, isSaved, toggleSave, removeSaved, showToast }}
    >
      {children}

      {/* Global Sleek Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 end-6 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#193D34] text-white border border-[#D9EDAB]/30 shadow-[0_14px_34px_rgba(0,0,0,0.3)] backdrop-blur-md"
          >
            {toast.type === "success" ? (
              <Heart className="w-4 h-4 fill-[#D9EDAB] text-[#D9EDAB] shrink-0" />
            ) : toast.type === "info" ? (
              <Info className="w-4 h-4 text-[#D9EDAB] shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#D9EDAB] shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-medium">
              {toast.message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}