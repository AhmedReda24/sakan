import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Calendar,
  Video,
  MapPin,
  CheckCircle2,
  X,
  Sparkles,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const durations = [
  { id: "semester", label: "1 Semester (5 mos)", labelAr: "ترم دراسي (5 شهور)", months: 5 },
  { id: "academic", label: "Academic Year (10 mos)", labelAr: "عام دراسي (10 شهور)", months: 10 },
  { id: "full", label: "Full Year (12 mos)", labelAr: "سنة كاملة (12 شهراً)", months: 12 },
];

const timeSlots = [
  { en: "11:00 AM", ar: "11:00 ص" },
  { en: "2:00 PM", ar: "2:00 ظ" },
  { en: "4:30 PM", ar: "4:30 ع" },
  { en: "7:00 PM", ar: "7:00 م" },
];

export default function StickyBookingCard({ property }) {
  const { isAr } = useLanguage();
  const [duration, setDuration] = useState(durations[1]);
  const [moveInDate, setMoveInDate] = useState("2026-09-01");
  const [modalType, setModalType] = useState(null); // "viewing" | "apply" | null
  const [viewingMode, setViewingMode] = useState("in-person"); // "in-person" | "video"
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[1]);
  const [submitted, setSubmitted] = useState(false);

  const brokerSaved = Math.round(property.price * 0.5);

  const handleConfirm = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalType(null);
    }, 2600);
  };

  return (
    <>
      <div className="sticky top-28 rounded-[28px] bg-white border border-[#DFE5DA] p-6 sm:p-7 shadow-[0_14px_40px_rgba(25,61,52,0.09)]">
        {/* Price Header */}
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <div>
            <span className="text-3xl font-bold text-[#193D34]">
              {isAr
                ? `${property.price.toLocaleString()} ج.م`
                : `EGP ${property.price.toLocaleString()}`}
            </span>
            <span className="text-sm text-[#68766F]">
              {isAr ? " / شهرياً" : " / month"}
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#EAF0DF] text-[#214F40] text-[11px] font-bold">
            {isAr ? property.genderAr || property.gender : property.gender}
          </span>
        </div>

        <p className="text-xs text-[#68766F] mb-5">
          {isAr
            ? `التأمين ${property.deposit.toLocaleString()} ج.م • ${
                property.billsIncluded
                  ? "شامل الفواتير والإنترنت"
                  : "الفواتير منفصلة"
              }`
            : `Deposit EGP ${property.deposit.toLocaleString()} • ${
                property.billsIncluded
                  ? "Bills & Wi-Fi included"
                  : "Utilities separate"
              }`}
        </p>

        {/* Broker Savings Highlight */}
        <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#D9EDAB]/45 border border-[#214F40]/15 mb-5">
          <Sparkles className="w-4 h-4 text-[#193D34] shrink-0" />
          <p className="text-xs font-semibold text-[#193D34]">
            {isAr
              ? `وفّرت ${brokerSaved.toLocaleString()} ج.م عمولة سمسار (0% عمولة)`
              : `You save EGP ${brokerSaved.toLocaleString()} in broker fees (0% commission)`}
          </p>
        </div>

        {/* Move-In & Duration Controls */}
        <div className="space-y-3 mb-6">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#68766F] mb-1.5">
              {isAr ? "تاريخ الانتقال" : "Move-in Date"}
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#214F40] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
                className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] ps-10 pe-3 py-2.5 text-sm font-medium text-[#193D34] focus:outline-none focus:ring-2 focus:ring-[#214F40]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#68766F] mb-1.5">
              {isAr ? "مدة العقد" : "Lease Duration"}
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {durations.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDuration(d)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    duration.id === d.id
                      ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                      : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F] hover:text-[#193D34]"
                  }`}
                >
                  <span>{isAr ? d.labelAr : d.label}</span>
                  <span>
                    {isAr
                      ? `الإجمالي ${(property.price * d.months).toLocaleString()} ج.م`
                      : `EGP ${(property.price * d.months).toLocaleString()} total`}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <motion.button
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            type="button"
            onClick={() => setModalType("viewing")}
            className="w-full py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            {isAr ? "حجز معاينة" : "Book a viewing"}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            type="button"
            onClick={() => setModalType("apply")}
            className="w-full py-3.5 rounded-full bg-white hover:bg-[#EAF0DF] text-[#193D34] border-2 border-[#214F40] text-sm font-semibold transition-colors cursor-pointer"
          >
            {isAr ? "قدّم الآن" : "Apply now"}
          </motion.button>
        </div>

        <p className="text-center text-[11px] text-[#68766F] mt-3.5 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#214F40]" />
          {isAr
            ? "لن يتم خصم أي مبلغ حتى يوافق المالك"
            : "You won't be charged until the owner approves"}
        </p>
      </div>

      {/* Booking & Application Modal */}
      <AnimatePresence>
        {modalType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalType(null)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[28px] bg-white border border-[#DFE5DA] p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-[#193D34]">
                  {modalType === "viewing"
                    ? isAr
                      ? "تحديد موعد معاينة"
                      : "Schedule a Viewing"
                    : isAr
                    ? "التقديم على هذه الغرفة"
                    : "Apply for This Room"}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="p-2 rounded-full bg-[#FAFAF5] hover:bg-[#EAF0DF] text-[#193D34] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#D9EDAB] text-[#193D34] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-[#193D34]">
                    {isAr
                      ? `تم إرسال الطلب إلى ${property.owner.nameAr || property.owner.name}!`
                      : `Request Sent to ${property.owner.name}!`}
                  </h4>
                  <p className="text-xs text-[#68766F]">
                    {isAr
                      ? "ستصلك رسالة تأكيد خلال 15 دقيقة."
                      : "You'll receive a confirmation notification within 15 minutes."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleConfirm} className="space-y-4">
                  {modalType === "viewing" && (
                    <>
                      {/* In-Person vs Live Video Tour Toggle */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setViewingMode("in-person")}
                          className={`flex items-center justify-center gap-2 py-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                            viewingMode === "in-person"
                              ? "bg-[#214F40] text-white border-[#214F40]"
                              : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA]"
                          }`}
                        >
                          <MapPin className="w-4 h-4" />
                          {isAr ? "زيارة حضورية" : "In-Person Visit"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewingMode("video")}
                          className={`flex items-center justify-center gap-2 py-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                            viewingMode === "video"
                              ? "bg-[#214F40] text-white border-[#214F40]"
                              : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA]"
                          }`}
                        >
                          <Video className="w-4 h-4" />
                          {isAr ? "جولة فيديو لايف" : "Live Video Tour"}
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                          {isAr ? "الوقت المفضل" : "Preferred Time Slot"}
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot.en}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                                selectedSlot.en === slot.en
                                  ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                                  : "bg-white border-[#DFE5DA] text-[#68766F]"
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" />{" "}
                              {isAr ? slot.ar : slot.en}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                      {isAr ? "الاسم الكامل (الطالب)" : "Full Name (Student)"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder={isAr ? "مثال: أحمد رضا" : "e.g. Ahmed Reda"}
                      className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                      {isAr ? "الجامعة والكلية" : "University & Faculty"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder={
                        isAr
                          ? "مثال: كلية الهندسة، جامعة قناة السويس"
                          : "e.g. Faculty of Engineering, Suez Canal Univ."
                      }
                      className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                      {isAr
                        ? "رقم الهاتف / واتساب"
                        : "Phone / WhatsApp Number"}
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="01X XXXX XXXX"
                      className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-bold shadow-md transition cursor-pointer"
                  >
                    {modalType === "viewing"
                      ? isAr
                        ? `تأكيد ${
                            viewingMode === "video"
                              ? "جولة الفيديو"
                              : "الزيارة الحضورية"
                          }`
                        : `Confirm ${
                            viewingMode === "video" ? "Video Tour" : "Visit"
                          }`
                      : isAr
                      ? "إرسال طلب الطالب"
                      : "Submit Student Application"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}