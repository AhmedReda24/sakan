import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({
  label,
  icon: Icon,
  options = [],
  value,
  onChange,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption =
    options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-start cursor-pointer group focus:outline-none"
      >
        {Icon && <Icon className="w-4 h-4 text-[#214F40] shrink-0" />}
        <div className="min-w-0 flex-1">
          {label && (
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#68766F]">
              {label}
            </span>
          )}
          <div className="flex items-center justify-between gap-2 mt-0.5">
            <span className="text-sm font-medium text-[#193D34] truncate">
              {selectedOption?.label}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#68766F] shrink-0 transition-transform duration-200 ${
                open ? "rotate-180 text-[#214F40]" : ""
              }`}
            />
          </div>
        </div>
      </button>

      {/* Animated Custom Popup Menu */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full mt-3 start-0 z-[90] min-w-[260px] w-full max-h-64 overflow-y-auto rounded-2xl bg-white border border-[#DFE5DA] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          >
            {options.map((opt) => {
              const isSelected = opt.value === selectedOption?.value;
              return (
                <li key={opt.value}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm text-start transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#EAF0DF] text-[#193D34] font-semibold"
                        : "text-[#68766F] hover:bg-[#EAF0DF]/70 hover:text-[#193D34]"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <span className="block truncate">{opt.label}</span>
                      {opt.sublabel && (
                        <span className="block text-[10px] text-[#68766F] mt-0.5">
                          {opt.sublabel}
                        </span>
                      )}
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#214F40] shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}