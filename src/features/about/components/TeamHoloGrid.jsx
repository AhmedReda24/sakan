import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Code2,
  Cpu,
  Shield,
  Database,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const tracks = [
  { id: "All", label: "All", labelAr: "الكل" },
  { id: "Frontend", label: "Frontend", labelAr: "الواجهات الأمامية" },
  { id: "Backend", label: "Backend", labelAr: "الباك إند" },
  { id: "AI & Data", label: "AI & Data", labelAr: "الذكاء الاصطناعي والبيانات" },
  { id: "Cybersecurity", label: "Cybersecurity", labelAr: "الأمن السيبراني" },
];

// استبدل روابط image بصور التيم الحقيقية لاحقاً (مثلاً: "/team/ahmed.jpg")
const teamMembers = [
  {
    id: 1,
    name: "Ahmed Reda",
    nameAr: "أحمد رضا",
    role: "Frontend Lead & UI Architecture",
    roleAr: "قائد الواجهات الأمامية وهندسة التصميم",
    track: "Frontend",
    trackAr: "الواجهات الأمامية",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    github: "https://github.com/AhmedReda24",
    linkedin: "#",
  },
  {
    id: 2,
    name: "Eng. Hemaida",
    nameAr: "م. حميدة",
    role: "AI & Matchmaker Engineer",
    roleAr: "مهندس الذكاء الاصطناعي ومطابقة الزملاء",
    track: "AI & Data",
    trackAr: "الذكاء الاصطناعي والبيانات",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 3,
    name: "Member 03",
    nameAr: "عضو 03",
    role: "Frontend Developer",
    roleAr: "مطور واجهات أمامية",
    track: "Frontend",
    trackAr: "الواجهات الأمامية",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 4,
    name: "Member 04",
    nameAr: "عضو 04",
    role: "Backend Architect (Node / API)",
    roleAr: "مهندس معماري للباك إند (Node / API)",
    track: "Backend",
    trackAr: "الباك إند",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 5,
    name: "Member 05",
    nameAr: "عضو 05",
    role: "Backend & Database Engineer",
    roleAr: "مهندس باك إند وقواعد بيانات",
    track: "Backend",
    trackAr: "الباك إند",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 6,
    name: "Member 06",
    nameAr: "عضو 06",
    role: "Data Analyst & Pricing Engine",
    roleAr: "محلل بيانات ومحرك التسعير",
    track: "AI & Data",
    trackAr: "الذكاء الاصطناعي والبيانات",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 7,
    name: "Member 07",
    nameAr: "عضو 07",
    role: "Cybersecurity & Auth Lead",
    roleAr: "قائد الأمن السيبراني والمصادقة",
    track: "Cybersecurity",
    trackAr: "الأمن السيبراني",
    image:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 8,
    name: "Member 08",
    nameAr: "عضو 08",
    role: "Mobile App Developer",
    roleAr: "مطور تطبيقات الموبايل",
    track: "Frontend",
    trackAr: "الواجهات الأمامية",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 9,
    name: "Member 09",
    nameAr: "عضو 09",
    role: "DevOps & Cloud Deployment",
    roleAr: "مهندس DevOps والنشر السحابي",
    track: "Backend",
    trackAr: "الباك إند",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
  {
    id: 10,
    name: "Member 10",
    nameAr: "عضو 10",
    role: "Security Testing & QA",
    roleAr: "اختبار الأمان وضمان الجودة",
    track: "Cybersecurity",
    trackAr: "الأمن السيبراني",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    github: "#",
    linkedin: "#",
  },
];

const trackIcons = {
  Frontend: Code2,
  Backend: Database,
  "AI & Data": Cpu,
  Cybersecurity: Shield,
};

function LuxuryFloatingCard({ member, index, isAr }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const Icon = trackIcons[member.track] || Code2;
  const isEven = index % 2 === 0;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const displayName = isAr ? member.nameAr : member.name;
  const displayRole = isAr ? member.roleAr : member.role;
  const displayTrack = isAr ? member.trackAr : member.track;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{
        opacity: 1,
        scale: 1,
        // حركة الطفو لفوق ولتحت بشكل موجي متناغم
        y: isEven ? [0, -16, 0] : [-16, 0, -16],
      }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
        y: {
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: (index % 4) * 0.35,
        },
      }}
      whileHover={{ y: -24, scale: 1.03, transition: { duration: 0.3 } }}
      style={{ perspective: 1100 }}
      dir={isAr ? "rtl" : "ltr"}
      className="shrink-0 w-[300px] sm:w-[340px] snap-center py-6"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-[460px] rounded-[32px] overflow-hidden bg-[#193D34] border-2 border-[#DFE5DA]/80 hover:border-[#D9EDAB] shadow-[0_20px_50px_rgba(25,61,52,0.16)] hover:shadow-[0_30px_70px_rgba(25,61,52,0.28)] transition-all duration-300 group cursor-pointer"
      >
        {/* Full Portrait Image */}
        <img
          src={member.image}
          alt={displayName}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        />

        {/* Luxury Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#193D34] via-[#193D34]/45 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

        {/* Subtle Top Glare */}
        <div className="pointer-events-none absolute -top-24 -end-24 w-56 h-56 rounded-full bg-[#D9EDAB]/25 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Top Bar: Track Badge & Member Number */}
        <div className="relative z-10 flex items-center justify-between p-5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#193D34] text-xs font-bold shadow-md">
            <Icon className="w-3.5 h-3.5 text-[#214F40]" />
            {displayTrack}
          </span>
          <span className="w-9 h-9 rounded-full bg-[#193D34]/75 backdrop-blur-md border border-white/20 text-[#D9EDAB] text-xs font-bold flex items-center justify-center">
            {String(member.id).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom Glass Info Panel */}
        <div
          style={{ transform: "translateZ(30px)" }}
          className="absolute bottom-4 left-4 right-4 z-10 rounded-[24px] bg-white/10 backdrop-blur-xl border border-white/20 p-5 text-white shadow-xl"
        >
          <h3 className="text-xl font-bold tracking-tight text-white">
            {displayName}
          </h3>
          <p className="text-xs sm:text-sm text-[#D9EDAB] font-medium mt-1">
            {displayRole}
          </p>

          <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/15">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75">
              <Sparkles className="w-3.5 h-3.5 text-[#D9EDAB]" />
              {isAr ? "جامعة قناة السويس" : "Suez Canal Univ."}
            </span>

            <div className="flex items-center gap-2">
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${displayName} GitHub`}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#D9EDAB] text-white hover:text-[#193D34] flex items-center justify-center transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${displayName} LinkedIn`}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#D9EDAB] text-white hover:text-[#193D34] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamHoloGrid() {
  const { isAr } = useLanguage();
  const [activeTrack, setActiveTrack] = useState("All");
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef(null);

  const filtered =
    activeTrack === "All"
      ? teamMembers
      : teamMembers.filter((m) => m.track === activeTrack);

  const scrollSlider = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = 365;
    if (direction === "next") {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (el.scrollLeft <= 10) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  // Auto-Rotate Slider (بيقف تلقائياً لما تقف بالماوس)
  useEffect(() => {
    if (isPaused || filtered.length <= 2) return;
    const timer = setInterval(() => {
      scrollSlider("next");
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused, filtered.length]);

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
              {isAr ? "فريق سَكَن (10 مهندسين)" : "The Sakan 10"}
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#193D34] tracking-tight mt-2">
              {isAr
                ? "تعرّف على المهندسين خلف سَكَن."
                : "Meet the engineers behind Sakan."}
            </h2>
            <p className="text-sm sm:text-base text-[#68766F] mt-2 max-w-xl">
              {isAr
                ? "طلاب الفرقة النهائية بقسم هندسة الحاسبات والتحكم بجامعة قناة السويس، نبني منظومة سكن طلابي آمنة وبدون سماسرة."
                : "Computer & Control Engineering seniors at Suez Canal University building a safer, broker-free housing ecosystem."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Track Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {tracks.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setActiveTrack(track.id);
                    sliderRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    activeTrack === track.id
                      ? "bg-[#214F40] text-white shadow-md"
                      : "bg-white border border-[#DFE5DA] text-[#193D34] hover:bg-[#EAF0DF]"
                  }`}
                >
                  {isAr ? track.labelAr : track.label}
                </button>
              ))}
            </div>

            {/* Slider Arrows */}
            <div dir="ltr" className="flex items-center gap-2 ms-auto sm:ms-2">
              <button
                type="button"
                onClick={() => scrollSlider("prev")}
                aria-label={isAr ? "العضو السابق" : "Previous member"}
                className="w-11 h-11 rounded-full bg-white border border-[#DFE5DA] text-[#193D34] hover:bg-[#214F40] hover:text-white flex items-center justify-center shadow-sm transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider("next")}
                aria-label={isAr ? "العضو التالي" : "Next member"}
                className="w-11 h-11 rounded-full bg-[#214F40] text-white hover:bg-[#193D34] flex items-center justify-center shadow-md transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Luxury Floating Slider */}
      <div
        dir="ltr"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative max-w-[1440px] mx-auto"
      >
        {/* Side Fade Masks */}
        <div className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FAFAF5] to-transparent z-20" />
        <div className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#FAFAF5] to-transparent z-20" />

        <div
          ref={sliderRef}
          className="flex gap-6 sm:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 sm:px-12 pb-6 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((member, index) => (
              <LuxuryFloatingCard
                key={member.id}
                member={member}
                index={index}
                isAr={isAr}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}