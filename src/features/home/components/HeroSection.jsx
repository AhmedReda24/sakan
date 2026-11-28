import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Sparkles,
  CheckCircle2,
  Users,
  Wallet,
  BedDouble,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import CustomSelect from "@/components/shared/CustomSelect";
import {
  campusOptions,
  ismailiaAreas,
  budgetOptions,
} from "@/features/home/data/ismailiaAreas";

const mapProperties = [
  {
    id: 1,
    price: "EGP 950",
    priceAr: "950 ج.م",
    title: "Hay El-Salam Apartment",
    titleAr: "شقة حي السلام",
    area: "Hay El-Salam, Ismailia",
    areaAr: "حي السلام، الإسماعيلية",
    distance: "7 min walk to Suez Canal Univ.",
    distanceAr: "7 دقائق مشياً لجامعة قناة السويس",
    type: "Shared Room • Girls",
    typeAr: "غرفة مشتركة • بنات",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
    pos: { top: "38%", left: "16%" },
  },
  {
    id: 2,
    price: "EGP 1,350",
    priceAr: "1,350 ج.م",
    title: "Ard El-Gamayat Apartment",
    titleAr: "شقة أرض الجمعيات",
    area: "Ard El-Gamayat, Ismailia",
    areaAr: "أرض الجمعيات، الإسماعيلية",
    distance: "4 min walk to Suez Canal Univ.",
    distanceAr: "4 دقائق مشياً لجامعة قناة السويس",
    type: "Shared Room • Boys",
    typeAr: "غرفة مشتركة • شباب",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80",
    pos: { top: "62%", left: "52%" },
  },
  {
    id: 3,
    price: "EGP 1,150",
    priceAr: "1,150 ج.م",
    title: "El-Eshreeny St. Apartment",
    titleAr: "شقة شارع العشريني",
    area: "El-Eshreeny St., Ismailia",
    areaAr: "شارع العشريني، الإسماعيلية",
    distance: "8 min to Suez Canal Univ.",
    distanceAr: "8 دقائق لجامعة قناة السويس",
    type: "Shared Room • Boys",
    typeAr: "غرفة مشتركة • شباب",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    pos: { top: "30%", left: "78%" },
  },
  {
    id: 4,
    price: "EGP 2,200",
    priceAr: "2,200 ج.م",
    title: "5th District Private Rooms",
    titleAr: "غرف خاصة بالمرحلة الخامسة",
    area: "El-Khamsa, Ismailia",
    areaAr: "الخامسة، الإسماعيلية",
    distance: "6 min walk to Suez Canal Univ.",
    distanceAr: "6 دقائق مشياً لجامعة قناة السويس",
    type: "Private Room • Girls",
    typeAr: "غرفة خاصة • بنات",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80",
    pos: { top: "68%", left: "26%" },
  },
  {
    id: 5,
    price: "EGP 3,600",
    priceAr: "3,600 ج.م",
    title: "El-Sheikh Zayed Studio",
    titleAr: "ستوديو الشيخ زايد",
    area: "El-Sheikh Zayed, Ismailia",
    areaAr: "الشيخ زايد، الإسماعيلية",
    distance: "8 min to Suez Canal Univ.",
    distanceAr: "8 دقائق لجامعة قناة السويس",
    type: "Studio • Boys",
    typeAr: "ستوديو • شباب",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
    pos: { top: "64%", left: "82%" },
  },
];

const liveActivities = [
  {
    en: "A student just booked a bed in Ard El-Gamayat (4 min from Campus)",
    ar: "طالب حجز سريراً للتو في أرض الجمعيات (4 دقائق من الجامعة)",
  },
  {
    en: "New verified 360° flat added in Hay El-Salam & El-Efrang",
    ar: "تمت إضافة شقة موثقة بجولة 360° في حي السلام وحي الإفرنج",
  },
  {
    en: "3 students saved EGP 1,500 in broker fees today",
    ar: "3 طلاب وفّروا 1,500 ج.م عمولة سماسرة اليوم",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection({
  filters = {
    campus: "all",
    area: "all",
    budget: "any",
    roomType: "any",
    gender: "all",
  },
  setFilters,
}) {
  const { isDark } = useTheme();
  const { isAr } = useLanguage();
  const [selectedPin, setSelectedPin] = useState(mapProperties[1]);
  const [activityIndex, setActivityIndex] = useState(0);

  const currentCampus = filters.campus || "all";

  const sortedAreas = [...ismailiaAreas].sort((a, b) => {
    if (currentCampus === "old") return a.orderOld - b.orderOld;
    if (currentCampus === "ahlia") return a.orderAhlia - b.orderAhlia;
    return a.orderNew - b.orderNew;
  });

  const updateFilter = (key, value) => {
    if (setFilters) {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActivityIndex((prev) => (prev + 1) % liveActivities.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-28 pb-16">
      {/* Top Content (z-40 so dropdowns always stay above the map) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-40 max-w-6xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Top Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 rounded-full bg-[#EAF0DF] border border-[#DFE5DA] px-4 py-1.5 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#214F40]" />
          <span className="text-xs sm:text-sm font-medium text-[#214F40]">
            {isAr ? "مدينة جديدة. بشعور مألوف." : "A new city. A familiar feeling."}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#193D34] leading-[1.08] mb-5"
        >
          {isAr ? (
            <>
              مكان للسكن.
              <br />
              <span className="text-[#214F40]">ومكان تنتمي إليه.</span>
            </>
          ) : (
            <>
              A place to stay.
              <br />
              <span className="text-[#214F40]">A place to belong.</span>
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-base sm:text-lg text-[#68766F] mb-7 leading-relaxed"
        >
          {isAr ? (
            <>
              اعثر على سكن طلابي مريح، وزملاء متوافقين، وركنك الخاص بالقرب من
              جامعة قناة السويس — مباشرةً من ملاك موثقين وبـ{" "}
              <span className="font-semibold text-[#193D34]">
                0% عمولة سماسرة.
              </span>
            </>
          ) : (
            <>
              Find student-friendly homes, welcoming housemates, and your own
              little corner near Suez Canal Univ.—directly from verified
              homeowners with{" "}
              <span className="font-semibold text-[#193D34]">
                0% broker fees.
              </span>
            </>
          )}
        </motion.p>

        {/* Campus Switcher: All | New Campus | Old Campus | National Univ. (Ahlia) */}
        <motion.div
          variants={itemVariants}
          className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white border border-[#DFE5DA] shadow-sm mb-4"
        >
          {campusOptions.map((c) => {
            const isActive = currentCampus === c.value;
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => {
                  updateFilter("campus", c.value);
                  updateFilter("area", "all");
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isActive
                    ? "bg-[#214F40] text-white shadow-sm"
                    : "text-[#68766F] hover:text-[#193D34]"
                }`}
              >
                {isAr ? c.labelAr : c.labelEn}
              </button>
            );
          })}
        </motion.div>

        {/* Upgraded 4-Filter Floating Search Bar */}
        <motion.div
          variants={itemVariants}
          className="relative z-50 max-w-6xl mx-auto bg-white rounded-3xl sm:rounded-full border border-[#DFE5DA] p-2 shadow-[0_12px_40px_rgba(25,61,52,0.09)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-1 items-center">
            {/* Ismailia Area (Sorted Closest to Selected Campus) */}
            <div className="lg:col-span-4 sm:border-e border-[#DFE5DA]/80">
              <CustomSelect
                label={
                  currentCampus === "old"
                    ? isAr
                      ? "المنطقة (الأقرب للجامعة القديمة)"
                      : "Area (Closest to Old Campus)"
                    : currentCampus === "ahlia"
                    ? isAr
                      ? "المنطقة (الأقرب للجامعة الأهلية)"
                      : "Area (Closest to National Univ.)"
                    : isAr
                    ? "المنطقة (الأقرب للجامعة الجديدة)"
                    : "Area (Closest to New Campus)"
                }
                icon={MapPin}
                value={filters.area || "all"}
                onChange={(val) => updateFilter("area", val)}
                options={sortedAreas.map((a) => ({
                  value: a.value,
                  label: isAr ? a.labelAr : a.labelEn,
                  sublabel:
                    currentCampus === "old"
                      ? isAr
                        ? a.distanceOldAr
                        : a.distanceOldEn
                      : currentCampus === "ahlia"
                      ? isAr
                        ? a.distanceAhliaAr
                        : a.distanceAhliaEn
                      : isAr
                      ? a.distanceNewAr
                      : a.distanceNewEn,
                }))}
              />
            </div>

            {/* Budget (Per Person) */}
            <div className="lg:col-span-2 lg:border-e border-[#DFE5DA]/80">
              <CustomSelect
                label={isAr ? "الميزانية (للفرد)" : "Budget / Person"}
                icon={Wallet}
                value={filters.budget}
                onChange={(val) => updateFilter("budget", val)}
                options={budgetOptions.map((b) => ({
                  value: b.value,
                  label: isAr ? b.labelAr : b.labelEn,
                }))}
              />
            </div>

            {/* Room Type */}
            <div className="lg:col-span-2 sm:border-e border-[#DFE5DA]/80">
              <CustomSelect
                label={isAr ? "نوع الغرفة" : "Room Type"}
                icon={BedDouble}
                value={filters.roomType}
                onChange={(val) => updateFilter("roomType", val)}
                options={[
                  { value: "any", label: isAr ? "أي غرفة" : "Any room" },
                  { value: "shared", label: isAr ? "غرفة مشتركة" : "Shared room" },
                  { value: "private", label: isAr ? "غرفة خاصة" : "Private room" },
                  { value: "studio", label: isAr ? "ستوديو كامل" : "Full studio" },
                ]}
              />
            </div>

            {/* Gender Filter */}
            <div className="lg:col-span-2">
              <CustomSelect
                label={isAr ? "السكن مخصص لـ" : "Housing For"}
                icon={Users}
                value={filters.gender}
                onChange={(val) => updateFilter("gender", val)}
                options={[
                  { value: "all", label: isAr ? "كل الطلاب" : "All students" },
                  { value: "boys", label: isAr ? "شباب فقط" : "Boys only" },
                  { value: "girls", label: isAr ? "بنات فقط" : "Girls only" },
                ]}
              />
            </div>

            {/* CTA Button */}
            <div className="lg:col-span-2 p-1">
              <motion.a
                href="#listings"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-1.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white font-medium text-sm py-3.5 px-4 transition-colors shadow-md whitespace-nowrap"
              >
                <span>{isAr ? "ابحث عن سكن" : "Find home"}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Trust Line */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-5 text-xs font-medium text-[#68766F]"
        >
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#214F40]" />
            {isAr ? "ملاك موثقون" : "Verified homeowners"}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#214F40]" />
            {isAr ? "عقود مناسبة للطلاب" : "Student-friendly leases"}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#214F40]" />
            {isAr ? "بدون أي مفاجآت خفية" : "No hidden surprises"}
          </span>
        </motion.div>
      </motion.div>

      {/* Interactive Stylized Map Preview (z-10 so it stays below search dropdowns) */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="relative z-10 max-w-7xl mx-auto mt-10 px-4 sm:px-6"
      >
        <div className="relative h-[430px] sm:h-[480px] rounded-[28px] bg-[#EEF2E6] border border-[#DFE5DA] overflow-hidden shadow-[0_10px_24px_rgba(25,61,52,0.06)]">
          {/* Stylized City Grid & Canal SVG Background */}
          <svg
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
              isDark ? "opacity-90" : "opacity-70"
            }`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="cityGrid"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
              >
                <rect
                  x="10"
                  y="10"
                  width="60"
                  height="60"
                  rx="10"
                  fill={isDark ? "#13261F" : "#E4EBD9"}
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cityGrid)" />

            {/* Stylized Suez Canal Waterway */}
            <path
              d="M 880 -20 Q 780 220 710 500"
              stroke={isDark ? "#0D2B2E" : "#CBE0DE"}
              strokeWidth="75"
              fill="none"
            />

            {/* Main Roads */}
            <path
              d="M -20 260 Q 320 150 640 230 T 1300 180"
              stroke={isDark ? "#1E3A30" : "#FFFFFF"}
              strokeWidth="14"
              fill="none"
            />
            <path
              d="M 420 -10 L 540 500"
              stroke={isDark ? "#1E3A30" : "#FFFFFF"}
              strokeWidth="10"
              fill="none"
            />
          </svg>

          {/* Campus Label with Radar Pulse */}
          <div className="absolute top-[52%] left-[38%] -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none flex items-center justify-center">
            <span className="absolute w-28 h-28 rounded-full bg-[#D9EDAB]/15 animate-ping" />
            <span
              style={{ color: "#0B1612" }}
              className="relative px-3.5 py-1.5 rounded-full bg-[#D9EDAB] text-[#0B1612] text-[10px] font-bold tracking-widest uppercase border border-[#214F40]/20 shadow-md"
            >
              {currentCampus === "old"
                ? isAr
                  ? "الجامعة القديمة"
                  : "SCU Old Campus"
                : currentCampus === "ahlia"
                ? isAr
                  ? "جامعة الإسماعيلية الأهلية"
                  : "New Ismailia National Univ."
                : isAr
                ? "جامعة قناة السويس"
                : "Suez Canal University"}
            </span>
          </div>

          {/* Clickable Price Pins */}
          {mapProperties.map((prop) => {
            const isActive = selectedPin.id === prop.id;
            return (
              <motion.button
                key={prop.id}
                onClick={() => setSelectedPin(prop)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{ top: prop.pos.top, left: prop.pos.left }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-md ${
                  isActive
                    ? "bg-[#214F40] text-white ring-4 ring-[#D9EDAB] scale-110 z-20"
                    : "bg-white text-[#193D34] hover:bg-[#EAF0DF] border border-[#DFE5DA]"
                }`}
              >
                {isAr ? prop.priceAr : prop.price}
              </motion.button>
            );
          })}

          {/* Floating Active Property Card */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPin.id}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-[#DFE5DA] shadow-[0_12px_40px_rgba(25,61,52,0.14)]"
              >
                <img
                  src={selectedPin.image}
                  alt={isAr ? selectedPin.titleAr : selectedPin.title}
                  className="w-24 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="text-start min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#214F40] bg-[#EAF0DF] px-2 py-0.5 rounded-full mb-1">
                    {isAr ? "سكن موثق" : "Verified Home"}
                  </span>
                  <h3 className="text-sm font-semibold text-[#193D34] truncate">
                    {isAr ? selectedPin.titleAr : selectedPin.title}
                  </h3>
                  <p className="text-xs text-[#68766F] truncate mt-0.5">
                    {isAr ? selectedPin.distanceAr : selectedPin.distance}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-[#193D34]">
                      {isAr ? selectedPin.priceAr : selectedPin.price}
                      <span className="text-[11px] font-normal text-[#68766F]">
                        {isAr ? " /للفرد" : " /person"}
                      </span>
                    </span>
                    <a
                      href="#listings"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#214F40] hover:underline"
                    >
                      {isAr ? "عرض" : "View"}{" "}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Center Explore Map Button */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-full bg-white text-[#193D34] border border-[#DFE5DA] px-5 py-2.5 text-sm font-semibold shadow-lg hover:bg-[#FAFAF5] cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#214F40]" />
              <span>
                {isAr ? "استكشف الخريطة التفاعلية" : "Explore interactive map"}
              </span>
            </motion.button>
          </div>

          {/* Bottom-Start Live Activity Pill */}
          <div className="hidden md:block absolute bottom-5 start-5 z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activityIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#DFE5DA] px-4 py-2 shadow-md"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-medium text-[#193D34]">
                  {isAr
                    ? liveActivities[activityIndex].ar
                    : liveActivities[activityIndex].en}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom-End Map Tag */}
          <span className="hidden sm:block absolute bottom-6 end-6 text-xs font-medium text-[#68766F]">
            {isAr
              ? "معاينة الخريطة • الإسماعيلية، مصر"
              : "Map preview • Ismailia, Egypt"}
          </span>
        </div>
      </motion.div>
    </section>
  );
}