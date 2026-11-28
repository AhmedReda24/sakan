import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#FAFAF5] text-[#193D34] pt-16 pb-10 px-4 sm:px-6 border-t border-[#DFE5DA]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DFE5DA]">
          <div className="md:col-span-5">
            <Logo className="mb-3" />
            <p className="text-sm font-semibold text-[#193D34] mb-1.5">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-[#68766F] max-w-xs leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-bold text-[#193D34] mb-3">{t.footer.col1Title}</h4>
            <a href="/#listings" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.explore}
            </a>
            <Link to="/property/prop-1" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.featured}
            </Link>
            <a href="/#listings" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.favorites}
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-bold text-[#193D34] mb-3">{t.footer.col2Title}</h4>
            <a href="/#how-it-works" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.howItWorks}
            </a>
            <Link to="/homeowners" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.forHomeowners}
            </Link>
            <Link to="/contact" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.contactUs}
            </Link>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-bold text-[#193D34] mb-3">{t.footer.col3Title}</h4>
            <Link to="/about" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.aboutSakan}
            </Link>
            <Link to="/contact" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.privacy}
            </Link>
            <Link to="/contact" className="block text-[#68766F] hover:text-[#214F40]">
              {t.footer.terms}
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-[#68766F]">
          <p>{t.footer.rights}</p>
          <p>{t.footer.madeFor}</p>
        </div>
      </div>
    </footer>
  );
}