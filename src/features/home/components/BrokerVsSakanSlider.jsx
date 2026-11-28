import { useState } from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, MoveHorizontal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const oldWayPoints = [
  {
    en: "50%–100% hidden broker commission upfront",
    ar: "عمولة سمسار خفية من 50% إلى 100% مقدمًا",
  },
  {
    en: "Outdated or fake photos on random social groups",
    ar: "صور قديمة أو وهمية على جروبات عشوائية",
  },
  {
    en: "Hours wasted commuting to inspect wrong apartments",
    ar: "ساعات ضائعة في المواصلات لمعاينة شقق غير مناسبة",
  },
  {
    en: "Unclear verbal agreements & sudden rent hikes",
    ar: "اتفاقات شفهية غير واضحة وزيادات مفاجئة في الإيجار",
  },
];

const sakanWayPoints = [
  {
    en: "0% broker commission — deal directly with owners",
    ar: "0% عمولة سمسار — تعامل مباشر مع المالك",
  },
  {
    en: "Verified photos + interactive 360° virtual tours",
    ar: "صور موثقة + جولات افتراضية تفاعلية 360°",
  },
  {
    en: "Exact walking time to your faculty gate on the map",
    ar: "وقت المشي الدقيق لبوابة كليتك على الخريطة",
  },
  {
    en: "Transparent student-friendly digital contracts",
    ar: "عقود رقمية شفافة ومناسبة للطلاب",
  },
];

export default function BrokerVsSakanSlider() {
  const { isAr } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="py-20 px-4 sm:px-6 bg-white/70 border-y border-[#DFE5DA]/70">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
            {isAr ? "الفرق الحقيقي" : "The Difference"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] mt-2">
            {isAr
              ? "اسحب للمقارنة بين الطريقة القديمة وسَكَن"
              : "Drag to compare the old way vs. Sakan"}
          </h2>
          <p className="text-sm text-[#68766F] mt-2">
            {isAr
              ? "حرّك المؤشر يمينًا أو يسارًا لتعرف لماذا يترك الطلاب السماسرة التقليديين."
              : "Slide left or right to see why students are leaving traditional brokers behind."}
          </p>
        </div>

        {/* Interactive Split Container */}
        <motion.div
          dir="ltr"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative h-[380px] sm:h-[340px] rounded-[28px] overflow-hidden border border-[#DFE5DA] shadow-[0_12px_40px_rgba(25,61,52,0.09)] select-none"
        >
          {/* Base Layer (Right Side): The Sakan Way */}
          <div className="absolute inset-0 bg-[#193D34] text-white p-6 sm:p-10 flex flex-col justify-center">
            <div
              dir={isAr ? "rtl" : "ltr"}
              className="max-w-md ml-auto text-start"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9EDAB] text-[#193D34] text-xs font-bold uppercase mb-4">
                {isAr ? "طريقة سَكَن" : "The Sakan Way"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                {isAr
                  ? "راحة بال من أول يوم."
                  : "Peace of mind from day one."}
              </h3>
              <ul className="space-y-3">
                {sakanWayPoints.map((point) => (
                  <li
                    key={point.en}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D9EDAB] shrink-0 mt-0.5" />
                    <span>{isAr ? point.ar : point.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clipped Layer (Left Side): The Old Way (Brokers) */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="absolute inset-0 bg-[#F3EFEA] text-[#193D34] p-6 sm:p-10 flex flex-col justify-center"
          >
            <div dir={isAr ? "rtl" : "ltr"} className="max-w-md text-start">
              <span className="inline-block px-3 py-1 rounded-full bg-[#B42318]/10 text-[#B42318] text-xs font-bold uppercase mb-4">
                {isAr ? "الطريقة القديمة (السماسرة)" : "The Old Way (Brokers)"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4 text-[#193D34]">
                {isAr
                  ? "تعب وعمولات ومفاجآت."
                  : "Stress, fees & surprises."}
              </h3>
              <ul className="space-y-3">
                {oldWayPoints.map((point) => (
                  <li
                    key={point.en}
                    className="flex items-start gap-2.5 text-sm text-[#68766F]"
                  >
                    <XCircle className="w-4 h-4 text-[#B42318] shrink-0 mt-0.5" />
                    <span>{isAr ? point.ar : point.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none z-20"
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#193D34] border-2 border-[#214F40] shadow-xl flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Invisible Range Input for Smooth Dragging */}
          <input
            type="range"
            min={10}
            max={90}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label={
              isAr
                ? "قارن بين السماسرة التقليديين وسَكَن"
                : "Compare traditional brokers with Sakan"
            }
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          />
        </motion.div>
      </div>
    </section>
  );
}