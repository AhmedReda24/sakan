import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { Sparkles, ShieldCheck, MapPin, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const manifestoWordsEn =
  "We believe no university student should start a new chapter feeling lost, overcharged, or alone. Sakan turns a strange city into home.".split(
    " "
  );

const manifestoWordsAr =
  "نؤمن بأنه لا ينبغي لأي طالب جامعي أن يبدأ فصلًا جديدًا وهو يشعر بالضياع أو الاستغلال أو الوحدة. سَكَن يحوّل المدينة الغريبة إلى بيت.".split(
    " "
  );

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.28em]">
      {children}
    </motion.span>
  );
}

export default function AboutHero3D() {
  const { isAr } = useLanguage();
  const manifestoWords = isAr ? manifestoWordsAr : manifestoWordsEn;

  // 3D Mouse Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const card1X = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const card1Y = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const card2X = useTransform(smoothX, [-0.5, 0.5], [32, -32]);
  const card2Y = useTransform(smoothY, [-0.5, 0.5], [22, -22]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  // Scroll-Reveal Manifesto
  const manifestoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <>
      {/* 3D Perspective Hero */}
      <section
        onMouseMove={handleMouseMove}
        className="relative pt-32 pb-24 px-4 sm:px-6 overflow-hidden"
        style={{ perspective: 1200 }}
      >
        {/* Subtle Background Glow */}
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-[#D9EDAB]/35 blur-[100px]" />

        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative max-w-5xl mx-auto text-center"
        >
          {/* Floating 3D Glass Card — Start */}
          <motion.div
            style={{ x: card1X, y: card1Y }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex items-center gap-3 absolute -start-8 top-6 bg-white/85 backdrop-blur-md border border-[#DFE5DA] px-4 py-3 rounded-2xl shadow-[0_14px_34px_rgba(25,61,52,0.10)]"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EAF0DF] text-[#214F40] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-start">
              <p className="text-xs font-bold text-[#193D34]">
                {isAr ? "وُلدت في الإسماعيلية" : "Born in Ismailia"}
              </p>
              <p className="text-[11px] text-[#68766F]">
                {isAr ? "مركز طلاب جامعة قناة السويس" : "Suez Canal Univ. Hub"}
              </p>
            </div>
          </motion.div>

          {/* Floating 3D Glass Card — End */}
          <motion.div
            style={{ x: card2X, y: card2Y }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="hidden lg:flex items-center gap-3 absolute -end-8 bottom-2 bg-[#193D34]/95 backdrop-blur-md text-white border border-white/15 px-4 py-3 rounded-2xl shadow-[0_14px_34px_rgba(25,61,52,0.18)]"
          >
            <div className="w-10 h-10 rounded-xl bg-[#D9EDAB] text-[#193D34] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-start">
              <p className="text-xs font-bold">
                {isAr ? "موثق 100%" : "100% Verified"}
              </p>
              <p className="text-[11px] text-white/75">
                {isAr ? "0% عمولة سماسرة" : "Zero broker fees"}
              </p>
            </div>
          </motion.div>

          {/* Center Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#EAF0DF] border border-[#DFE5DA] px-4 py-1.5 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#214F40]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#214F40]">
              {isAr ? "قصتنا، مدينتنا" : "Our Story, Our City"}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#193D34] leading-[1.08] mb-6"
          >
            {isAr ? (
              <>
                سكن آمن لكل
                <br />
                <span className="text-[#214F40]">بداية جديدة.</span>
              </>
            ) : (
              <>
                A home for every
                <br />
                <span className="text-[#214F40]">next chapter.</span>
              </>
            )}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-lg text-[#68766F] leading-relaxed"
          >
            {isAr
              ? "بدأت سَكَن من إيمان بسيط: البحث عن سكن في مدينة جديدة يجب أن يشعرك وكأنك تعود إلى بيتك. بُنيت بأيدي 10 طلاب هندسة لربط الطلاب مباشرةً بشقق موثقة في الإسماعيلية وخارجها."
              : "Sakan started with a simple belief: finding a place to live in a new city should feel like coming home. Built by 10 engineering students to connect learners directly with verified homes across Ismailia and beyond."}
          </motion.p>

          {/* Quick Pill Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 mt-9"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DFE5DA] text-xs font-semibold text-[#193D34] shadow-xs">
              <Users className="w-3.5 h-3.5 text-[#214F40]" />
              {isAr ? "بُنيت بأيدي 10 مهندسين" : "Built by 10 Engineers"}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DFE5DA] text-xs font-semibold text-[#193D34] shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#214F40]" />
              {isAr ? "مباشرةً من الطالب للمالك" : "Direct Student-to-Owner"}
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Kinetic Scroll-Reveal Manifesto */}
      <section
        ref={manifestoRef}
        className="py-20 px-4 sm:px-6 bg-white/70 border-y border-[#DFE5DA]/70"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-2xl sm:text-4xl md:text-5xl font-semibold text-[#193D34] leading-[1.3] tracking-tight">
            {manifestoWords.map((word, i) => {
              const start = i / manifestoWords.length;
              const end = start + 1 / manifestoWords.length;
              return (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  range={[start, end]}
                >
                  {word}
                </Word>
              );
            })}
          </p>
        </div>
      </section>
    </>
  );
}