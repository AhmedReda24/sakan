import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ShieldCheck,
  Calculator,
  MessageSquareText,
  CheckCheck,
  Footprints,
  Home,
  BadgePercent,
  MapPin,
  BadgeCheck,
  FileCheck2,
  IdCard,
  GraduationCap,
  Lock,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Tactile 3D Tilt Surface with subtle specular light & preserve-3d depth.
 */
function TiltSurface3D({
  children,
  className = "",
  maxTilt = 6,
  glareOpacity = 0.08,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(460px circle at ${x} ${y}, rgba(186, 217, 132, ${glareOpacity}), transparent 55%)`
            ),
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

const ISMAILIA_ZONES = [
  { id: "eshreeny", min: 1000, ar: "العشريني", en: "El-Eshreeny" },
  { id: "gamayat", min: 1300, ar: "أرض الجمعيات", en: "Ard El-Gamayat" },
  { id: "salam", min: 1800, ar: "حي السلام", en: "Hay El-Salam" },
  { id: "zayed", min: 2500, ar: "الشيخ زايد", en: "Sheikh Zayed" },
  { id: "efrang", min: 3200, ar: "الإفرنج والسلطان", en: "El-Efrang" },
];

const CHAT_SCENARIOS = [
  {
    id: "wifi",
    labelAr: "الإنترنت والمرافق؟",
    labelEn: "Wi-Fi & utilities?",
    studentAr:
      "أهلاً م. طارق، هل مكتب المذاكرة وإنترنت الفايبر مشمولين في إيجار الـ 2,200 ج.م؟",
    studentEn:
      "Hi Eng. Tarek, are the study desk & fiber Wi-Fi included in the EGP 2,200 rent?",
    ownerAr:
      "أيوة طبعاً! الفايبر والمياه ومكتب المذاكرة مشمولين، والتعامل معايا مباشر بدون أي عمولة.",
    ownerEn:
      "Yes! Fiber Wi-Fi, water, and the study desk are all included—direct with me, zero broker fees.",
    timeAr: "الآن",
    timeEn: "Just now",
  },
  {
    id: "broker",
    labelAr: "فيه عمولة أو تأمين؟",
    labelEn: "Any broker fee?",
    studentAr: "مفيش أي سمسار في النص؟ والتأمين بيترد آخر الترم؟",
    studentEn:
      "No broker in the middle? And is the security deposit refundable?",
    ownerAr:
      "صفر عمولة سمسار، أنا المالك مباشرة. والتأمين بيتكتب في العقد الإلكتروني وبيترد كامل عند الاستلام.",
    ownerEn:
      "Zero broker fees—I'm the direct owner. The deposit is logged in the digital lease and fully refunded.",
    timeAr: "منذ دقيقة",
    timeEn: "1m ago",
  },
  {
    id: "visit",
    labelAr: "متاح معاينة بكرة؟",
    labelEn: "Tour tomorrow?",
    studentAr: "ممكن أعدي أشوف الشقة بكرة بعد محاضرة الساعة 2؟",
    studentEn: "Can I drop by tomorrow after my 2 PM lecture to see the flat?",
    ownerAr:
      "تنوّر يا بطل! موجود من 2:30 لـ 5، هبعتلك اللوكيشن الدقيق ورقم البوابة هنا حالاً.",
    ownerEn:
      "Welcome anytime! I'm available 2:30–5 PM. Sending you the exact pin and gate code right now.",
    timeAr: "منذ دقيقتين",
    timeEn: "2m ago",
  },
];

const MIN_BUDGET = 1000;
const MAX_BUDGET = 4500;

export default function WhySakanBento() {
  const { isAr } = useLanguage();
  const [budget, setBudget] = useState(2200);
  const [roomMode, setRoomMode] = useState("shared"); // "shared" | "private"
  const [activeChatId, setActiveChatId] = useState("wifi");

  const activeChat =
    CHAT_SCENARIOS.find((c) => c.id === activeChatId) || CHAT_SCENARIOS[0];

  const modeOffset = roomMode === "private" ? 700 : 0;
  const effectiveBudget = Math.max(800, budget - modeOffset);

  const availableRooms = Math.max(
    6,
    Math.round((effectiveBudget - 700) / (roomMode === "private" ? 55 : 38))
  );
  const avgWalkMins = Math.max(
    4,
    Math.min(18, Math.round(17 - (effectiveBudget - 1000) / 240))
  );
  const brokerFeeSaved = Math.round(budget * 0.5);

  const sliderPercent = ((budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  const formatWalkTimeAr = (mins) =>
    mins <= 10 ? `${mins} دقائق` : `${mins} دقيقة`;

  return (
    <section id="why-sakan" className="py-20 px-4 sm:px-6 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* ==================== Editorial Section Header ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] rounded-full bg-[#214F40] [.dark_&]:bg-[#D9EDAB]" />
              <span
                className={`text-xs font-bold text-[#214F40] ${
                  isAr ? "tracking-normal" : "uppercase tracking-[0.18em]"
                }`}
              >
                {isAr ? "مصممة لطلاب الإسماعيلية" : "Built for Ismailia students"}
              </span>
            </div>

            <h2
              className={`text-3xl sm:text-5xl font-bold text-[#193D34] ${
                isAr
                  ? "leading-[1.35] sm:leading-[1.3] tracking-normal"
                  : "leading-[1.1] tracking-tight"
              }`}
            >
              {isAr ? (
                <>
                  كل ما تحتاجه لسكنك،{" "}
                  <span className="text-[#68766F] block sm:inline">
                    بدون تعب السماسرة.
                  </span>
                </>
              ) : (
                <>
                  Everything you need,{" "}
                  <span className="text-[#68766F] block sm:inline">
                    zero broker drama.
                  </span>
                </>
              )}
            </h2>
          </div>

          <p className="text-sm text-[#68766F] max-w-sm leading-relaxed">
            {isAr
              ? "أدوات عملية تحسب ميزانيتك بدقة وتوصّلك بالمالك مباشرة بعقد محمي وموثّق."
              : "Practical tools to plan your budget, verify every listing, and chat directly with owners."}
          </p>
        </motion.div>

        {/* ==================== 3D Tactile Bento Grid ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* -------------------- CARD 1: 3D Budget & Zone Explorer (7 cols) -------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <TiltSurface3D
              maxTilt={3.5}
              glareOpacity={0.08}
              className="rounded-[30px] bg-white border border-[#DFE5DA] p-6 sm:p-8 shadow-sakan-lg [.dark_&]:shadow-[0_20px_50px_rgba(0,0,0,0.38)] flex flex-col justify-between gap-7"
            >
              {/* Top Controls Row */}
              <div
                style={{ transform: "translateZ(18px)" }}
                className="flex flex-wrap items-center justify-between gap-4"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF0DF] text-[#214F40] text-xs font-bold">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? "محاكي الميزانية والتوفير"
                      : "Budget & Savings Simulator"}
                  </span>
                </div>

                {/* Room Mode Segmented Toggle */}
                <div className="inline-flex p-1 rounded-full bg-[#EAF0DF] border border-[#DFE5DA]">
                  {[
                    { id: "shared", ar: "غرفة مشتركة", en: "Shared" },
                    { id: "private", ar: "غرفة خاصة", en: "Private" },
                  ].map((tab) => {
                    const active = roomMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setRoomMode(tab.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-[#214F40] text-white [.dark_&]:bg-[#D9EDAB] [.dark_&]:text-[#193D34] shadow-sm"
                            : "text-[#68766F] hover:text-[#193D34]"
                        }`}
                      >
                        {isAr ? tab.ar : tab.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Headline + Big Live Price Readout */}
              <div
                style={{ transform: "translateZ(24px)" }}
                className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#193D34] mb-1.5">
                    {isAr
                      ? "شاهد ما تفتحه لك ميزانيتك الشهرية"
                      : "See what your monthly budget unlocks"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#68766F] max-w-md leading-relaxed">
                    {isAr
                      ? "اسحب المؤشر لتحديد ميزانيتك قرب جامعة قناة السويس وتعرّف على المناطق المتاحة وتوفيرك الفوري."
                      : "Drag to set your monthly budget near Suez Canal University and preview matching zones & savings."}
                  </p>
                </div>

                <div className="shrink-0 text-start sm:text-end">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#193D34] tabular-nums tracking-tight">
                    <span dir="ltr" className="inline-block">
                      {budget.toLocaleString()}
                    </span>{" "}
                    <span className="text-base font-bold text-[#214F40]">
                      {isAr ? "ج.م" : "EGP"}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#68766F]">
                    {isAr ? "للفرد / شهرياً" : "per student / month"}
                  </span>
                </div>
              </div>

              {/* Custom Tactile 3D Slider (Light & Dark Optimized) */}
              <div style={{ transform: "translateZ(28px)" }} className="space-y-3">
                <div className="relative h-9 flex items-center select-none">
                  {/* Recessed Track Base: distinct sage in Light, deep forest in Dark */}
                  <div className="relative w-full h-3 rounded-full bg-[#EAF0DF] border border-[#DFE5DA] shadow-[inset_0_1px_3px_rgba(25,61,52,0.12)] overflow-hidden">
                    <div
                      className={`absolute top-0 bottom-0 rounded-full transition-[width] duration-75 ${
                        isAr ? "bg-gradient-to-l" : "bg-gradient-to-r"
                      } from-[#214F40] to-[#4A8B6F] [.dark_&]:from-[#2B6652] [.dark_&]:to-[#D9EDAB]`}
                      style={{
                        insetInlineStart: 0,
                        width: `${sliderPercent}%`,
                      }}
                    />
                  </div>

                  {/* Physical Elevated 3D Thumb */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 w-7 h-7 rounded-full bg-white [.dark_&]:bg-[#D9EDAB] border-[3px] border-[#214F40] [.dark_&]:border-[#102921] shadow-[0_3px_10px_rgba(25,61,52,0.22)] [.dark_&]:shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex items-center justify-center transition-[left,right] duration-75"
                    style={
                      isAr
                        ? {
                            right: `${sliderPercent}%`,
                            transform: "translate(50%, -50%)",
                          }
                        : {
                            left: `${sliderPercent}%`,
                            transform: "translate(-50%, -50%)",
                          }
                    }
                  >
                    <span className="w-2 h-2 rounded-full bg-[#214F40] [.dark_&]:bg-[#102921]" />
                  </div>

                  {/* Accessible Native Range Input Overlay */}
                  <input
                    type="range"
                    min={MIN_BUDGET}
                    max={MAX_BUDGET}
                    step={100}
                    value={budget}
                    aria-label={isAr ? "الميزانية الشهرية" : "Monthly budget"}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-grab active:cursor-grabbing z-10"
                  />
                </div>

                {/* Scale Ticks */}
                <div className="flex justify-between text-[11px] font-semibold text-[#68766F] tabular-nums">
                  <span>{isAr ? "1,000 ج.م" : "1,000 EGP"}</span>
                  <span>{isAr ? "2,200 ج.م" : "2,200 EGP"}</span>
                  <span>{isAr ? "3,400 ج.م" : "3,400 EGP"}</span>
                  <span>{isAr ? "4,500 ج.م" : "4,500 EGP"}</span>
                </div>
              </div>

              {/* Dynamic Unlocked Ismailia Zones */}
              <div
                style={{ transform: "translateZ(20px)" }}
                className="space-y-2.5"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#68766F]">
                  <MapPin className="w-3.5 h-3.5 text-[#214F40]" />
                  <span>
                    {isAr
                      ? "المناطق المتاحة لميزانيتك في الإسماعيلية:"
                      : "Ismailia neighborhoods unlocked at this budget:"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ISMAILIA_ZONES.map((zone) => {
                    const unlocked = effectiveBudget >= zone.min - 150;
                    return (
                      <span
                        key={zone.id}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 ${
                          unlocked
                            ? "bg-[#EAF0DF] border-[#DFE5DA] text-[#193D34]"
                            : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F] opacity-60"
                        }`}
                      >
                        {unlocked ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#214F40] [.dark_&]:bg-[#D9EDAB]" />
                        ) : (
                          <Lock className="w-3 h-3 opacity-70" />
                        )}
                        {isAr ? zone.ar : zone.en}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Elevated 3D Metric Cards */}
              <div
                style={{ transform: "translateZ(30px)" }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
              >
                {/* Metric 1: Matching Rooms */}
                <div className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA] shadow-[0_2px_10px_rgba(25,61,52,0.04)] [.dark_&]:shadow-[0_6px_16px_rgba(0,0,0,0.22)]">
                  <div className="flex items-center justify-between mb-2.5">
                    <Home className="w-4 h-4 text-[#214F40]" />
                    <span className="text-[10px] font-semibold text-[#68766F]">
                      {isAr ? "موثّق" : "Verified"}
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-[#193D34] tabular-nums">
                    <span dir="ltr" className="inline-block">
                      {availableRooms}+
                    </span>
                  </div>
                  <p className="text-xs text-[#68766F] mt-0.5">
                    {isAr ? "غرفة مطابقة الآن" : "Matching rooms"}
                  </p>
                </div>

                {/* Metric 2: Walk to Campus */}
                <div className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA] shadow-[0_2px_10px_rgba(25,61,52,0.04)] [.dark_&]:shadow-[0_6px_16px_rgba(0,0,0,0.22)]">
                  <div className="flex items-center justify-between mb-2.5">
                    <Footprints className="w-4 h-4 text-[#214F40]" />
                    <span className="text-[10px] font-semibold text-[#68766F]">
                      {isAr ? "متوسط" : "Average"}
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-[#193D34] tabular-nums">
                    {isAr ? formatWalkTimeAr(avgWalkMins) : `${avgWalkMins} min`}
                  </div>
                  <p className="text-xs text-[#68766F] mt-0.5">
                    {isAr ? "مشياً لبوابة الجامعة" : "Walk to campus gate"}
                  </p>
                </div>

                {/* Metric 3: High-Contrast Broker Savings Card */}
                <div className="p-4 rounded-2xl bg-[#D9EDAB] border border-[#C6E08D] [.dark_&]:border-[#D9EDAB]/40 shadow-[0_6px_18px_rgba(33,79,64,0.08)] [.dark_&]:shadow-[0_10px_24px_rgba(0,0,0,0.3)]">
                  <div className="flex items-center justify-between mb-2.5">
                    <BadgePercent className="w-4 h-4 text-[#193D34]" />
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#193D34]/10 text-[#193D34]">
                      {isAr ? "توفير فوري" : "Saved"}
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-[#193D34] tabular-nums">
                    <span dir="ltr" className="inline-block">
                      {brokerFeeSaved.toLocaleString()}
                    </span>{" "}
                    <span className="text-xs font-bold">
                      {isAr ? "ج.م" : "EGP"}
                    </span>
                  </div>
                  <p className="text-xs text-[#193D34]/80 font-semibold mt-0.5">
                    {isAr ? "عمولة سمسار موفّرة" : "Broker fee saved"}
                  </p>
                </div>
              </div>
            </TiltSurface3D>
          </motion.div>

          {/* -------------------- RIGHT COLUMN: 2 Stacked 3D Cards (5 cols) -------------------- */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* CARD 2: 3D Physical Verification Pass Stack */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <TiltSurface3D
                maxTilt={7}
                glareOpacity={0.12}
                className="rounded-[30px] bg-[#214F40] border border-[#193D34]/15 [.dark_&]:border-white/10 text-white p-6 sm:p-7 shadow-[0_14px_34px_rgba(25,61,52,0.16)] [.dark_&]:shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden"
              >
                {/* Subtle Architectural Grid Texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #D9EDAB 1px, transparent 1px), linear-gradient(to bottom, #D9EDAB 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />

                {/* 3D Layered Physical ID Pass Mockup */}
                <div
                  style={{ transformStyle: "preserve-3d" }}
                  className="group/stack relative mb-6 pt-1"
                >
                  {/* Back Recessed Layer (Digital Lease) */}
                  <div className="mx-3 -mb-5 rounded-t-2xl rounded-b-xl bg-[#112C23] border border-white/15 px-4 pt-2.5 pb-8 flex items-center justify-between text-[11px] text-white/85 [transform:translateZ(10px)] group-hover/stack:[transform:translateZ(10px)_translateY(-4px)] transition-transform duration-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#D9EDAB]" />
                      {isAr ? "عقد إيجار موثّق رقمياً" : "Protected Digital Lease"}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] text-[#D9EDAB]/90"
                    >
                      #SCU-2026
                    </span>
                  </div>

                  {/* Front Elevated Layer (Student & Owner ID Card) */}
                  <div
                    style={{ transform: "translateZ(36px)" }}
                    className="relative z-10 rounded-2xl bg-gradient-to-br from-[#235444] via-[#1A4034] to-[#112C23] border border-[#D9EDAB]/30 p-4 shadow-[0_16px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]"
                  >
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#D9EDAB] text-[#193D34] flex items-center justify-center shadow-inner">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">
                            {isAr
                              ? "بطاقة التوثيق المعتمدة"
                              : "Verified Identity Pass"}
                          </div>
                          <div className="text-[10px] text-[#D9EDAB]">
                            {isAr
                              ? "مراجعة يدوية لكل حساب"
                              : "Manually reviewed accounts"}
                          </div>
                        </div>
                      </div>
                      <BadgeCheck className="w-5 h-5 text-[#D9EDAB] shrink-0" />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 rounded-xl bg-black/25 border border-white/10 px-2.5 py-2 text-[11px] text-white/90">
                        <IdCard className="w-3.5 h-3.5 text-[#D9EDAB] shrink-0" />
                        <span className="truncate">
                          {isAr ? "البطاقة القومية" : "National ID"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl bg-black/25 border border-white/10 px-2.5 py-2 text-[11px] text-white/90">
                        <GraduationCap className="w-3.5 h-3.5 text-[#D9EDAB] shrink-0" />
                        <span className="truncate">
                          {isAr ? "كارنيه الجامعة" : "Student Card"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grounded Copy */}
                <div
                  style={{ transform: "translateZ(20px)" }}
                  className="relative"
                >
                  <h3 className="text-xl font-bold text-white mb-1.5">
                    {isAr
                      ? "مجتمع موثّق الهوية 100%"
                      : "100% ID-Verified Community"}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {isAr
                      ? "لا مكان للإعلانات الوهمية؛ كل مالك وطالب بيتم التحقق من هويته الجامعية والشخصية قبل فتح المحادثة أو توقيع العقد."
                      : "Zero fake listings—every landlord and student passes ID & university verification before messaging or signing."}
                  </p>
                </div>
              </TiltSurface3D>
            </motion.div>

            {/* CARD 3: Interactive 3D Direct Owner Chat */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex-1"
            >
              <TiltSurface3D
                maxTilt={5}
                glareOpacity={0.07}
                className="rounded-[30px] bg-white border border-[#DFE5DA] p-5 sm:p-6 shadow-sakan-lg [.dark_&]:shadow-[0_20px_50px_rgba(0,0,0,0.38)] flex flex-col justify-between gap-4"
              >
                {/* Realistic Chat Header */}
                <div
                  style={{ transform: "translateZ(18px)" }}
                  className="flex items-center justify-between pb-3 border-b border-[#DFE5DA]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-9 h-9 rounded-full bg-[#214F40] text-[#D9EDAB] font-bold text-sm flex items-center justify-center shadow-sm">
                      {isAr ? "ط" : "T"}
                      <span className="absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full bg-[#4EA865] border-2 border-white [.dark_&]:border-[#12231D]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-xs font-bold text-[#193D34]">
                        <span>{isAr ? "م. طارق محمود" : "Eng. Tarek M."}</span>
                        <BadgeCheck className="w-3.5 h-3.5 text-[#214F40]" />
                      </div>
                      <span className="text-[10px] text-[#68766F]">
                        {isAr
                          ? "مالك مباشر • يرد خلال 5 دقائق"
                          : "Direct owner • Replies in ~5m"}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#EAF0DF] text-[#214F40]">
                    <MessageSquareText className="w-3 h-3" />
                    {isAr ? "شات مباشر" : "Direct"}
                  </span>
                </div>

                {/* Elevated 3D Chat Bubbles */}
                <div
                  style={{ transform: "translateZ(30px)" }}
                  className="min-h-[138px] flex flex-col justify-center"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeChat.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-2.5"
                    >
                      {/* Student Message */}
                      <div className="bg-[#FAFAF5] border border-[#DFE5DA] rounded-2xl rounded-ss-sm px-3.5 py-2.5 text-xs text-[#193D34] leading-relaxed max-w-[88%]">
                        {isAr ? activeChat.studentAr : activeChat.studentEn}
                      </div>

                      {/* Owner Reply */}
                      <div className="bg-[#214F40] text-white rounded-2xl rounded-se-sm px-3.5 py-2.5 text-xs leading-relaxed ms-auto max-w-[90%] shadow-[0_6px_16px_rgba(25,61,52,0.14)] [.dark_&]:shadow-[0_8px_20px_rgba(0,0,0,0.3)]">
                        <p>{isAr ? activeChat.ownerAr : activeChat.ownerEn}</p>
                        <span className="flex items-center justify-end gap-1 text-[10px] text-[#D9EDAB] mt-1">
                          {isAr ? activeChat.timeAr : activeChat.timeEn}
                          <CheckCheck className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Interactive Quick-Ask Chips */}
                <div
                  style={{ transform: "translateZ(22px)" }}
                  className="pt-2.5 border-t border-[#DFE5DA]/70"
                >
                  <p className="text-[10px] font-semibold text-[#68766F] mb-2">
                    {isAr ? "جرّب تسأل المالك:" : "Try asking the owner:"}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {CHAT_SCENARIOS.map((item) => {
                      const active = item.id === activeChatId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveChatId(item.id)}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#214F40] border-[#214F40] text-white [.dark_&]:bg-[#D9EDAB] [.dark_&]:border-[#D9EDAB] [.dark_&]:text-[#193D34]"
                              : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F] hover:border-[#214F40]/40 hover:text-[#193D34]"
                          }`}
                        >
                          {isAr ? item.labelAr : item.labelEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </TiltSurface3D>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}