import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const rowOne = [
  {
    name: "Youssef M.",
    nameAr: "يوسف م.",
    faculty: "Engineering, Suez Canal Univ.",
    facultyAr: "كلية الهندسة، جامعة قناة السويس",
    text: "Found a quiet room 6 minutes from the Engineering gate without paying a single pound to brokers. The 360° tour matched reality 100%.",
    textAr:
      "لقيت غرفة هادئة على بُعد 6 دقائق من بوابة الهندسة من غير ما أدفع ولا جنيه لسماسرة. الجولة الافتراضية 360° كانت مطابقة للواقع 100%.",
    rating: 5,
  },
  {
    name: "Salma A.",
    nameAr: "سلمى أ.",
    faculty: "Medicine, Suez Canal Univ.",
    facultyAr: "كلية الطب، جامعة قناة السويس",
    text: "As a girl moving to Ismailia for the first time, the verified girls-only filter and direct owner chat gave my family total peace of mind.",
    textAr:
      "كبنت بتنتقل للإسماعيلية لأول مرة، فلتر سكن البنات الموثق والتواصل المباشر مع المالك إدّى لأهلي راحة بال كاملة.",
    rating: 5,
  },
  {
    name: "Omar K.",
    nameAr: "عمر ك.",
    faculty: "Computer Science, Cairo Univ.",
    facultyAr: "حاسبات ومعلومات، جامعة القاهرة",
    text: "The AI roommate matcher paired me with two quiet senior students. Best semester I've had so far!",
    textAr:
      "نظام المطابقة بالذكاء الاصطناعي رشّحلي اتنين من طلاب الفرق النهائية الهادئين. أفضل ترم دراسي قضيته لحد دلوقتي!",
    rating: 5,
  },
  {
    name: "Nada H.",
    nameAr: "ندى ح.",
    faculty: "Pharmacy, Suez Canal Univ.",
    facultyAr: "كلية الصيدلة، جامعة قناة السويس",
    text: "Saved EGP 1,400 in broker fees on day one. Everything from the map to the contract was super clear.",
    textAr:
      "وفّرت 1,400 ج.م عمولة سماسرة من أول يوم. كل حاجة بدايةً من الخريطة لحد العقد كانت واضحة جداً.",
    rating: 5,
  },
];

const rowTwo = [
  {
    name: "Mahmoud R.",
    nameAr: "محمود ر.",
    faculty: "Dentistry, Suez Canal Univ.",
    facultyAr: "كلية طب الأسنان، جامعة قناة السويس",
    text: "Comparing three apartments side-by-side made choosing so fast. Moved in within 48 hours of booking.",
    textAr:
      "مقارنة 3 شقق جنب بعض خلّت الاختيار سريع جداً. نقلت وسكنت خلال 48 ساعة بس من الحجز.",
    rating: 5,
  },
  {
    name: "Eng. Tarek S.",
    nameAr: "م. طارق س.",
    faculty: "Verified Homeowner, Ismailia",
    facultyAr: "مالك موثق، الإسماعيلية",
    text: "Listed my 4-room apartment and got respectful, verified university students in less than a week with zero hassle.",
    textAr:
      "عرضت شقتي (4 غرف) وسكّنها طلاب جامعيون محترمون وموثقون في أقل من أسبوع بدون أي تعب.",
    rating: 5,
  },
  {
    name: "Hager E.",
    nameAr: "هاجر ع.",
    faculty: "Commerce, Mansoura Univ.",
    facultyAr: "كلية التجارة، جامعة المنصورة",
    text: "Finally a platform made specifically for Egyptian students. No fake Facebook posts or wasted trips.",
    textAr:
      "أخيراً منصة معمولة مخصوص للطلاب في مصر. مفيش بوستات فيسبوك وهمية ولا مشاوير على الفاضي.",
    rating: 5,
  },
  {
    name: "Karim N.",
    nameAr: "كريم ن.",
    faculty: "Engineering, New Ismailia Univ.",
    facultyAr: "كلية الهندسة، جامعة الإسماعيلية الأهلية",
    text: "The live budget simulator helped me plan my whole semester rent before even arriving in the city.",
    textAr:
      "محاكي الميزانية ساعدني أخطط لمصاريف السكن للترم كله قبل حتى ما أوصل المدينة.",
    rating: 5,
  },
];

function ReviewCard({ item, isAr }) {
  const displayName = isAr ? item.nameAr : item.name;
  const displayFaculty = isAr ? item.facultyAr : item.faculty;
  const displayText = isAr ? item.textAr : item.text;

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="w-[320px] sm:w-[360px] shrink-0 rounded-2xl bg-white border border-[#DFE5DA] p-5 shadow-xs"
    >
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-3.5 h-3.5 fill-[#214F40] text-[#214F40]"
          />
        ))}
      </div>
      <p className="text-sm text-[#193D34] leading-relaxed mb-4">
        &ldquo;{displayText}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-3 border-t border-[#DFE5DA]/70">
        <div className="w-9 h-9 rounded-full bg-[#EAF0DF] text-[#214F40] font-bold text-xs flex items-center justify-center shrink-0">
          {displayName.charAt(0)}
        </div>
        <div>
          <p className="text-xs font-bold text-[#193D34]">{displayName}</p>
          <p className="text-[11px] text-[#68766F]">{displayFaculty}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsMarquee() {
  const { isAr } = useLanguage();

  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
          {isAr ? "آراء الطلاب والملاك" : "Student Voices"}
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] mt-2">
          {isAr
            ? "محبوب من الطلاب والمُلاك على حدٍ سواء."
            : "Loved by students & homeowners alike."}
        </h2>
      </div>

      <div className="relative space-y-5">
        {/* Fade Edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-[#FAFAF5] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-[#FAFAF5] to-transparent z-10" />

        {/* Row 1: Moves Left */}
        <div dir="ltr" className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
            className="flex gap-5 pr-5"
          >
            {[...rowOne, ...rowOne].map((item, i) => (
              <ReviewCard key={`r1-${i}`} item={item} isAr={isAr} />
            ))}
          </motion.div>
        </div>

        {/* Row 2: Moves Right */}
        <div dir="ltr" className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
            className="flex gap-5 pr-5"
          >
            {[...rowTwo, ...rowTwo].map((item, i) => (
              <ReviewCard key={`r2-${i}`} item={item} isAr={isAr} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}