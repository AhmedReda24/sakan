import { Link } from "react-router-dom";

export default function Logo({ className = "", dark = false }) {
  return (
    <Link to="/" className={`inline-flex flex-col leading-none group ${className}`}>
      <span
        className={`font-cairo text-2xl font-extrabold tracking-tight transition-colors ${
          dark
            ? "text-[#D9EDAB] group-hover:text-white"
            : "text-[#193D34] group-hover:text-[#214F40]"
        }`}
      >
        سَكَن
      </span>
      <span
        className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
          dark ? "text-white/70" : "text-[#68766F]"
        }`}
      >
        SAKAN
      </span>
    </Link>
  );
}