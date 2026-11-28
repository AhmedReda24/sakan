import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  BrainCircuit,
  Check,
  ArrowUpRight,
  MapPin,
  BedDouble,
  GraduationCap,
  Cpu,
  RotateCcw,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { allProperties } from "@/features/home/data/mockProperties";
import TiltCard3D from "@/components/shared/TiltCard3D";

const VIBE_OPTIONS = [
  { id: "quiet", ar: "الأجواء: هادئ للمذاكرة", en: "Vibe: Quiet & Study" },
  { id: "early", ar: "الروتين: يستيقظ مبكراً", en: "Routine: Early Bird" },
  { id: "nonsmoker", ar: "غير مدخن", en: "Non-Smoker" },
  { id: "sameFaculty", ar: "نفس الكلية", en: "Same Faculty" },
];

const QUICK_PROMPTS = [
  {
    ar: "شقة شباب في أرض الجمعيات قريبة من الجامعة، تحت 1,500 ج.م للفرد",
    en: "Boys flat in Ard El-Gamayat near campus, under 1,500 EGP/person",
  },
  {
    ar: "سكن بنات في حي السلام أو الشيخ زايد بإنترنت سريع وأمن 24 ساعة",
    en: "Girls housing in Hay El-Salam or Sheikh Zayed with fast Wi-Fi",
  },
  {
    ar: "غرفة سنجل خاصة قريبة من الجامعة القديمة أو الأهلية",
    en: "Private single room near Old Campus or National University",
  },
];

export default function AiMatchmakerSection() {
  const { isAr } = useLanguage();
  const sectionRef = useRef(null);

  const [prompt, setPrompt] = useState("");
  const [selectedVibes, setSelectedVibes] = useState(["quiet", "nonsmoker"]);
  const [isScanning, setIsScanning] = useState(false);
  const [matches, setMatches] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const toggleVibe = (id) => {
    setSelectedVibes((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const runAiMatch = () => {
    setIsScanning(true);
    setMatches([]);

    const text = prompt.toLowerCase();

    setTimeout(() => {
      const scored = allProperties.map((prop) => {
        let score = 84 + Math.floor(Math.random() * 6);

        if (
          (text.includes("بنات") || text.includes("girl")) &&
          prop.gender === "Girls"
        ) {
          score += 9;
        }
        if (
          (text.includes("شباب") ||
            text.includes("ولاد") ||
            text.includes("boy")) &&
          prop.gender === "Boys"
        ) {
          score += 9;
        }
        if (
          (text.includes("سنجل") ||
            text.includes("فردية") ||
            text.includes("خاصة") ||
            text.includes("private")) &&
          prop.roomType.toLowerCase().includes("private")
        ) {
          score += 8;
        }
        if (
          (text.includes("ستوديو") || text.includes("studio")) &&
          prop.roomType.toLowerCase().includes("studio")
        ) {
          score += 10;
        }
        if (
          (text.includes("أرض الجمعيات") || text.includes("الجمعيات")) &&
          prop.areaId === "ard-el-gamayat"
        ) {
          score += 10;
        }
        if (text.includes("السلام") && prop.areaId === "hay-el-salam") {
          score += 10;
        }
        if (text.includes("زايد") && prop.areaId === "el-sheikh-zayed") {
          score += 10;
        }
        if (text.includes("العشريني") && prop.areaId === "el-eshreeny") {
          score += 10;
        }
        if (
          (text.includes("القديمة") ||
            text.includes("الإفرنج") ||
            text.includes("السلطان")) &&
          ["el-efrang", "el-sultan-hussein", "el-temsah"].includes(prop.areaId)
        ) {
          score += 9;
        }
        if (
          text.includes("1,500") ||
          text.includes("1500") ||
          text.includes("اقتصادية")
        ) {
          if (prop.price <= 1500) score += 7;
        }

        return { ...prop, matchScore: Math.min(score, 99) };
      });

      const topThree = scored
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);

      setMatches(topThree);
      setIsScanning(false);
    }, 1150);
  };

  return (
    <section className="py-16 px-4 sm:px-6">
      <div
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        className="relative max-w-7xl mx-auto rounded-[36px] bg-gradient-to-br from-[#1B4236] via-[#133128] to-[#0E241D] [.dark_&]:from-[#102921] [.dark_&]:via-[#102921] [.dark_&]:to-[#102921] border border-[#193D34]/15 [.dark_&]:border-white/10 p-6 sm:p-10 lg:p-14 overflow-hidden shadow-[0_20px_50px_rgba(25,61,52,0.16)] [.dark_&]:shadow-[0_24px_70px_rgba(11,22,18,0.45)]"
      >
        {/* Dynamic Mouse-Tracking Spotlight Glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(217, 237, 171, 0.14), transparent 55%)`,
          }}
        />

        {/* Subtle 3D Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #D9EDAB 1px, transparent 1px), linear-gradient(to bottom, #D9EDAB 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* ==================== Right Side (RTL): Editorial Copy ==================== */}
          <div className="lg:col-span-6 space-y-6 text-start">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#D9EDAB]/30 text-xs font-semibold text-[#D9EDAB] backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                {isAr ? "الترشيح الذكي بالذكاء الاصطناعي" : "AI Smart Matchmaker"}
              </span>

              {/* Floating 3D Neural Status Pill */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-[#1D4437] to-[#132E25] border border-[#D9EDAB]/30 shadow-lg"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D9EDAB] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D9EDAB]" />
                </span>
                <Cpu className="w-3.5 h-3.5 text-[#D9EDAB]" />
                <span className="text-[11px] font-bold text-white">
                  {isAr ? "دقة توافق 98%" : "98% Match Accuracy"}
                </span>
              </motion.div>
            </div>

            <h2
              style={{
                fontFeatureSettings: '"kern" 1, "liga" 1',
                textRendering: "geometricPrecision",
              }}
              className={`text-3xl sm:text-5xl font-bold text-white tracking-normal ${
                isAr
                  ? "leading-[1.5] sm:leading-[1.5]"
                  : "leading-[1.15] sm:leading-[1.15]"
              }`}
            >
              {isAr ? (
                <>
                  <span className="block">محتار تبدأ منين؟</span>
                  <span className="text-[#D9EDAB] block mt-2">
                    خلي الذكاء الاصطناعي يرشحلك.
                  </span>
                </>
              ) : (
                <>
                  <span className="block">Not sure where to start?</span>
                  <span className="text-[#D9EDAB] block mt-1">
                    Let AI find your best match.
                  </span>
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
              {isAr
                ? "اكتب مواصفات السكن اللي بتدور عليه وميزانيتك، والذكاء الاصطناعي هيحلل كل الشقق الموثقة قرب الجامعة الجديدة والقديمة والأهلية ويرشحلك الأنسب ليك."
                : "Describe your ideal room, budget, and campus—our AI evaluates every verified flat across Ismailia to surface your highest-match homes."}
            </p>

            {/* Interactive Roommate Vibe Toggles */}
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-semibold text-white/60">
                {isAr
                  ? "فلاتر التوافق مع زملاء السكن (اضغط للاختيار):"
                  : "Roommate compatibility filters (click to toggle):"}
              </p>
              <div className="flex flex-wrap gap-2">
                {VIBE_OPTIONS.map((vibe) => {
                  const active = selectedVibes.includes(vibe.id);
                  return (
                    <motion.button
                      key={vibe.id}
                      type="button"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleVibe(vibe.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#D9EDAB] text-[#102921] border-[#D9EDAB] shadow-[0_6px_20px_rgba(217,237,171,0.28)]"
                          : "bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:border-white/30"
                      }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 transition-transform ${
                          active ? "scale-100" : "scale-75 opacity-50"
                        }`}
                      />
                      <span>{isAr ? vibe.ar : vibe.en}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==================== Left Side (RTL): 3D Glassmorphic Prompt Console ==================== */}
          <div className="lg:col-span-6">
            <TiltCard3D maxTilt={5} className="rounded-[28px]">
              <div className="relative rounded-[28px] bg-white/[0.06] backdrop-blur-xl border border-white/15 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)] space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#D9EDAB] tracking-wide">
                    {isAr
                      ? "اوصف سكنك الطلابي المثالي"
                      : "Describe your ideal student home"}
                  </label>
                  <span className="text-[11px] text-white/50">
                    {isAr ? "عربي أو إنجليزي" : "Arabic or English"}
                  </span>
                </div>

                {/* Textarea */}
                <textarea
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={
                    isAr
                      ? "مثال: شقة شباب في أرض الجمعيات قريبة من جامعة قناة السويس، تحت 1,500 ج.م للفرد مع إنترنت فايبر..."
                      : "Example: Boys apartment in Ard El-Gamayat near Suez Canal Univ., under 1,500 EGP/person with fiber Wi-Fi..."
                  }
                  className="w-full rounded-2xl bg-[#0B1C16]/90 border border-white/10 focus:border-[#D9EDAB]/60 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#D9EDAB]/20 resize-none transition"
                />

                {/* Quick Prompt Chips */}
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((item, idx) => {
                    const text = isAr ? item.ar : item.en;
                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        whileHover={{ scale: 1.03, y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setPrompt(text)}
                        className="text-[11px] text-white/80 hover:text-[#102921] bg-white/[0.08] hover:bg-[#D9EDAB] border border-white/10 hover:border-[#D9EDAB] px-3 py-1.5 rounded-full transition-colors cursor-pointer text-start"
                      >
                        + {text}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Liquid-Fill + Glow CTA Button (Dark-Mode Override Safe) */}
                <motion.button
                  type="button"
                  disabled={isScanning}
                  onClick={runAiMatch}
                  whileHover={{ scale: 1.015, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative w-full overflow-hidden rounded-full border-2 border-[#D9EDAB] text-[#102921] hover:text-[#D9EDAB] font-bold text-sm py-4 px-6 shadow-[0_10px_28px_rgba(217,237,171,0.22)] hover:shadow-[0_0_38px_rgba(217,237,171,0.45)] transition-all duration-300 cursor-pointer disabled:opacity-80"
                >
                  {/* Base Lime Layer (kept separate so dark CSS rule won't block hover text color) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#D9EDAB] rounded-full"
                  />

                  {/* Liquid Fill Background Layer on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#0D211B] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full"
                  />

                  {/* Light Shimmer Sweep */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#D9EDAB]/25 to-transparent"
                  />

                  <span className="relative z-10 flex items-center justify-center gap-2.5">
                    <BrainCircuit
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isScanning
                          ? "animate-pulse scale-110"
                          : "group-hover:scale-110 group-hover:rotate-6"
                      }`}
                    />
                    <span>
                      {isScanning
                        ? isAr
                          ? "جاري تحليل الشقق وحساب نسبة التوافق..."
                          : "Analyzing verified homes & calculating match..."
                        : isAr
                        ? "ابحث عن أفضل توافق بالذكاء الاصطناعي"
                        : "Find My Best AI Match"}
                    </span>
                    {!isScanning && (
                      <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    )}
                  </span>
                </motion.button>
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* ==================== Live AI Scanning & Matched Results ==================== */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="relative z-10 mt-8 pt-6 border-t border-white/10"
            >
              <div className="flex items-center justify-center gap-3 py-6 text-[#D9EDAB] text-sm font-semibold">
                <span className="w-3 h-3 rounded-full bg-[#D9EDAB] animate-ping" />
                <span>
                  {isAr
                    ? "يتم الآن فحص 20 شقة موثقة في الإسماعيلية..."
                    : "Scanning 20 verified apartments in Ismailia..."}
                </span>
              </div>
            </motion.div>
          )}

          {!isScanning && matches.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative z-10 mt-10 pt-8 border-t border-white/10 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D9EDAB]" />
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {isAr
                      ? "أفضل 3 ترشيحات ليك بناءً على طلبك:"
                      : "Top 3 AI Picks for You:"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMatches([])}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white/80 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {isAr ? "إخفاء النتائج" : "Clear Results"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {matches.map((prop, i) => (
                  <motion.div
                    key={prop.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="rounded-2xl bg-[#0B1C16]/90 border border-white/15 hover:border-[#D9EDAB]/50 p-3.5 flex flex-col justify-between gap-3 transition-all shadow-lg"
                  >
                    <div className="relative h-36 rounded-xl overflow-hidden">
                      <img
                        src={prop.images[0]}
                        alt={isAr ? prop.titleAr : prop.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-full bg-[#D9EDAB] text-[#102921] text-[11px] font-black shadow-md">
                        {prop.matchScore}% {isAr ? "توافق" : "Match"}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-sm font-bold text-white truncate">
                        {isAr ? prop.titleAr : prop.title}
                      </h4>
                      <p className="text-xs text-[#D9EDAB] flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {isAr ? prop.distanceAr : prop.distance}
                        </span>
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-white/70">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10">
                          <BedDouble className="w-3 h-3" />
                          {prop.roomsCount} {isAr ? "غرف" : "rooms"}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10">
                          <GraduationCap className="w-3 h-3" />
                          {isAr ? prop.facultyAr : prop.facultyEn}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
                      <div>
                        <span className="text-base font-bold text-white">
                          {prop.price.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                        </span>
                        <span className="text-[10px] text-white/60">
                          {isAr ? " /للفرد" : " /person"}
                        </span>
                      </div>
                      <Link
                        to={`/property/${prop.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#D9EDAB] hover:brightness-110 text-[#102921] text-xs font-bold transition"
                      >
                        <span>{isAr ? "عرض" : "View"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}