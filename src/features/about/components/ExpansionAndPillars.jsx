import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  ShieldCheck,
  BarChart3,
  Layers,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const pillars = [
  {
    icon: BrainCircuit,
    title: "AI Roommate Matchmaker",
    titleAr: "مطابقة الزملاء بالذكاء الاصطناعي",
    desc: "Compatibility scoring engine that pairs students by study habits, sleep schedule, and lifestyle.",
    descAr:
      "محرك ذكي يحسب نسبة التوافق بين الطلاب بناءً على عادات المذاكرة ومواعيد النوم وأسلوب الحياة.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Trust Verification",
    titleAr: "توثيق أمني كامل",
    desc: "Encrypted national ID & university card validation with role-based access control (RBAC).",
    descAr:
      "التحقق المشفر من البطاقة الشخصية والكارنيه الجامعي مع نظام صلاحيات محكم (RBAC).",
  },
  {
    icon: BarChart3,
    title: "Smart Price Analytics",
    titleAr: "تحليل ذكي للأسعار",
    desc: "Real-time neighborhood rent benchmarks so students never overpay for campus-side rooms.",
    descAr:
      "مؤشرات فورية لمتوسط إيجارات الأحياء حتى لا يدفع الطالب أكثر من السعر العادل قرب الجامعة.",
  },
  {
    icon: Layers,
    title: "Full-Stack Web & Mobile",
    titleAr: "تجربة ويب وموبايل متكاملة",
    desc: "Seamless cross-platform experience with instant messaging, 360° tours, and live maps.",
    descAr:
      "تجربة سلسة عبر جميع الأجهزة تشمل المراسلة الفورية وجولات 360° والخرائط التفاعلية.",
  },
];

const cities = [
  {
    id: "ismailia",
    name: "Ismailia",
    nameAr: "الإسماعيلية",
    uni: "Suez Canal University",
    uniAr: "جامعة قناة السويس",
    status: "Live Now",
    statusAr: "متاح الآن",
    rooms: "520+ Verified Rooms",
    roomsAr: "+520 غرفة موثقة",
    active: true,
    pos: { top: "38%", left: "68%" },
  },
  {
    id: "cairo",
    name: "Cairo & Giza",
    nameAr: "القاهرة والجيزة",
    uni: "Cairo & Ain Shams Univ.",
    uniAr: "جامعتا القاهرة وعين شمس",
    status: "Phase 2 — Q3",
    statusAr: "المرحلة الثانية — قريباً",
    rooms: "Waitlist Open",
    roomsAr: "قائمة الانتظار مفتوحة",
    active: false,
    pos: { top: "52%", left: "48%" },
  },
  {
    id: "mansoura",
    name: "Mansoura",
    nameAr: "المنصورة",
    uni: "Mansoura University",
    uniAr: "جامعة المنصورة",
    status: "Phase 2 — Q4",
    statusAr: "المرحلة الثانية — قريباً",
    rooms: "Waitlist Open",
    roomsAr: "قائمة الانتظار مفتوحة",
    active: false,
    pos: { top: "24%", left: "54%" },
  },
  {
    id: "alex",
    name: "Alexandria",
    nameAr: "الإسكندرية",
    uni: "Alexandria University",
    uniAr: "جامعة الإسكندرية",
    status: "Phase 3",
    statusAr: "المرحلة الثالثة",
    rooms: "Coming Soon",
    roomsAr: "قريباً",
    active: false,
    pos: { top: "22%", left: "26%" },
  },
];

export default function ExpansionAndPillars() {
  const { isAr } = useLanguage();
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  return (
    <section className="py-20 px-4 sm:px-6 space-y-24">
      {/* Part 1: Under the Hood — Engineering Pillars */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
            {isAr ? "تحت الغطاء التقني" : "Under The Hood"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] mt-2">
            {isAr
              ? "مُصممة للثقة والسرعة والقابلية للتوسع."
              : "Engineered for trust, speed, and scale."}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-[24px] bg-white border border-[#DFE5DA] p-6 shadow-xs hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#EAF0DF] text-[#214F40] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#193D34] mb-2">
                  {isAr ? item.titleAr : item.title}
                </h3>
                <p className="text-xs text-[#68766F] leading-relaxed">
                  {isAr ? item.descAr : item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Part 2: Interactive Egypt Expansion Radar */}
      <div className="max-w-7xl mx-auto rounded-[32px] bg-[#EAF0DF] border border-[#DFE5DA] p-6 sm:p-10 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
            {isAr ? "رادار التوسع" : "Expansion Radar"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] mt-2 mb-4">
            {isAr
              ? "نبدأ من الإسماعيلية.. ونتوسع في كل مصر."
              : "Starting in Ismailia. Scaling across Egypt."}
          </h2>
          <p className="text-sm text-[#68766F] leading-relaxed mb-6">
            {isAr
              ? "اضغط على أي مدينة على الرادار لاستكشاف خطة توسعنا في المدن الجامعية المصرية."
              : "Click any city node on the radar to explore our rollout roadmap for Egyptian university hubs."}
          </p>

          {/* Selected City Info Card */}
          <div className="rounded-2xl bg-white border border-[#DFE5DA] p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-[#193D34] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#214F40]" />
                {isAr ? selectedCity.nameAr : selectedCity.name}
              </h3>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                  selectedCity.active
                    ? "bg-[#D9EDAB] text-[#193D34]"
                    : "bg-[#FAFAF5] text-[#68766F] border border-[#DFE5DA]"
                }`}
              >
                {isAr ? selectedCity.statusAr : selectedCity.status}
              </span>
            </div>
            <p className="text-xs text-[#68766F]">
              {isAr ? selectedCity.uniAr : selectedCity.uni}
            </p>
            <p className="text-sm font-semibold text-[#214F40] mt-2">
              {isAr ? selectedCity.roomsAr : selectedCity.rooms}
            </p>
          </div>
        </div>

        {/* Radar Visual */}
        <div className="lg:col-span-7">
          <div className="relative h-[320px] sm:h-[360px] rounded-[28px] bg-[#193D34] overflow-hidden border border-white/10 flex items-center justify-center">
            {/* Concentric Radar Rings */}
            <div className="w-40 h-40 rounded-full border border-white/10 absolute" />
            <div className="w-72 h-72 rounded-full border border-white/10 absolute" />
            <div className="w-[420px] h-[420px] rounded-full border border-white/10 absolute" />

            {/* City Nodes */}
            {cities.map((city) => {
              const isSelected = selectedCity.id === city.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  style={{ top: city.pos.top, left: city.pos.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-1.5 cursor-pointer group"
                >
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    {city.active && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D9EDAB] opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-3.5 w-3.5 transition-transform ${
                        isSelected
                          ? "bg-[#D9EDAB] scale-125 ring-4 ring-[#D9EDAB]/30"
                          : "bg-white/80 group-hover:scale-110"
                      }`}
                    />
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                      isSelected
                        ? "bg-[#D9EDAB] text-[#193D34]"
                        : "bg-white/10 text-white backdrop-blur-sm"
                    }`}
                  >
                    {isAr ? city.nameAr : city.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part 3: Final CTA Banner */}
      <div className="max-w-5xl mx-auto text-center rounded-[32px] bg-[#214F40] text-white p-10 sm:p-14 shadow-xl">
        <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
          {isAr
            ? "جاهز تلاقي سكنك في الإسماعيلية؟"
            : "Ready to find your place in Ismailia?"}
        </h2>
        <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto mb-8">
          {isAr
            ? "تصفح الشقق الطلابية الموثقة بالقرب من الجامعة أو اعرض شقتك للإيجار بدون أي عمولة سماسرة."
            : "Browse verified student homes near campus or list your apartment with zero broker commissions."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D9EDAB] text-[#193D34] text-sm font-bold hover:opacity-90 transition"
          >
            {isAr ? "ابحث عن سكن" : "Find a home"}{" "}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href="/#homeowners"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition"
          >
            {isAr ? "اعرض شقتك" : "List your home"}
          </a>
        </div>
      </div>
    </section>
  );
}