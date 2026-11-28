import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  Heart,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ProfileMainContent({ savedHomes, onRemoveSaved }) {
  const { isAr } = useLanguage();
  const [showTracker, setShowTracker] = useState(false);

  const trackingSteps = isAr
    ? [
        { label: "تم إرسال الطلب", done: true },
        { label: "توثيق الكارنيه", done: true },
        { label: "مراجعة المالك", active: true },
        { label: "العقد جاهز", done: false },
      ]
    : [
        { label: "Application Sent", done: true },
        { label: "Student ID Verified", done: true },
        { label: "Owner Reviewing", active: true },
        { label: "Lease Ready", done: false },
      ];

  const activities = isAr
    ? [
        {
          date: "أمس",
          text: "قدمت طلب حجز لشقة",
          highlight: "ستوديو عصري بحمام خاص.",
          active: true,
        },
        {
          date: "3 سبتمبر 2026",
          text: "تم تأكيد موعد معاينة",
          highlight: "غرفة خاصة مضيئة قرب الجامعة",
          suffix: "من قِبل المالك.",
          active: false,
        },
        {
          date: "31 أغسطس 2026",
          text: "قمت بحفظ",
          highlight: "ستوديو ببلكونة",
          suffix: "في قائمة المفضلة.",
          active: false,
        },
      ]
    : [
        {
          date: "YESTERDAY",
          text: "You submitted an application for",
          highlight: "Modern En-suite Studio.",
          active: true,
        },
        {
          date: "3 SEPT 2026",
          text: "Viewing scheduled for",
          highlight: "Bright private room near campus",
          suffix: "was confirmed by the host.",
          active: false,
        },
        {
          date: "31 AUG 2026",
          text: "You saved",
          highlight: "Studio with Balcony",
          suffix: "to your wishlist.",
          active: false,
        },
      ];

  return (
    <div className="space-y-10">
      {/* 1. Upcoming Bookings & Applications */}
      <section>
        <h2 className="text-xl font-semibold text-[#193D34] mb-4">
          {isAr ? "الحجوزات والطلبات القادمة" : "Upcoming"}
        </h2>
        <div className="space-y-4">
          {/* Card 1: Confirmed Viewing */}
          <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <img
              src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=400&q=80&fm=webp"
              alt={isAr ? "غرفة خاصة مضيئة" : "Bright private room"}
              className="w-full sm:w-36 h-28 rounded-2xl object-cover shrink-0"
            />
            <div className="flex-1 w-full">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Link
                    to="/property/prop-1"
                    className="text-base font-bold text-[#193D34] hover:text-[#214F40]"
                  >
                    {isAr
                      ? "غرفة خاصة مضيئة قرب الجامعة"
                      : "Bright private room near campus"}
                  </Link>
                  <p className="text-xs text-[#68766F] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#214F40]" />
                    {isAr ? "شارع شبين، الإسماعيلية" : "Shebeen Street, Ismailia"}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#EAF0DF] text-[#214F40] text-[11px] font-bold">
                  {isAr ? "تم تأكيد المعاينة" : "Viewing confirmed"}
                </span>
              </div>

              <p className="text-xs font-semibold text-[#193D34] flex items-center gap-1.5 mt-3">
                <Calendar className="w-3.5 h-3.5 text-[#214F40]" />
                {isAr ? "الخميس 12 سبتمبر • 4:00 عصراً" : "Thu 12 Sept • 4:00 PM"}
              </p>

              <div className="flex items-center gap-3 mt-3.5">
                <Link
                  to="/contact"
                  className="text-xs font-bold text-[#193D34] hover:text-[#214F40] underline underline-offset-4"
                >
                  {isAr ? "مراسلة المالك" : "Message host"}
                </Link>
                <Link
                  to="/property/prop-1"
                  className="px-3.5 py-1.5 rounded-full bg-[#FAFAF5] border border-[#DFE5DA] hover:bg-[#EAF0DF] text-xs font-semibold text-[#193D34] transition"
                >
                  {isAr ? "تغيير الموعد" : "Reschedule"}
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Application Under Review with Live Tracker */}
          <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-4 sm:p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <img
                src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80&fm=webp"
                alt={isAr ? "ستوديو عصري" : "Modern En-suite Studio"}
                className="w-full sm:w-36 h-28 rounded-2xl object-cover shrink-0"
              />
              <div className="flex-1 w-full">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link
                      to="/property/prop-2"
                      className="text-base font-bold text-[#193D34] hover:text-[#214F40]"
                    >
                      {isAr ? "ستوديو عصري بحمام خاص" : "Modern En-suite Studio"}
                    </Link>
                    <p className="text-xs text-[#68766F] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#214F40]" />
                      {isAr ? "الشيخ زايد، الإسماعيلية" : "El-Sheikh Zayed, Ismailia"}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold">
                    {isAr ? "الطلب قيد المراجعة" : "Application under review"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTracker(!showTracker)}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAFAF5] border border-[#DFE5DA] hover:bg-[#EAF0DF] text-xs font-semibold text-[#193D34] transition cursor-pointer"
                >
                  <span>{isAr ? "تتبع حالة الطلب" : "Track application"}</span>
                  {showTracker ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showTracker && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 mt-5 border-t border-[#DFE5DA]">
                    {trackingSteps.map((step) => (
                      <div
                        key={step.label}
                        className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                          step.done
                            ? "bg-[#EAF0DF] border-[#214F40]/30 text-[#193D34]"
                            : step.active
                            ? "bg-amber-50 border-amber-300 text-amber-800"
                            : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F]"
                        }`}
                      >
                        {step.done ? (
                          <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 shrink-0" />
                        )}
                        <span>{step.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 2. Saved Homes */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-[#193D34]">
            {isAr ? "الشقق المحفوظة" : "Saved homes"}
          </h2>
          <Link
            to="/"
            className="text-xs font-bold text-[#214F40] hover:underline"
          >
            {isAr ? `عرض الكل (${savedHomes.length})` : `View all (${savedHomes.length})`}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AnimatePresence>
            {savedHomes.map((home) => (
              <motion.div
                key={home.id}
                layout
                exit={{ opacity: 0, scale: 0.9 }}
                className="group rounded-[22px] bg-white border border-[#DFE5DA] overflow-hidden shadow-xs hover:shadow-md transition"
              >
                <div className="relative h-40 overflow-hidden">
                  <Link to={`/property/${home.id}`}>
                    <img
                      src={home.image}
                      alt={isAr ? home.titleAr : home.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <span className="absolute top-3 start-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#214F40] text-[10px] font-bold">
                    {isAr ? "موثق" : "VERIFIED"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveSaved(home.id)}
                    title={isAr ? "إزالة من المفضلة" : "Remove from saved"}
                    className="absolute top-3 end-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-[#B42318] text-[#B42318]" />
                  </button>
                </div>

                <Link to={`/property/${home.id}`} className="block p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-[#193D34] truncate">
                      {isAr ? home.titleAr : home.title}
                    </h3>
                    <span className="text-xs font-extrabold text-[#214F40] shrink-0">
                      {isAr
                        ? `${home.price.toLocaleString()} ج.م`
                        : `EGP ${home.price.toLocaleString()}`}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#68766F] mt-1">
                    {isAr ? home.locationAr : home.location}
                  </p>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Recent Activity Timeline */}
      <section>
        <h2 className="text-xl font-semibold text-[#193D34] mb-5">
          {isAr ? "النشاط الأخير" : "Recent activity"}
        </h2>
        <div className="relative ps-6 space-y-6 before:absolute before:start-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#DFE5DA]">
          {activities.map((act) => (
            <div key={act.date} className="relative">
              <span
                className={`absolute -start-6 top-1 w-4 h-4 rounded-full border-4 ${
                  act.active
                    ? "bg-white border-[#214F40]"
                    : "bg-[#DFE5DA] border-[#FAFAF5]"
                }`}
              />
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
                {act.date}
              </p>
              <p className="text-sm text-[#68766F] mt-0.5">
                {act.text}{" "}
                <strong className="text-[#193D34]">{act.highlight}</strong>{" "}
                {act.suffix || ""}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}