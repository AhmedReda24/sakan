import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Footprints,
  Bus,
  Bike,
  Ban,
  Moon,
  Users,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { HostCard } from "@/components/shared";
import { useLanguage } from "@/context/LanguageContext";

export default function PropertyExtrasSection({ property }) {
  const { isAr } = useLanguage();
  const [mode, setMode] = useState("walk");
  const navigate = useNavigate();

  const commuteModes = {
    walk: {
      label: isAr ? "مشياً" : "Walking",
      icon: Footprints,
      times: [
        {
          place: isAr
            ? "جامعة قناة السويس (بوابة الهندسة)"
            : "Suez Canal Univ. (Engineering Gate)",
          mins: 5,
        },
        { place: isAr ? "سوبر ماركت ومخبز" : "Supermarket & Bakery", mins: 3 },
        { place: isAr ? "صيدلية 24 ساعة" : "24/7 Pharmacy", mins: 4 },
      ],
    },
    bike: {
      label: isAr ? "دراجة" : "Bicycle",
      icon: Bike,
      times: [
        {
          place: isAr
            ? "جامعة قناة السويس (بوابة الهندسة)"
            : "Suez Canal Univ. (Engineering Gate)",
          mins: 2,
        },
        { place: isAr ? "سوبر ماركت ومخبز" : "Supermarket & Bakery", mins: 1 },
        { place: isAr ? "صيدلية 24 ساعة" : "24/7 Pharmacy", mins: 2 },
      ],
    },
    transit: {
      label: isAr ? "مواصلات / سيارة" : "Microbus / Car",
      icon: Bus,
      times: [
        {
          place: isAr
            ? "جامعة قناة السويس (بوابة الهندسة)"
            : "Suez Canal Univ. (Engineering Gate)",
          mins: 2,
        },
        { place: isAr ? "موقف الإسماعيلية" : "Ismailia Bus Station", mins: 8 },
        { place: isAr ? "كورنيش التمساح" : "El-Temsah Corniche", mins: 10 },
      ],
    },
  };

  const activeCommute = commuteModes[mode];

  return (
    <div className="space-y-10">
      {/* 1. AI Match & Current Housemates */}
      <div className="rounded-[28px] bg-[#EAF0DF] border border-[#DFE5DA] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#214F40]">
              <BrainCircuit className="w-4 h-4" />
              {isAr
                ? "التوافق بالذكاء الاصطناعي والزملاء"
                : "AI Compatibility & Housemates"}
            </span>
            <h2 className="text-xl font-semibold text-[#193D34] mt-1">
              {isAr ? "من ستسكن معهم" : "Who you'll be living with"}
            </h2>
          </div>
          <div className="px-4 py-2 rounded-full bg-[#193D34] text-[#D9EDAB] text-sm font-bold shadow-sm">
            {isAr
              ? `توافق ${property.aiMatchScore}% مناسب لك`
              : `${property.aiMatchScore}% AI Match for You`}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {property.currentHousemates.map((mate) => {
            const mateName = isAr ? mate.nameAr || mate.name : mate.name;
            const mateFaculty = isAr ? mate.facultyAr || mate.faculty : mate.faculty;
            const mateTags = isAr ? mate.tagsAr || mate.tags : mate.tags;

            return (
              <div
                key={mate.name}
                className="rounded-2xl bg-white border border-[#DFE5DA] p-4 flex items-start gap-3.5"
              >
                <div className="w-11 h-11 rounded-full bg-[#214F40] text-[#D9EDAB] font-bold flex items-center justify-center shrink-0">
                  {mateName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#193D34]">
                    {mateName}
                  </h3>
                  <p className="text-xs text-[#68766F]">{mateFaculty}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {mateTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-[#FAFAF5] border border-[#DFE5DA] text-[10px] font-semibold text-[#214F40]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Commute Simulator */}
      <div className="rounded-[28px] bg-white border border-[#DFE5DA] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold text-[#193D34]">
              {isAr
                ? "محاكي المسافة والمواصلات"
                : "Location & Commute Simulator"}
            </h2>
            <p className="text-xs text-[#68766F] mt-1">
              {isAr
                ? `${property.locationAr || "شارع شبين، الإسماعيلية"} — بدّل وسيلة المواصلات لمعرفة وقت الوصول الفعلي.`
                : `${property.location} — switch transport mode to see live travel times.`}
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#FAFAF5] border border-[#DFE5DA]">
            {Object.entries(commuteModes).map(([key, item]) => {
              const Icon = item.icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    mode === key
                      ? "bg-[#214F40] text-white shadow-xs"
                      : "text-[#68766F] hover:text-[#193D34]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {activeCommute.times.map((t) => (
            <motion.div
              key={`${mode}-${t.place}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]"
            >
              <p className="text-xs font-medium text-[#68766F]">{t.place}</p>
              <p className="text-2xl font-bold text-[#193D34] mt-1">
                {t.mins}{" "}
                <span className="text-xs font-normal text-[#68766F]">
                  {isAr ? "دقائق" : "mins"}
                </span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. House Rules + Shared Verified HostCard */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-6">
          <h2 className="text-lg font-semibold text-[#193D34] mb-4">
            {isAr ? "قواعد السكن" : "House rules"}
          </h2>
          <ul className="space-y-3 text-sm text-[#68766F]">
            <li className="flex items-center gap-2.5">
              <Ban className="w-4 h-4 text-[#B42318] shrink-0" />
              {isAr
                ? property.houseRulesAr?.[0] || "ممنوع التدخين داخل الغرف"
                : property.houseRules[0]}
            </li>
            <li className="flex items-center gap-2.5">
              <Moon className="w-4 h-4 text-[#214F40] shrink-0" />
              {isAr
                ? property.houseRulesAr?.[1] || "ساعات الهدوء للمذاكرة بعد 10:00 مساءً"
                : property.houseRules[1]}
            </li>
            <li className="flex items-center gap-2.5">
              <Users className="w-4 h-4 text-[#214F40] shrink-0" />
              {isAr
                ? property.houseRulesAr?.[2] || "الزيارات بموافقة الزملاء"
                : property.houseRules[2]}
            </li>
          </ul>
        </div>

        <HostCard
          name={isAr ? property.owner.nameAr || "م. طارق السيد" : property.owner.name}
          badge={isAr ? property.owner.badgeAr || "مالك موثق" : property.owner.badge}
          responseTime={
            isAr
              ? property.owner.responseTimeAr || "يرد خلال 15 دقيقة"
              : property.owner.responseTime
          }
          avatar={property.owner.avatar}
          onMessage={() => navigate("/contact")}
        />
      </div>

      {/* 4. Similar Homes Nearby */}
      <div className="pt-4">
        <h2 className="text-2xl font-semibold text-[#193D34] mb-5">
          {isAr
            ? "شقق مشابهة قريبة في الإسماعيلية"
            : "Similar homes nearby in Ismailia"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {property.similarHomes.map((home) => {
            const homeTitle = isAr ? home.titleAr || home.title : home.title;
            const homeLocation = isAr ? home.locationAr || home.location : home.location;
            const homeDistance = isAr ? home.distanceAr || home.distance : home.distance;

            return (
              <Link
                key={home.id}
                to={`/property/${home.id}`}
                className="group rounded-[22px] bg-white border border-[#DFE5DA] overflow-hidden shadow-xs hover:shadow-md transition"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={home.image}
                    alt={homeTitle}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-white/95 text-[#214F40] text-[10px] font-bold">
                    {isAr ? "موثق" : "VERIFIED"}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#193D34] group-hover:text-[#214F40]">
                      {homeTitle}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#214F40] shrink-0" />
                  </div>
                  <p className="text-xs text-[#68766F] flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" /> {homeLocation} •{" "}
                    {homeDistance}
                  </p>
                  <p className="text-sm font-bold text-[#214F40] mt-2">
                    {isAr
                      ? `${home.price.toLocaleString()} ج.م `
                      : `EGP ${home.price.toLocaleString()} `}
                    <span className="text-[11px] font-normal text-[#68766F]">
                      {isAr ? "/ شهرياً" : "/mo"}
                    </span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}