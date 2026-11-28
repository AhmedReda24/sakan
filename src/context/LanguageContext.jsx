import { createContext, useContext, useState, useEffect } from "react";

const translations = {
  ar: {
    nav: {
      home: "الرئيسية",
      details: "تفاصيل السكن",
      homeowners: "للملاك",
      about: "عن سَكَن",
      contact: "تواصل معنا",
      profile: "حسابي",
      signIn: "تسجيل الدخول",
    },
    footer: {
      tagline: "مكان لبداية فصلك الجديد.",
      desc: "نربط طلاب الجامعات بسكن موثق وملاك حقيقيين في الإسماعيلية بدون عمولة سماسرة.",
      col1Title: "ابحث عن سكنك",
      explore: "تصفح الشقق",
      featured: "شقة مميزة",
      favorites: "المفضلة",
      col2Title: "استقر براحتك",
      howItWorks: "كيف يعمل سَكَن",
      forHomeowners: "للملاك",
      contactUs: "تواصل معنا",
      col3Title: "الأساسيات",
      aboutSakan: "عن سَكَن",
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      rights: "© 2026 سَكَن. أقرب لبيتك.",
      madeFor: "صُنع لطلاب جامعة قناة السويس في الإسماعيلية.",
    },
    common: {
      viewHome: "عرض السكن",
      verified: "موثق",
      perMonth: "/ شهرياً",
      currency: "ج.م",
      backHome: "العودة للرئيسية",
    },
  },
  en: {
    nav: {
      home: "Home",
      details: "House Details",
      homeowners: "For homeowners",
      about: "About",
      contact: "Contact",
      profile: "Profile",
      signIn: "Sign in",
    },
    footer: {
      tagline: "A place for your next chapter.",
      desc: "Connecting university students with verified homes, and new cities with a sense of belonging.",
      col1Title: "Find your place",
      explore: "Explore homes",
      featured: "Featured residence",
      favorites: "Student favorites",
      col2Title: "Make yourself at home",
      howItWorks: "How Sakan works",
      forHomeowners: "For homeowners",
      contactUs: "Contact us",
      col3Title: "The essentials",
      aboutSakan: "About Sakan",
      privacy: "Privacy policy",
      terms: "Terms of use",
      rights: "© 2026 Sakan. A little closer to home.",
      madeFor: "Made for students, wherever life takes them.",
    },
    common: {
      viewHome: "View home",
      verified: "VERIFIED",
      perMonth: "/mo",
      currency: "EGP",
      backHome: "Back to Home",
    },
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("sakan_lang") || "ar");

  useEffect(() => {
    const isAr = lang === "ar";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    localStorage.setItem("sakan_lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "ar" ? "en" : "ar"));
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, isAr: lang === "ar", toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}