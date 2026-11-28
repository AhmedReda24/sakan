import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const MONTHS_AR = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
];
const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS_AR = ["ح", "ن", "ث", "ر", "خ", "ج", "س"];
const DAYS_EN = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function CustomDatePicker({
  label,
  value,
  onChange,
  placeholderAr = "اختر التاريخ المناسب",
  placeholderEn = "Select a date",
}) {
  const { isAr } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewDate, setViewDate] = useState(() => {
    return value ? new Date(value) : new Date();
  });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const formatDateValue = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const formatDisplay = (val) => {
    if (!val) return null;
    const [y, m, d] = val.split("-").map(Number);
    const monthName = isAr ? MONTHS_AR[m - 1] : MONTHS_EN[m - 1];
    return isAr ? `${d} ${monthName} ${y}` : `${monthName} ${d}, ${y}`;
  };

  const handleSelectDay = (day) => {
    const chosen = new Date(year, month, day);
    if (chosen < today) return;
    onChange(formatDateValue(chosen));
    setOpen(false);
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div ref={containerRef} className="relative w-full">
      {label && (
        <label className="block text-xs font-semibold text-[#68766F] mb-1.5">
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] hover:border-[#214F40] text-sm text-start transition cursor-pointer focus:outline-none"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <CalendarIcon className="w-4 h-4 text-[#214F40] shrink-0" />
          <span
            className={`truncate ${
              value ? "text-[#193D34] font-medium" : "text-[#68766F]"
            }`}
          >
            {formatDisplay(value) || (isAr ? placeholderAr : placeholderEn)}
          </span>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full mt-2 start-0 z-[95] w-[290px] sm:w-[310px] rounded-2xl bg-white border border-[#DFE5DA] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          >
            {/* Header: Month & Year + Navigation */}
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={prevMonth}
                className="p-1.5 rounded-lg hover:bg-[#EAF0DF] text-[#193D34] transition cursor-pointer"
              >
                {isAr ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>

              <span className="text-sm font-bold text-[#193D34]">
                {isAr ? MONTHS_AR[month] : MONTHS_EN[month]} {year}
              </span>

              <button
                type="button"
                onClick={nextMonth}
                className="p-1.5 rounded-lg hover:bg-[#EAF0DF] text-[#193D34] transition cursor-pointer"
              >
                {isAr ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
              {(isAr ? DAYS_AR : DAYS_EN).map((d) => (
                <span
                  key={d}
                  className="text-[11px] font-semibold text-[#68766F] py-1"
                >
                  {d}
                </span>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {days.map((day, idx) => {
                if (!day) return <span key={`empty-${idx}`} />;
                const cellDate = new Date(year, month, day);
                const cellStr = formatDateValue(cellDate);
                const isPast = cellDate < today;
                const isSelected = value === cellStr;
                const isToday = formatDateValue(today) === cellStr;

                return (
                  <button
                    key={cellStr}
                    type="button"
                    disabled={isPast}
                    onClick={() => handleSelectDay(day)}
                    className={`h-8 w-8 mx-auto rounded-full text-xs font-semibold flex items-center justify-center transition ${
                      isPast
                        ? "text-[#68766F]/35 cursor-not-allowed"
                        : isSelected
                        ? "bg-[#214F40] text-white shadow-sm cursor-pointer"
                        : isToday
                        ? "border border-[#214F40] text-[#214F40] hover:bg-[#EAF0DF] cursor-pointer"
                        : "text-[#193D34] hover:bg-[#EAF0DF] cursor-pointer"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Footer: Quick Today Button */}
            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#DFE5DA]/70">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-xs font-medium text-[#68766F] hover:text-[#193D34] cursor-pointer"
              >
                {isAr ? "مسح" : "Clear"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange(formatDateValue(today));
                  setViewDate(today);
                  setOpen(false);
                }}
                className="px-3 py-1 rounded-full bg-[#EAF0DF] text-[#214F40] text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                {isAr ? "اليوم" : "Today"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}