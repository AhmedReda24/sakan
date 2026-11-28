import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Star,
  Sparkles,
  MapPin,
  TrendingDown,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import TiltCard3D from "@/components/shared/TiltCard3D";

const liveTickerItems = [
  {
    id: 1,
    areaAr: "أرض الجمعيات",
    areaEn: "Ard El-Gamayat",
    metricAr: "من 1,350 ج.م",
    metricEn: "From 1,350 EGP",
    tagAr: "4 د للجامعة",
    tagEn: "4m walk",
    accent: "emerald",
  },
  {
    id: 2,
    areaAr: "حي السلام",
    areaEn: "Hay El-Salam",
    metricAr: "من 950 ج.م",
    metricEn: "From 950 EGP",
    tagAr: "متاح 6 سراير",
    tagEn: "6 beds left",
    accent: "lime",
  },
  {
    id: 3,
    areaAr: "الجامعة الأهلية",
    areaEn: "National Univ.",
    metricAr: "8 كليات",
    metricEn: "8 Faculties",
    tagAr: "سكن قريب",
    tagEn: "Near bus",
    accent: "sky",
  },
  {
    id: 4,
    areaAr: "شارع العشريني",
    areaEn: "El-Eshreeny St.",
    metricAr: "من 1,150 ج.م",
    metricEn: "From 1,150 EGP",
    tagAr: "0% سمسرة",
    tagEn: "0% Broker",
    accent: "lime",
  },
  {
    id: 5,
    areaAr: "الجامعة القديمة",
    areaEn: "Old Campus",
    metricAr: "حي الإفرنج",
    metricEn: "El-Efrang",
    tagAr: "3 د مشياً",
    tagEn: "3m walk",
    accent: "amber",
  },
  {
    id: 6,
    areaAr: "المرحلة الخامسة",
    areaEn: "El-Khamsa",
    metricAr: "غرف سنجل",
    metricEn: "Private Rooms",
    tagAr: "بنات / شباب",
    tagEn: "Boys / Girls",
    accent: "rose",
  },
  {
    id: 7,
    areaAr: "الشيخ زايد",
    areaEn: "El-Sheikh Zayed",
    metricAr: "ستوديو مستقل",
    metricEn: "Full Studio",
    tagAr: "جولة 360°",
    tagEn: "360° Tour",
    accent: "emerald",
  },
];

/* ==================== 4 Custom 3D Visual Scenes (No Generic Icons) ==================== */

function ZeroBrokerVisual({ isAr }) {
  return (
    <div className="relative h-44 w-full flex items-center justify-center overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute w-32 h-32 rounded-full bg-[#D9EDAB]/40 blur-2xl" />

      {/* Back Floating Card */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-8, -6, -8] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -translate-x-10 translate-y-3 w-28 h-20 rounded-2xl bg-[#193D34]/90 border border-white/15 shadow-xl p-2.5 flex flex-col justify-between"
      >
        <span className="text-[9px] text-white/60 line-through">
          {isAr ? "عمولة سمسار" : "Broker Fee"}
        </span>
        <span className="text-xs font-bold text-rose-300 line-through">
          1,500 {isAr ? "ج.م" : "EGP"}
        </span>
      </motion.div>

      {/* Main 3D Coin/Shield */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [4, 7, 4] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 translate-x-5 -translate-y-2 w-28 h-28 rounded-[26px] bg-gradient-to-br from-[#214F40] via-[#193D34] to-[#0D211B] border-2 border-[#D9EDAB]/60 shadow-[0_20px_40px_rgba(0,0,0,0.35)] flex flex-col items-center justify-center"
      >
        <span className="text-4xl font-black text-[#D9EDAB] tracking-tighter leading-none">
          0%
        </span>
        <span className="text-[10px] font-bold text-white/90 mt-1">
          {isAr ? "بدون سماسرة" : "ZERO FEES"}
        </span>
        <div className="absolute -top-2.5 -end-2.5 w-7 h-7 rounded-full bg-[#D9EDAB] text-[#193D34] flex items-center justify-center shadow-md">
          <TrendingDown className="w-4 h-4" />
        </div>
      </motion.div>
    </div>
  );
}

function VerifiedRoomsVisual({ isAr }) {
  return (
    <div className="relative h-44 w-full flex items-center justify-center overflow-hidden">
      <div className="absolute w-36 h-36 rounded-full bg-emerald-400/20 blur-2xl" />

      {/* Stacked 3D Mini Property Cards */}
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [-7, -5, -7] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -translate-x-9 translate-y-2 w-32 h-24 rounded-2xl overflow-hidden border-2 border-white/80 shadow-lg"
      >
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=300&q=70"
          alt="Room 1"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -9, 0], rotate: [6, 8, 6] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 translate-x-6 -translate-y-1 w-36 h-28 rounded-2xl overflow-hidden border-2 border-[#D9EDAB] shadow-[0_18px_35px_rgba(0,0,0,0.3)]"
      >
        <img
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=300&q=70"
          alt="Room 2"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D9EDAB] text-[#193D34] text-[9px] font-bold">
            <ShieldCheck className="w-3 h-3" />
            {isAr ? "موثق 360°" : "Verified 360°"}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function MonthlySavingsVisual({ isAr }) {
  const bars = [
    { h: "h-12", val: "400", active: false },
    { h: "h-16", val: "750", active: false },
    { h: "h-20", val: "950", active: false },
    { h: "h-28", val: "1,200", active: true },
  ];

  return (
    <div className="relative h-44 w-full flex items-end justify-center pb-5 px-6 overflow-hidden">
      <div className="absolute top-4 w-32 h-32 rounded-full bg-amber-300/25 blur-2xl" />

      <div className="relative z-10 flex items-end gap-3">
        {bars.map((bar, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0.4, opacity: 0.6 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{ originY: 1 }}
            className="flex flex-col items-center gap-1.5"
          >
            {bar.active && (
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="px-2 py-0.5 rounded-full bg-[#193D34] text-[#D9EDAB] text-[10px] font-bold shadow-md whitespace-nowrap"
              >
                +{bar.val} {isAr ? "ج.م" : "EGP"}
              </motion.span>
            )}
            <div
              className={`w-9 ${bar.h} rounded-t-xl rounded-b-md shadow-md ${
                bar.active
                  ? "bg-gradient-to-t from-[#193D34] to-[#2E7D63] border border-[#D9EDAB]/60"
                  : "bg-[#193D34]/20 border border-[#193D34]/10"
              }`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StudentRatingVisual({ isAr }) {
  return (
    <div className="relative h-44 w-full flex items-center justify-center overflow-hidden">
      <div className="absolute w-32 h-32 rounded-full bg-sky-300/25 blur-2xl" />

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-52 rounded-2xl bg-[#193D34] text-white p-3.5 shadow-[0_18px_36px_rgba(0,0,0,0.28)] border border-white/15 space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className="w-3.5 h-3.5 fill-[#D9EDAB] text-[#D9EDAB]"
              />
            ))}
          </div>
          <span className="text-xs font-black text-[#D9EDAB]">4.9 / 5</span>
        </div>

        <p className="text-[10px] text-white/80 leading-relaxed">
          {isAr
            ? '"حجزت شقتي في أرض الجمعيات بدون سمسار وفي 10 دقائق!"'
            : '"Booked my flat in Ard El-Gamayat in 10 mins with 0% fees!"'}
        </p>

        <div className="flex items-center justify-between pt-1 border-t border-white/10">
          <div className="flex -space-x-1.5 rtl:space-x-reverse">
            {["bg-[#D9EDAB]", "bg-emerald-400", "bg-sky-300"].map((bg, i) => (
              <span
                key={i}
                className={`w-5 h-5 rounded-full ${bg} border-2 border-[#193D34]`}
              />
            ))}
          </div>
          <span className="text-[9px] font-semibold text-[#D9EDAB]">
            {isAr ? "+1,400 طالب موثق" : "+1,400 verified students"}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ==================== Main Section ==================== */

export default function StatsMarquee() {
  const { isAr } = useLanguage();
  const { isDark } = useTheme();

  const cards = [
    {
      id: "broker",
      metric: "0%",
      titleAr: "عمولة سماسرة",
      titleEn: "Zero Broker Fees",
      descAr: "تواصل وحجز مباشر مع الملاك الموثقين في الإسماعيلية بدون أي وسطاء.",
      descEn: "Direct booking with verified homeowners in Ismailia—no middlemen.",
      ctaAr: "استكشف الشقق",
      ctaEn: "Explore homes",
      href: "#listings",
      lightBg: "from-[#EAF6D3] via-[#F4FAE8] to-[#FFFFFF]",
      darkBg: "from-[#17362A] via-[#112820] to-[#0D1E18]",
      Visual: ZeroBrokerVisual,
    },
    {
      id: "verified",
      metric: "+520",
      titleAr: "غرفة طلابية موثقة",
      titleEn: "Verified Rooms",
      descAr: "شقق وغرف مفحوصة بجولات 360° قرب الجامعة الجديدة والقديمة والأهلية.",
      descEn: "Inspected 360° rooms near New, Old & National SCU campuses.",
      ctaAr: "تصفح الغرف",
      ctaEn: "Browse rooms",
      href: "#listings",
      lightBg: "from-[#DFF3EC] via-[#EEF9F5] to-[#FFFFFF]",
      darkBg: "from-[#12332F] via-[#0E2623] to-[#0B1C1A]",
      Visual: VerifiedRoomsVisual,
    },
    {
      id: "savings",
      metricAr: "1,200 ج.م",
      metricEn: "EGP 1,200",
      titleAr: "متوسط التوفير الشهري",
      titleEn: "Avg. Monthly Savings",
      descAr: "أسعار حقيقية للفرد وللغرفة وللشقة كاملة بدون أي مصاريف خفية.",
      descEn: "Transparent per-bed, per-room & full-flat rates with no hidden costs.",
      ctaAr: "قارن الأسعار",
      ctaEn: "Compare prices",
      href: "#listings",
      lightBg: "from-[#FDF2D8] via-[#FEF8EB] to-[#FFFFFF]",
      darkBg: "from-[#282B1B] via-[#1B2319] to-[#111B16]",
      Visual: MonthlySavingsVisual,
    },
    {
      id: "rating",
      metric: "4.9/5",
      titleAr: "تقييم طلاب الجامعة",
      titleEn: "Student Rating",
      descAr: "تقييمات حقيقية من أكثر من 1,400 طالب وطالبة في جامعة قناة السويس.",
      descEn: "Real reviews from 1,400+ Suez Canal University students.",
      ctaAr: "اقرأ الآراء",
      ctaEn: "Read reviews",
      href: "#listings",
      lightBg: "from-[#E4F0FB] via-[#F2F7FD] to-[#FFFFFF]",
      darkBg: "from-[#132933] via-[#0F2127] to-[#0C191D]",
      Visual: StudentRatingVisual,
    },
  ];

  const tickerLoop = [...liveTickerItems, ...liveTickerItems];

  return (
    <section className="py-16 relative overflow-hidden">
      {/* ==================== 1. Live Interactive Ticker (MetaMask Style) ==================== */}
      <div className="mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-4 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#214F40]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              {isAr
                ? "نبض سكن الإسماعيلية الآن • تحديث مباشر"
                : "Ismailia Housing Pulse • Live Feed"}
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-xs text-[#68766F]">
            <Building2 className="w-3.5 h-3.5 text-[#214F40]" />
            {isAr
              ? "الجديدة • القديمة • الإسماعيلية الأهلية"
              : "New • Old • National Univ."}
          </span>
        </div>

        {/* Scrolling Ticker Track */}
        <div className="relative w-full overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 start-0 w-20 z-10 bg-gradient-to-e from-[#FAFAF5] to-transparent dark:from-[#0B1612]" />
          <div className="pointer-events-none absolute inset-y-0 end-0 w-20 z-10 bg-gradient-to-s from-[#FAFAF5] to-transparent dark:from-[#0B1612]" />

          <motion.div
            animate={{ x: isAr ? ["0%", "50%"] : ["0%", "-50%"] }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-3 w-max"
          >
            {tickerLoop.map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href="#listings"
                className="group flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-[#DFE5DA] shadow-[0_4px_14px_rgba(25,61,52,0.04)] hover:border-[#214F40] transition-all"
              >
                <span className="w-7 h-7 rounded-full bg-[#EAF0DF] text-[#214F40] flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>

                <div className="flex items-center gap-2 whitespace-nowrap">
                  <span className="text-xs font-bold text-[#193D34]">
                    {isAr ? item.areaAr : item.areaEn}
                  </span>
                  <span className="text-xs font-semibold text-[#68766F]">
                    {isAr ? item.metricAr : item.metricEn}
                  </span>
                </div>

                <span className="px-2.5 py-0.5 rounded-full bg-[#193D34] text-[#D9EDAB] text-[10px] font-bold whitespace-nowrap">
                  {isAr ? item.tagAr : item.tagEn}
                </span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ==================== 2. Editorial 3D Showcase Cards ==================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
              <Sparkles className="w-3.5 h-3.5" />
              {isAr ? "ليه طلاب الإسماعيلية بيختارونا؟" : "Why Students Choose Us"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#193D34] tracking-tight mt-2">
              {isAr
                ? "أرقام حقيقية. وتجربة سكن مختلفة تماماً."
                : "Real numbers. A whole new housing experience."}
            </h2>
          </div>
          <p className="text-sm text-[#68766F] max-w-md">
            {isAr
              ? "صمّمنا المنصة خصيصاً لطلاب جامعة قناة السويس عشان تلاقي سكنك بأمان، شفافية، وبدون جنيه عمولة."
              : "Built specifically for Suez Canal University students—safe, transparent, and 100% broker-free."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, idx) => {
            const VisualComponent = card.Visual;
            return (
              <TiltCard3D key={card.id} maxTilt={7} className="rounded-[28px]">
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`h-full rounded-[28px] border border-[#DFE5DA] bg-gradient-to-b ${
                    isDark ? card.darkBg : card.lightBg
                  } p-5 flex flex-col justify-between shadow-[0_10px_30px_rgba(25,61,52,0.06)] hover:shadow-[0_18px_45px_rgba(25,61,52,0.12)] transition-shadow`}
                >
                  {/* Top 3D Custom Visual */}
                  <VisualComponent isAr={isAr} />

                  {/* Bottom Editorial Content */}
                  <div className="pt-2 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-3xl font-black text-[#193D34] tracking-tight">
                        {card.metric || (isAr ? card.metricAr : card.metricEn)}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#193D34]">
                        {isAr ? card.titleAr : card.titleEn}
                      </h3>
                      <p className="text-xs text-[#68766F] leading-relaxed mt-1">
                        {isAr ? card.descAr : card.descEn}
                      </p>
                    </div>

                    <a
                      href={card.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#193D34] hover:bg-[#214F40] text-white text-xs font-semibold transition-colors shadow-sm"
                    >
                      <span>{isAr ? card.ctaAr : card.ctaEn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}