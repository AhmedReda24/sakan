import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Star, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/shared";
import { useLanguage } from "@/context/LanguageContext";

export default function AuthSplitLayout({ children, image, quote, author }) {
  const { isAr } = useLanguage();

  const stats = [
    { value: "2,400+", label: isAr ? "سكن موثق" : "Verified homes" },
    { value: "18", label: isAr ? "جامعة" : "Universities" },
    { value: "4.8", label: isAr ? "متوسط التقييم" : "Avg rating", isStar: true },
  ];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  return (
    <div className="min-h-screen bg-[#FAFAF5] text-[#193D34] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Form Side */}
      <div className="lg:col-span-6 flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8">
        <div className="flex items-center justify-between">
          <Logo />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE5DA] text-xs font-semibold text-[#193D34] hover:bg-[#EAF0DF] transition"
          >
            {isAr ? (
              <ArrowRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowLeft className="w-3.5 h-3.5" />
            )}
            {isAr ? "العودة للرئيسية" : "Back to Home"}
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md mx-auto my-10"
        >
          {children}
        </motion.div>

        <p className="text-[11px] text-[#68766F] text-center lg:text-start">
          {isAr
            ? "© 2026 سَكَن • سكن طلابي موثق في الإسماعيلية وجميع محافظات مصر."
            : "© 2026 Sakan • Verified student housing in Ismailia & across Egypt."}
        </p>
      </div>

      {/* Right Visual 3D Panel */}
      <div className="hidden lg:block lg:col-span-6 relative overflow-hidden bg-[#193D34]">
        <img
          src={image}
          alt={isAr ? "سكن طلابي موثق" : "Sakan verified student home"}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#193D34] via-[#193D34]/40 to-transparent" />

        {/* Top Verified Pill */}
        <div className="absolute top-8 end-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#193D34]/80 backdrop-blur-md border border-white/15 text-white text-xs font-semibold shadow-lg">
          <ShieldCheck className="w-4 h-4 text-[#D9EDAB]" />
          {isAr
            ? "0% عمولة سماسرة • جامعة قناة السويس"
            : "0% Broker Fees • Suez Canal Univ."}
        </div>

        {/* Bottom 3D Interactive Glass Quote & Stats Card */}
        <div
          className="absolute bottom-10 left-10 right-10"
          style={{ perspective: 1100 }}
        >
          <motion.div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              x.set((e.clientX - rect.left) / rect.width - 0.5);
              y.set((e.clientY - rect.top) / rect.height - 0.5);
            }}
            onMouseLeave={() => {
              x.set(0);
              y.set(0);
            }}
            style={{ rotateX, rotateY }}
            className="rounded-[28px] bg-[#193D34]/75 backdrop-blur-xl border border-white/20 p-7 text-white shadow-2xl transform-gpu"
          >
            <span className="text-4xl font-serif text-[#D9EDAB] leading-none block mb-2">
              “
            </span>
            <p className="text-xl font-semibold leading-snug">{quote}</p>
            <p className="text-xs text-[#D9EDAB] font-medium mt-2">{author}</p>

            <div className="grid grid-cols-3 gap-4 pt-5 mt-5 border-t border-white/15">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-bold text-white flex items-center gap-1">
                    {s.value}
                    {s.isStar && (
                      <Star className="w-4 h-4 fill-[#D9EDAB] text-[#D9EDAB]" />
                    )}
                  </p>
                  <p className="text-[11px] text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}