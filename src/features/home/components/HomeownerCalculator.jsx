import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Building, CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const locationTiers = [
  {
    id: "walking",
    label: "Walking to Campus (5–10 min)",
    labelAr: "مشيًا للجامعة (5–10 دقائق)",
    ratePerRoom: 3100,
  },
  {
    id: "near",
    label: "Near Main Road (10–15 min)",
    labelAr: "قرب الطريق الرئيسي (10–15 دقيقة)",
    ratePerRoom: 2500,
  },
  {
    id: "new",
    label: "New Ismailia / Quiet District",
    labelAr: "الإسماعيلية الجديدة / حي هادئ",
    ratePerRoom: 2800,
  },
];

export default function HomeownerCalculator() {
  const { isAr } = useLanguage();
  const [rooms, setRooms] = useState(3);
  const [tier, setTier] = useState(locationTiers[0]);

  const monthlyIncome = rooms * tier.ratePerRoom;
  const yearlyIncome = monthlyIncome * 10; // Academic year (10 months)

  const formatRoomsAr = (count) => {
    if (count === 1) return "غرفة واحدة";
    if (count === 2) return "غرفتان";
    return `${count} غرف`;
  };

  return (
    <section id="homeowners" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="rounded-[32px] bg-[#EAF0DF] border border-[#DFE5DA] p-6 sm:p-10 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          {/* Left Pitch */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#214F40] text-xs font-bold uppercase tracking-wider mb-5">
              <Building className="w-3.5 h-3.5" />
              {isAr ? "للمُلاك" : "For Homeowners"}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#193D34] leading-tight tracking-tight mb-4">
              {isAr ? "تمتلك شقة بالقرب من الجامعة؟ " : "Own an apartment near campus? "}
              <span className="text-[#214F40]">
                {isAr ? "حقق دخلاً ثابتاً." : "Earn steady income."}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#68766F] leading-relaxed mb-6">
              {isAr
                ? "اعرض شقتك مباشرةً لآلاف طلاب الجامعات الموثقين. بدون سماسرة، بدون شهور فارغة، وتحكم كامل في اختيار من يسكن في شقتك."
                : "List your property directly to thousands of verified university students. No middlemen, no unpaid months, and full control over who stays in your home."}
            </p>

            <ul className="space-y-2.5 text-sm font-medium text-[#193D34] mb-8">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                {isAr
                  ? "التحقق من الكارنيه الجامعي للطالب قبل الحجز"
                  : "Verified student university IDs before booking"}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                {isAr
                  ? "تصوير مجاني بجولة 360° للشقق المؤهلة"
                  : "Free 360° photography for qualified listings"}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                {isAr
                  ? "متابعة مضمونة لدفع الإيجار الشهري في موعده"
                  : "Guaranteed on-time monthly rent tracking"}
              </li>
            </ul>
          </div>

          {/* Right Interactive Calculator Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-white border border-[#DFE5DA] p-6 sm:p-8 shadow-[0_12px_40px_rgba(25,61,52,0.08)]">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#68766F]">
                  {isAr ? "الدخل الشهري المتوقع" : "Estimated Monthly Income"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#214F40] bg-[#D9EDAB] px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  {isAr ? "0% رسوم نشر" : "0% Listing Fee"}
                </span>
              </div>

              <motion.div
                key={monthlyIncome}
                initial={{ scale: 0.96, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl sm:text-5xl font-bold text-[#193D34] tracking-tight mb-1"
              >
                {isAr
                  ? `${monthlyIncome.toLocaleString()} ج.م`
                  : `EGP ${monthlyIncome.toLocaleString()}`}
                <span className="text-base font-normal text-[#68766F]">
                  {isAr ? " / شهرياً" : " / month"}
                </span>
              </motion.div>
              <p className="text-xs text-[#68766F] mb-7">
                {isAr ? (
                  <>
                    حوالي{" "}
                    <strong className="text-[#214F40]">
                      {yearlyIncome.toLocaleString()} ج.م
                    </strong>{" "}
                    لكل عام دراسي (10 شهور)
                  </>
                ) : (
                  <>
                    Approx.{" "}
                    <strong className="text-[#214F40]">
                      EGP {yearlyIncome.toLocaleString()}
                    </strong>{" "}
                    per academic year (10 months)
                  </>
                )}
              </p>

              {/* Rooms Slider */}
              <div className="mb-6">
                <div className="flex justify-between text-sm font-semibold text-[#193D34] mb-2">
                  <span>
                    {isAr
                      ? "عدد الغرف / الأسرّة المتاحة للطلاب"
                      : "Available Student Rooms / Beds"}
                  </span>
                  <span className="text-[#214F40]">
                    {isAr ? formatRoomsAr(rooms) : `${rooms} rooms`}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#EAF0DF] rounded-lg appearance-none cursor-pointer accent-[#214F40]"
                />
                <div className="flex justify-between text-xs text-[#68766F] mt-1.5">
                  <span>{isAr ? "غرفة واحدة" : "1 room"}</span>
                  <span>{isAr ? "3 غرف" : "3 rooms"}</span>
                  <span>{isAr ? "6 غرف" : "6 rooms"}</span>
                </div>
              </div>

              {/* Location Tier Selector */}
              <div className="mb-7">
                <label className="block text-sm font-semibold text-[#193D34] mb-2.5">
                  {isAr ? "القرب من الجامعة" : "Location Proximity"}
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {locationTiers.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer ${
                        tier.id === item.id
                          ? "bg-[#214F40] text-white border-[#214F40]"
                          : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA] hover:bg-[#EAF0DF]"
                      }`}
                    >
                      <span>{isAr ? item.labelAr : item.label}</span>
                      <span className="font-bold">
                        {isAr
                          ? `~${item.ratePerRoom.toLocaleString()} ج.م/غرفة`
                          : `~${item.ratePerRoom.toLocaleString()} EGP/room`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white font-semibold text-sm py-3.5 transition-colors shadow-md"
              >
                <span>
                  {isAr ? "اعرض شقتك الآن" : "List Your Property Now"}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}