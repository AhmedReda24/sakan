import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Wifi,
  ShieldCheck,
  LampDesk,
  KeyRound,
  ScanEye,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const hotspots = [
  {
    id: "desk",
    label: "Study Space Verified",
    labelAr: "مساحة مذاكرة موثقة",
    detail: "Ergonomic desk, natural daylight & quiet acoustic check passed.",
    detailAr: "مكتب مريح، إضاءة طبيعية، واجتياز فحص الهدوء للمذاكرة.",
    metric: "100% Study-Ready",
    metricAr: "جاهزة للمذاكرة 100%",
    icon: LampDesk,
    pos: { top: "58%", left: "66%" },
  },
  {
    id: "wifi",
    label: "Fiber Internet Tested",
    labelAr: "إنترنت فايبر مُختبر",
    detail: "On-site speed test verified for Zoom lectures & graduation projects.",
    detailAr: "تم اختبار السرعة ميدانياً لمحاضرات زوم ومشاريع التخرج.",
    metric: "65 Mbps Avg.",
    metricAr: "متوسط 65 ميجابت",
    icon: Wifi,
    pos: { top: "36%", left: "34%" },
  },
  {
    id: "security",
    label: "Safety & Owner ID",
    labelAr: "الأمان وهوية المالك",
    detail: "Building entrance, locks, and homeowner national ID verified in person.",
    detailAr: "تم التحقق شخصياً من مدخل العمارة والأقفال والبطاقة الشخصية للمالك.",
    metric: "Tier-1 Verified",
    metricAr: "توثيق مستوى أول",
    icon: ShieldCheck,
    pos: { top: "24%", left: "72%" },
  },
  {
    id: "lease",
    label: "Fair Student Lease",
    labelAr: "عقد طلابي عادل",
    detail: "Transparent monthly rent with zero hidden utilities or broker cuts.",
    detailAr: "إيجار شهري شفاف بدون أي مصاريف خفية أو عمولة سماسرة.",
    metric: "0% Commission",
    metricAr: "0% عمولة",
    icon: KeyRound,
    pos: { top: "74%", left: "28%" },
  },
];

const trustPills = [
  { en: "Verified homeowners", ar: "ملاك موثقون" },
  { en: "Student-friendly leases", ar: "عقود مناسبة للطلاب" },
  { en: "No hidden surprises", ar: "بدون أي مفاجآت خفية" },
];

export default function VerificationXRay() {
  const { isAr } = useLanguage();
  const [activeSpot, setActiveSpot] = useState(hotspots[0]);

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#193D34] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Interactive X-Ray Room Image */}
        <div className="lg:col-span-7">
          <div className="relative rounded-[28px] overflow-hidden border border-white/15 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80"
              alt={
                isAr
                  ? "فحص غرفة طلابية موثقة"
                  : "Verified Student Room Inspection"
              }
              className="w-full h-[360px] sm:h-[440px] object-cover brightness-90"
            />

            {/* Top Scanner Pill */}
            <div className="absolute top-4 start-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#193D34]/85 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#D9EDAB]">
              <ScanEye className="w-4 h-4" />
              {isAr
                ? "اضغط على أي نقطة نابضة للفحص"
                : "Click any pulsing dot to inspect"}
            </div>

            {/* Interactive Pulsing Hotspots */}
            {hotspots.map((spot) => {
              const isActive = activeSpot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveSpot(spot)}
                  style={{ top: spot.pos.top, left: spot.pos.left }}
                  aria-label={isAr ? spot.labelAr : spot.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
                >
                  <span className="relative flex h-8 w-8 items-center justify-center">
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        isActive ? "bg-[#D9EDAB]" : "bg-white"
                      }`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-4 w-4 border-2 transition-transform ${
                        isActive
                          ? "bg-[#D9EDAB] border-[#193D34] scale-125"
                          : "bg-white border-[#214F40] group-hover:scale-110"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Inspection Report */}
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9EDAB]">
            {isAr ? "كيف نعمل" : "How We Work"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight mt-2 mb-4">
            {isAr
              ? "كل شقة يتم فحصها قبل نشرها."
              : "Every home is checked before it is listed."}
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-7">
            {isAr
              ? "يتم زيارة كل شقة وتصويرها وتوثيقها بواسطة فريقنا. الأسعار مؤكدة مسبقاً والعقود مكتوبة بلغة واضحة وبسيطة."
              : "Each listing is visited, photographed, and verified by our team. Prices are confirmed upfront and contracts are written in plain language."}
          </p>

          {/* Active Hotspot Details Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpot.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-5 mb-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#D9EDAB] text-[#193D34] flex items-center justify-center">
                    <activeSpot.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-base">
                    {isAr ? activeSpot.labelAr : activeSpot.label}
                  </h3>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#D9EDAB]/20 text-[#D9EDAB]">
                  {isAr ? activeSpot.metricAr : activeSpot.metric}
                </span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {isAr ? activeSpot.detailAr : activeSpot.detail}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Trust Pills */}
          <div className="flex flex-wrap gap-2.5">
            {trustPills.map((item) => (
              <span
                key={item.en}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/90"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9EDAB]" />
                {isAr ? item.ar : item.en}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}