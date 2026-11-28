import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function PrimaryButton({
  children = "View home",
  to,
  href,
  onClick,
  variant = "solid", // "solid" | "outline" | "lime"
  className = "",
  showArrow = true,
}) {
  const styles = {
    solid: "bg-[#214F40] hover:bg-[#193D34] text-white shadow-sm",
    outline: "bg-white hover:bg-[#EAF0DF] text-[#193D34] border border-[#214F40]",
    lime: "bg-[#D9EDAB] hover:opacity-90 text-[#193D34] font-bold shadow-sm",
  };

  const base = `inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${styles[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={base}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={base}>
        {content}
      </a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      onClick={onClick}
      className={base}
    >
      {content}
    </motion.button>
  );
}