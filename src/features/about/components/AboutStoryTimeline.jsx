import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { Compass, HeartHandshake, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const storyChapters = [
  {
    tag: "How It Started",
    tagAr: "كيف بدأت القصة",
    title: "Started with one simple question.",
    titleAr: "بدأت بسؤال واحد بسيط.",
    desc: "Where do students actually want to live when they arrive in a new city? We spent months talking to students across Suez Canal University in Ismailia and surrounding neighborhoods. The answer was always the same: somewhere safe, friendly, and easy to call home.",
    descAr:
      "أين يريد الطلاب فعلًا أن يسكنوا عند وصولهم لمدينة جديدة؟ قضينا شهورًا نتحدث مع طلاب جامعة قناة السويس في الإسماعيلية والأحياء المحيطة. وكانت الإجابة دائمًا واحدة: مكان آمن، ودود، ويشعرهم بأنه بيتهم.",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    stat: "300+ Student Interviews",
    statAr: "+300 مقابلة مع الطلاب",
  },
  {
    tag: "Our Mission",
    tagAr: "رسالتنا",
    title: "A familiar feeling in every new city.",
    titleAr: "شعور مألوف في كل مدينة جديدة.",
    desc: "We want every student to feel settled from the first day. That means homes that are inspected before they are listed, housemates matched by lifestyle, and a direct line to verified owners without a single broker in between.",
    descAr:
      "نريد لكل طالب أن يشعر بالاستقرار منذ اليوم الأول. هذا يعني شققاً يتم فحصها قبل نشرها، وزملاء سكن متوافقين في أسلوب الحياة، وتواصلاً مباشراً مع ملاك موثقين بدون أي سمسار في المنتصف.",
    icon: HeartHandshake,
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
    stat: "0% Broker Commissions",
    statAr: "0% عمولة سماسرة",
  },
  {
    tag: "Our Community",
    tagAr: "مجتمعنا",
    title: "Students who look out for each other.",
    titleAr: "طلاب يساندون بعضهم البعض.",
    desc: "Sakan is more than a search tool. It is a community of students, homeowners, and alumni who share neighborhood tips, welcome newcomers, and make sure nobody navigates a new city alone.",
    descAr:
      "سَكَن أكثر من مجرد أداة بحث. إنه مجتمع من الطلاب والملاك والخريجين الذين يشاركون نصائح الأحياء، ويرحبون بالطلاب الجدد، ويحرصون على ألا يواجه أحد مدينة جديدة بمفرده.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    stat: "Verified Campus Network",
    statAr: "شبكة جامعية موثقة",
  },
];

function TiltImageCard({ src, alt, stat }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 180, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 18 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-[28px] overflow-hidden border border-[#DFE5DA] shadow-[0_18px_45px_rgba(25,61,52,0.12)] group cursor-pointer"
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-[320px] sm:h-[380px] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          style={{ transform: "translateZ(35px)" }}
          className="absolute bottom-4 start-4 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#DFE5DA] text-xs font-bold text-[#193D34] shadow-md"
        >
          {stat}
        </div>
      </motion.div>
    </div>
  );
}

export default function AboutStoryTimeline() {
  const { isAr } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.7"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section ref={containerRef} className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto relative">
        {/* Center Scroll-Drawn Line (Desktop) */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#DFE5DA] -translate-x-1/2">
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="w-full h-full bg-[#214F40]"
          />
        </div>

        <div className="space-y-20 lg:space-y-28">
          {storyChapters.map((chapter, idx) => {
            const Icon = chapter.icon;
            const isReversed = idx % 2 === 1;

            return (
              <motion.div
                key={chapter.tag}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65 }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                {/* Center Timeline Node (Desktop) */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-[#FAFAF5] border-2 border-[#214F40] items-center justify-center shadow-md">
                  <Icon className="w-5 h-5 text-[#214F40]" />
                </div>

                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2 lg:ps-8" : "lg:pe-8"
                  }`}
                >
                  <TiltImageCard
                    src={chapter.image}
                    alt={isAr ? chapter.titleAr : chapter.title}
                    stat={isAr ? chapter.statAr : chapter.stat}
                  />
                </div>

                {/* Text Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1 lg:pe-8" : "lg:ps-8"
                  }`}
                >
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#214F40] mb-3">
                    {isAr ? chapter.tagAr : chapter.tag}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight leading-tight mb-4">
                    {isAr ? chapter.titleAr : chapter.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#68766F] leading-relaxed">
                    {isAr ? chapter.descAr : chapter.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}