import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Users,
  FileCheck2,
  Headphones,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeownersHero3D() {
  const { isAr } = useLanguage();

  const benefits = isAr
    ? [
        {
          num: "01",
          icon: Users,
          title: "اوصل للطلاب المناسبين",
          desc: "اعرض شقتك لطلاب جامعة قناة السويس الموثقين اللي بيدوروا فعلاً على سكن هادي ومحترم، مش مجرد زوار عشوائيين.",
        },
        {
          num: "02",
          icon: FileCheck2,
          title: "ابدأ بوضوح تام",
          desc: "وضّح الإيجار وتفاصيل الغرف وقواعد السكن من الأول عشان كل طرف يبقى عارف التزاماته بوضوح.",
        },
        {
          num: "03",
          icon: Headphones,
          title: "مش هتعمل ده لوحدك",
          desc: "من أول التصوير الـ 360° المجاني لحد الرد على استفسارات الطلاب، فريقنا في الإسماعيلية معاك في كل خطوة.",
        },
      ]
    : [
        {
          num: "01",
          icon: Users,
          title: "Be found by the right people",
          desc: "Reach verified university students looking for a home near Suez Canal University, not just random traffic.",
        },
        {
          num: "02",
          icon: FileCheck2,
          title: "Start with clarity",
          desc: "Share your rent, room details, and house rules upfront so everyone knows exactly what to expect.",
        },
        {
          num: "03",
          icon: Headphones,
          title: "You don't have to do it alone",
          desc: "From 360° photography to answering student questions, our Ismailia team guides you at every step.",
        },
      ];

  // Smooth 3D Tilt for Hero Image Card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Start Copy */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EAF0DF] border border-[#DFE5DA] text-[11px] font-bold uppercase tracking-[0.15em] text-[#214F40] mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isAr ? "بيت لبداية فصله الجديد" : "A home for their next chapter"}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#193D34] leading-[1.15] tracking-tight mb-5"
            >
              {isAr ? (
                <>
                  افتح بابك.
                  <br />
                  واصنع مساحة
                  <br />
                  <span className="text-[#214F40]">لبداية جديدة.</span>
                </>
              ) : (
                <>
                  Open your door.
                  <br />
                  Make room for a
                  <br />
                  <span className="text-[#214F40]">new chapter.</span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-sm sm:text-base text-[#68766F] leading-relaxed max-w-lg mb-8"
            >
              {isAr
                ? "شقتك ممكن تكون أول بيت آمن لطالب مغترب. تواصل مباشرة مع طلاب موثقين في الإسماعيلية، بدون عمولة سماسرة وبدعم كامل من فريق سَكَن."
                : "Your space could be someone's first home away from home. Connect directly with verified students in Ismailia, with zero broker hassle and full support from Sakan."}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 mb-7"
            >
              <a
                href="#owner-enquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-md transition"
              >
                <span>{isAr ? "اعرض شقتك الآن" : "List your home"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#student-ready"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-white border border-[#DFE5DA] hover:bg-[#EAF0DF] text-[#193D34] text-sm font-semibold transition"
              >
                <span>{isAr ? "اختبر جاهزية شقتك" : "Check readiness"}</span>
                <ArrowUpRight className="w-4 h-4 text-[#214F40]" />
              </a>
            </motion.div>

            {/* Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#68766F]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#214F40]" />
                {isAr ? "شقق موثقة" : "Verified homes"}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#214F40]" />
                {isAr ? "تفاصيل واضحة" : "Clear information"}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#214F40]" />
                {isAr ? "تعامل إنساني راقي" : "A human touch"}
              </span>
            </div>
          </div>

          {/* End 3D Interactive Tilt Card */}
          <div className="lg:col-span-6" style={{ perspective: 1200 }}>
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-[32px] overflow-hidden border-2 border-[#DFE5DA] shadow-[0_24px_60px_rgba(25,61,52,0.16)] group transform-gpu"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80&fm=webp"
                alt={isAr ? "شقة طلابية مريحة" : "Welcoming student apartment"}
                className="w-full h-[420px] sm:h-[490px] object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Top Floating Badge */}
              <div className="absolute top-5 start-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#193D34]/90 backdrop-blur-md text-white text-xs font-bold border border-white/15 shadow-lg">
                <ShieldCheck className="w-4 h-4 text-[#D9EDAB]" />
                {isAr
                  ? "0% رسوم إدراج • طلاب موثقون فقط"
                  : "0% Listing Fee • Verified Students Only"}
              </div>

              {/* Bottom Glass Card */}
              <div className="absolute bottom-5 left-5 right-5 rounded-[22px] bg-white/95 backdrop-blur-md border border-[#DFE5DA] p-5 shadow-xl">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#214F40]">
                  {isAr ? "أكثر من مجرد غرفة فارغة" : "More than an empty room"}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-[#193D34] mt-1">
                  {isAr
                    ? "مكان آمن يستقر فيه الطالب."
                    : "A place for someone to settle in."}
                </h3>
                <p className="text-xs text-[#68766F] mt-1">
                  {isAr
                    ? "اجعل بيتك جزءاً من رحلتهم الدراسية في الإسماعيلية."
                    : "Make your home part of their next chapter in Ismailia."}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: A better way to welcome students */}
      <section className="py-20 px-4 sm:px-6 bg-[#EAF0DF]/65 border-y border-[#DFE5DA]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#214F40]">
              {isAr ? "سكن محترم. تواصل آمن." : "Good homes. Good connections."}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-2">
              {isAr
                ? "طريقة أذكى لاستقبال الطلاب."
                : "A better way to welcome students."}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="rounded-[26px] bg-white border border-[#DFE5DA] p-7 shadow-[0_10px_28px_rgba(25,61,52,0.05)] hover:shadow-[0_20px_45px_rgba(25,61,52,0.12)] hover:border-[#214F40]/40 transition-all group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold text-[#214F40] bg-[#EAF0DF] px-3 py-1 rounded-full">
                      {item.num}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA] text-[#214F40] group-hover:bg-[#214F40] group-hover:text-[#D9EDAB] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-[#193D34] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#68766F] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}