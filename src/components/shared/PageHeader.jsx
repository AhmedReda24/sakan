import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function PageHeader({ badge, title, highlight, subtitle }) {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 text-center">
      <div className="max-w-3xl mx-auto">
        {badge && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EAF0DF] border border-[#DFE5DA] text-[11px] font-bold uppercase tracking-[0.18em] text-[#214F40] mb-5"
          >
            <Sparkles className="w-3.5 h-3.5" /> {badge}
          </motion.span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[#193D34] leading-[1.1] tracking-tight mb-5"
        >
          {title}{" "}
          {highlight && <span className="text-[#214F40]">{highlight}</span>}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-sm sm:text-base text-[#68766F] leading-relaxed max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}