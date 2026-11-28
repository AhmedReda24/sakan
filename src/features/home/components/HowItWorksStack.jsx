import { motion } from "framer-motion";
import { Map, Eye, MessageCircle, KeyRound } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const steps = [
  {
    number: "01",
    title: "Explore on the Live Campus Map",
    titleAr: "استكشف على خريطة الجامعة المباشرة",
    desc: "Filter verified rooms by exact walking distance to your faculty gate, monthly budget, and boys/girls housing preference.",
    descAr:
      "فلتر الغرف الموثقة حسب مسافة المشي الدقيقة لبوابة كليتك، والميزانية الشهرية، وتفضيل سكن الشباب أو البنات.",
    icon: Map,
    bg: "bg-white",
    text: "text-[#193D34]",
    muted: "text-[#68766F]",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "02",
    title: "Take a 360° Virtual Tour",
    titleAr: "خُذ جولة افتراضية 360°",
    desc: "Inspect every corner, study desk, and balcony from your phone before traveling to a new city—what you see is what you get.",
    descAr:
      "افحص كل ركن ومكتب مذاكرة وبلكونة من هاتفك قبل السفر لمدينة جديدة — ما تراه هو ما ستحصل عليه.",
    icon: Eye,
    bg: "bg-[#EAF0DF]",
    text: "text-[#193D34]",
    muted: "text-[#214F40]/80",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "03",
    title: "Chat Directly with Verified Owners",
    titleAr: "تواصل مباشرةً مع ملاك موثقين",
    desc: "Ask questions, agree on move-in dates, and check roommate compatibility directly—with zero middlemen or broker fees.",
    descAr:
      "اسأل عن التفاصيل، واتفق على موعد الانتقال، وتأكد من توافق زملاء السكن مباشرةً — بدون وسطاء أو عمولة سماسرة.",
    icon: MessageCircle,
    bg: "bg-[#D9EDAB]",
    text: "text-[#193D34]",
    muted: "text-[#193D34]/80",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "04",
    title: "Book Securely & Pick Up Your Keys",
    titleAr: "احجز بأمان واستلم مفاتيحك",
    desc: "Confirm your reservation online with a clear student-friendly lease and step into your new home with confidence.",
    descAr:
      "أكّد حجزك أونلاين بعقد واضح ومناسب للطلاب، وابدأ حياتك في سكنك الجديد بكل ثقة.",
    icon: KeyRound,
    bg: "bg-[#193D34]",
    text: "text-white",
    muted: "text-white/75",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  },
];

export default function HowItWorksStack() {
  const { isAr } = useLanguage();

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
            {isAr ? "كيف يعمل سَكَن" : "How Sakan Works"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#193D34] tracking-tight mt-2">
            {isAr
              ? "من البحث حتى استلام المفاتيح في 4 خطوات بسيطة."
              : "From search to keys in 4 simple steps."}
          </h2>
        </div>

        {/* Sticky Stacking Cards */}
        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const displayTitle = isAr ? step.titleAr : step.title;
            const displayDesc = isAr ? step.descAr : step.desc;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                style={{ top: `${96 + index * 24}px` }}
                className={`sticky rounded-[32px] border border-[#DFE5DA] p-6 sm:p-10 shadow-[0_14px_40px_rgba(25,61,52,0.10)] ${step.bg} ${step.text}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-7">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-black/10">
                        {isAr
                          ? `الخطوة ${step.number}`
                          : `Step ${step.number}`}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-black/10 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold mb-3">
                      {displayTitle}
                    </h3>
                    <p
                      className={`text-sm sm:text-base leading-relaxed ${step.muted}`}
                    >
                      {displayDesc}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <img
                      src={step.image}
                      alt={displayTitle}
                      className="w-full h-52 sm:h-60 object-cover rounded-2xl shadow-md"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}