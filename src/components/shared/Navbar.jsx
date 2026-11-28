import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Globe, Menu, X, Moon, Sun } from "lucide-react";
import Logo from "./Logo";
import PrimaryButton from "./PrimaryButton";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.details, href: "/property/prop-1" },
    { label: t.nav.homeowners, href: "/homeowners" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.contact, href: "/contact" },
    { label: t.nav.profile, href: "/profile" },
  ];

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "pt-3 px-4" : "pt-5 px-6"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "max-w-5xl rounded-full bg-white/85 backdrop-blur-md border border-[#DFE5DA] px-5 py-2.5 shadow-[0_10px_24px_rgba(25,61,52,0.08)]"
            : "max-w-7xl px-2 py-1"
        }`}
      >
        <Logo />

        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/90 border border-[#DFE5DA]/80 px-2 py-1.5 shadow-sm">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(
                    link.href.split("/").slice(0, 2).join("/")
                  );

            return (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#EAF0DF] text-[#193D34] font-bold"
                    : "text-[#68766F] hover:text-[#193D34] hover:bg-[#EAF0DF]/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/80 border border-[#DFE5DA] text-[#193D34] hover:bg-[#EAF0DF]/70 transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#D9EDAB]" />
            ) : (
              <Moon className="w-4 h-4 text-[#214F40]" />
            )}
          </button>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-bold text-[#193D34] hover:bg-[#EAF0DF]/60 transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#214F40]" />
            <span>{lang === "ar" ? "EN" : "عربي"}</span>
          </button>

          <PrimaryButton to="/login" className="py-2.5">
            {t.nav.signIn}
          </PrimaryButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-full bg-white border border-[#DFE5DA] text-[#193D34]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-3 mx-auto max-w-md rounded-2xl bg-white/95 backdrop-blur-md border border-[#DFE5DA] p-4 shadow-lg"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#193D34] hover:bg-[#EAF0DF]"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#DFE5DA]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-[#EAF0DF] text-[#193D34]"
                >
                  {isDark ? (
                    <Sun className="w-4 h-4 text-[#D9EDAB]" />
                  ) : (
                    <Moon className="w-4 h-4 text-[#214F40]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-[#193D34]"
                >
                  <Globe className="w-4 h-4" /> {lang === "ar" ? "EN" : "عربي"}
                </button>
              </div>
              <PrimaryButton to="/login" onClick={() => setMobileOpen(false)}>
                {t.nav.signIn}
              </PrimaryButton>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}