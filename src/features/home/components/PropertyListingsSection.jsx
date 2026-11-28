import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Heart,
  ArrowUpRight,
  Scale,
  Eye,
  X,
  CheckCircle2,
  MapPin,
  BedDouble,
  ArrowLeft,
  GraduationCap,
} from "lucide-react";
import {
  allProperties,
  featuredProperties,
  topRatedProperties,
} from "@/features/home/data/mockProperties";
import { scuFaculties } from "@/features/home/data/ismailiaAreas";
import { useLanguage } from "@/context/LanguageContext";
import { useSaved } from "@/context/SavedContext";
import TiltCard3D from "@/components/shared/TiltCard3D";
import Tour360Modal from "@/components/shared/Tour360Modal";
import CustomSelect from "@/components/shared/CustomSelect";

const OLD_CAMPUS_AREAS = [
  "el-efrang",
  "el-sultan-hussein",
  "el-temsah",
  "el-mahatta",
  "el-thalatheny",
  "shebeen-st",
  "arayshiat-misr",
];

const AHLIA_CAMPUS_AREAS = [
  "new-ismailia",
  "el-temsah",
  "el-efrang",
  "el-sheikh-zayed",
  "el-sultan-hussein",
  "el-mahatta",
];

function PropertyCard({
  property,
  isCompared,
  onToggleCompare,
  onOpenTour,
  isAr,
}) {
  const { isSaved, toggleSave } = useSaved();
  const liked = isSaved(property.id);
  const [hovered, setHovered] = useState(false);

  const title = isAr ? property.titleAr || property.title : property.title;
  const badge = isAr ? property.badgeAr || property.badge : property.badge;
  const location = isAr
    ? property.locationAr || property.location
    : property.location;
  const distance = isAr
    ? property.distanceAr || property.distance
    : property.distance;
  const description = isAr
    ? property.descriptionAr || property.description
    : property.description;
  const amenities = isAr
    ? property.amenitiesAr || property.amenities
    : property.amenities;
  const genderLabel = isAr
    ? property.gender === "Girls"
      ? "بنات فقط"
      : "شباب فقط"
    : `${property.gender} Only`;

  const facultyLabel = isAr
    ? property.facultyAr || "خليط (أي كلية)"
    : property.facultyEn || "Mixed (Any Faculty)";

  const roomsBreakdown = isAr
    ? `${property.roomsCount} ${property.roomsCount === 1 ? "غرفة" : "غرف"} • ${
        property.bedsPerRoom
      } ${property.bedsPerRoom === 1 ? "سرير/غرفة" : "سرير بكل غرفة"}`
    : `${property.roomsCount} ${property.roomsCount === 1 ? "Room" : "Rooms"} • ${
        property.bedsPerRoom
      } ${property.bedsPerRoom === 1 ? "Bed/Room" : "Beds/Room"}`;

  return (
    <TiltCard3D maxTilt={6} className="group rounded-[24px]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -4 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="h-full bg-white rounded-[24px] border border-[#DFE5DA] p-3.5 shadow-[0_6px_20px_rgba(25,61,52,0.05)] hover:shadow-[0_14px_34px_rgba(25,61,52,0.10)] transition-all grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch"
      >
        {/* Image Side */}
        <div className="sm:col-span-5 relative rounded-2xl overflow-hidden min-h-[220px]">
          <motion.img
            src={property.images[0]}
            alt={title}
            loading="lazy"
            decoding="async"
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full object-cover"
          />

          {property.images[1] && (
            <motion.img
              src={property.images[1]}
              alt={`${title} - 2`}
              loading="lazy"
              decoding="async"
              initial={false}
              animate={{
                opacity: hovered ? 1 : 0,
                scale: hovered ? 1.06 : 1,
              }}
              transition={{
                opacity: {
                  duration: 1.1,
                  ease: "easeInOut",
                  delay: hovered ? 0.15 : 0,
                },
                scale: { duration: 1.2, ease: "easeInOut" },
              }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          )}

          <span className="absolute top-3 start-3 z-10 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-bold tracking-wider uppercase text-[#193D34] shadow-sm">
            {badge}
          </span>

          {property.has360Tour && (
            <button
              type="button"
              onClick={() => onOpenTour(property)}
              className="absolute bottom-3 start-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#193D34]/90 hover:bg-[#214F40] backdrop-blur-sm text-[10px] font-semibold text-[#D9EDAB] transition cursor-pointer shadow-sm"
            >
              <Eye className="w-3 h-3" /> {isAr ? "جولة 360°" : "360° Tour"}
            </button>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            onClick={() => toggleSave(property)}
            aria-label={isAr ? "حفظ في المفضلة" : "Save to favorites"}
            className="absolute bottom-3 end-3 z-10 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                liked ? "fill-[#B42318] text-[#B42318]" : "text-[#193D34]"
              }`}
            />
          </motion.button>
        </div>

        {/* Content Side */}
        <div className="sm:col-span-7 flex flex-col justify-between py-1 pe-1">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1 text-xs font-semibold text-[#193D34]">
                <Star className="w-3.5 h-3.5 fill-[#214F40] text-[#214F40]" />
                <span>{property.rating.toFixed(1)}</span>
                <span className="text-[#68766F] font-normal">
                  {isAr
                    ? `(${property.reviewsCount} تقييم)`
                    : `(${property.reviewsCount} reviews)`}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  property.gender === "Girls"
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-[#EAF0DF] text-[#214F40] border border-[#DFE5DA]"
                }`}
              >
                {genderLabel}
              </span>
            </div>

            <Link to={`/property/${property.id}`}>
              <h3 className="text-lg font-semibold text-[#193D34] group-hover:text-[#214F40] transition-colors">
                {title}
              </h3>
            </Link>
            <p className="text-xs text-[#68766F] mt-0.5">{location}</p>
            <p className="text-xs font-medium text-[#214F40] mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {distance}
            </p>

            {/* Rooms Breakdown + Faculty Tag */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {property.roomsCount && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EAF0DF]/70 border border-[#DFE5DA] text-[11px] font-semibold text-[#193D34]">
                  <BedDouble className="w-3.5 h-3.5 text-[#214F40]" />
                  <span>{roomsBreakdown}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAFAF5] border border-[#DFE5DA] text-[11px] font-semibold text-[#214F40]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{facultyLabel}</span>
              </span>
            </div>

            <p className="text-xs text-[#68766F] leading-relaxed mt-2 line-clamp-2">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 mt-2.5 text-[11px] text-[#68766F]">
              {amenities.slice(0, 3).map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < 2 ? " •" : ""}
                </span>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-[#214F40] mt-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {isAr
                ? `متبقي ${property.spotsLeft} من ${property.totalSpots} سرير`
                : `${property.spotsLeft} of ${property.totalSpots} beds left`}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 mt-3 border-t border-[#DFE5DA]/70">
            <div>
              <div>
                <span className="text-lg font-bold text-[#193D34]">
                  {isAr
                    ? `${property.price.toLocaleString()} ج.م`
                    : `EGP ${property.price.toLocaleString()}`}
                </span>
                <span className="text-xs text-[#68766F]">
                  {isAr ? " /للفرد" : " /person"}
                </span>
              </div>
              {property.fullApartmentPrice && (
                <p className="text-[11px] font-medium text-[#68766F]">
                  {isAr
                    ? `الشقة كاملة: ${property.fullApartmentPrice.toLocaleString()} ج.م`
                    : `Full flat: EGP ${property.fullApartmentPrice.toLocaleString()}`}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleCompare(property)}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  isCompared
                    ? "bg-[#D9EDAB] text-[#193D34] border-[#214F40]"
                    : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA] hover:bg-[#EAF0DF]"
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>
                  {isCompared
                    ? isAr
                      ? "تمت الإضافة"
                      : "Added"
                    : isAr
                    ? "قارن"
                    : "Compare"}
                </span>
              </button>

              <Link
                to={`/property/${property.id}`}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-xs font-semibold transition cursor-pointer"
              >
                <span>{isAr ? "عرض" : "View"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </TiltCard3D>
  );
}

export default function PropertyListingsSection({
  filters = {
    campus: "all",
    area: "all",
    budget: "any",
    roomType: "any",
    gender: "all",
  },
  onResetFilters,
}) {
  const { isAr } = useLanguage();
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [tourProperty, setTourProperty] = useState(null);

  const [showAllMode, setShowAllMode] = useState(false);
  const [quickGender, setQuickGender] = useState("all");
  const [selectedFaculty, setSelectedFaculty] = useState("all");

  const toggleCompare = (property) => {
    setCompareList((prev) => {
      const exists = prev.find((p) => p.id === property.id);
      if (exists) return prev.filter((p) => p.id !== property.id);
      if (prev.length >= 3) return prev;
      return [...prev, property];
    });
  };

  const matchesFilters = (prop) => {
    if (filters.campus === "old" && !OLD_CAMPUS_AREAS.includes(prop.areaId)) {
      return false;
    }
    if (filters.campus === "new" && OLD_CAMPUS_AREAS.includes(prop.areaId)) {
      return false;
    }
    if (
      filters.campus === "ahlia" &&
      !AHLIA_CAMPUS_AREAS.includes(prop.areaId)
    ) {
      return false;
    }

    if (filters.area && filters.area !== "all" && prop.areaId !== filters.area) {
      return false;
    }

    if (filters.budget === "under_1000" && prop.price >= 1000) return false;
    if (filters.budget === "1000_1500" && (prop.price < 1000 || prop.price > 1500))
      return false;
    if (filters.budget === "1500_2000" && (prop.price < 1500 || prop.price > 2000))
      return false;
    if (filters.budget === "2000_2500" && (prop.price < 2000 || prop.price > 2500))
      return false;
    if (filters.budget === "2500_3500" && (prop.price < 2500 || prop.price > 3500))
      return false;
    if (filters.budget === "over_3500" && prop.price <= 3500) return false;

    if (
      filters.roomType !== "any" &&
      !prop.roomType?.toLowerCase().includes(filters.roomType)
    ) {
      return false;
    }

    if (filters.gender === "boys" && prop.gender !== "Boys") return false;
    if (filters.gender === "girls" && prop.gender !== "Girls") return false;

    if (selectedFaculty !== "all" && prop.facultyId !== selectedFaculty) {
      return false;
    }

    return true;
  };

  const hasActiveFilters =
    (filters.campus && filters.campus !== "all") ||
    (filters.area && filters.area !== "all") ||
    filters.budget !== "any" ||
    filters.roomType !== "any" ||
    filters.gender !== "all" ||
    selectedFaculty !== "all";

  const filteredAll = allProperties.filter((prop) => {
    if (!matchesFilters(prop)) return false;
    if (showAllMode) {
      if (quickGender === "boys" && prop.gender !== "Boys") return false;
      if (quickGender === "girls" && prop.gender !== "Girls") return false;
    }
    return true;
  });

  const filteredFeatured = featuredProperties.filter(matchesFilters);
  const filteredTopRated = topRatedProperties.filter(matchesFilters);

  const boysCount = allProperties.filter((p) => p.gender === "Boys").length;
  const girlsCount = allProperties.filter((p) => p.gender === "Girls").length;

  const handleResetAll = () => {
    if (onResetFilters) onResetFilters();
    setSelectedFaculty("all");
    setQuickGender("all");
  };

  const openAllHomes = () => {
    setShowAllMode(true);
    setQuickGender("all");
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="listings" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Faculty Roommate Filter Bar */}
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-3xl bg-white border border-[#DFE5DA] shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EAF0DF] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-[#214F40]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#193D34]">
                {isAr
                  ? "اختار زملاء السكن حسب الكلية"
                  : "Filter Roommates by Faculty"}
              </h3>
              <p className="text-xs text-[#68766F]">
                {isAr
                  ? "اسكن مع طلاب كليتك في جامعة قناة السويس أو الأهلية، أو اختار شقة خليط."
                  : "Live with peers from your faculty, or pick a mixed apartment."}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-80 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]">
            <CustomSelect
              label={isAr ? "الكلية المفضلة" : "Preferred Faculty"}
              icon={GraduationCap}
              value={selectedFaculty}
              onChange={(val) => {
                setSelectedFaculty(val);
                if (val !== "all") setShowAllMode(true);
              }}
              options={scuFaculties
                .filter(
                  (f) =>
                    !filters.campus ||
                    filters.campus === "all" ||
                    f.campus === "both" ||
                    f.campus === filters.campus
                )
                .map((f) => ({
                  value: f.value,
                  label: isAr ? f.labelAr : f.labelEn,
                }))}
            />
          </div>
        </div>

        {/* Active Filter Status Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#EAF0DF] border border-[#DFE5DA]">
            <p className="text-sm font-medium text-[#193D34]">
              {isAr
                ? `تم العثور على ${filteredAll.length} شقة مطابقة لبحثك`
                : `Found ${filteredAll.length} homes matching your filters`}
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="px-4 py-1.5 rounded-full bg-[#214F40] text-white text-xs font-semibold hover:bg-[#193D34] transition cursor-pointer"
            >
              {isAr ? "إعادة تعيين الفلاتر" : "Reset Filters"}
            </button>
          </div>
        )}

        {/* ==================== وضع عرض كل الشقق ==================== */}
        {showAllMode || hasActiveFilters ? (
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
                  {isAr
                    ? "دليل سكن طلاب الإسماعيلية"
                    : "Ismailia Student Housing Directory"}
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-1.5">
                  {isAr
                    ? `جميع الشقق المتاحة (${filteredAll.length})`
                    : `All Available Homes (${filteredAll.length})`}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {showAllMode && (
                  <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white border border-[#DFE5DA]">
                    {[
                      {
                        id: "all",
                        label: isAr
                          ? `الكل (${allProperties.length})`
                          : `All (${allProperties.length})`,
                      },
                      {
                        id: "boys",
                        label: isAr
                          ? `شباب فقط (${boysCount})`
                          : `Boys Only (${boysCount})`,
                      },
                      {
                        id: "girls",
                        label: isAr
                          ? `بنات فقط (${girlsCount})`
                          : `Girls Only (${girlsCount})`,
                      },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setQuickGender(tab.id)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                          quickGender === tab.id
                            ? "bg-[#214F40] text-white shadow-sm"
                            : "text-[#68766F] hover:text-[#193D34]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}

                {showAllMode && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAllMode(false);
                      handleResetAll();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#DFE5DA] text-xs font-semibold text-[#193D34] hover:bg-[#EAF0DF] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {isAr ? "الرجوع للعرض المختصر" : "Back to Summary"}
                  </button>
                )}
              </div>
            </div>

            {filteredAll.length === 0 ? (
              <div className="text-center py-14 rounded-3xl bg-white border border-[#DFE5DA] space-y-3">
                <p className="text-lg font-semibold text-[#193D34]">
                  {isAr
                    ? "مفيش شقق مطابقة للفلاتر دي حالياً"
                    : "No homes match these exact filters right now"}
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="px-5 py-2.5 rounded-full bg-[#214F40] text-white text-xs font-semibold hover:bg-[#193D34] transition cursor-pointer"
                >
                  {isAr ? "عرض كل الشقق" : "Show all homes"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredAll.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    isCompared={compareList.some((p) => p.id === prop.id)}
                    onToggleCompare={toggleCompare}
                    onOpenTour={setTourProperty}
                    isAr={isAr}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* ==================== الوضع الافتراضي المختصر ==================== */
          <>
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
                    {isAr
                      ? "الأقرب لجامعة قناة السويس"
                      : "Closest to Suez Canal University"}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-1.5">
                    {isAr
                      ? "بعض الأماكن تشعر فيها بالراحة فوراً."
                      : "Some places just feel right."}
                  </h2>
                  <p className="text-sm text-[#68766F] mt-1.5">
                    {isAr
                      ? "شقق طلابية في أرض الجمعيات، حي السلام، العشريني، والخامسة."
                      : "Student-friendly homes in Ard El-Gamayat, Hay El-Salam, El-Eshreeny & El-Khamsa."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAllHomes}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#DFE5DA] text-sm font-semibold text-[#193D34] hover:bg-[#EAF0DF] transition cursor-pointer"
                >
                  {isAr
                    ? `عرض كل الشقق (${allProperties.length})`
                    : `View all homes (${allProperties.length})`}{" "}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredFeatured.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    isCompared={compareList.some((p) => p.id === prop.id)}
                    onToggleCompare={toggleCompare}
                    onOpenTour={setTourProperty}
                    isAr={isAr}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
                    {isAr
                      ? "مُجرّبة ومحبوبة ومُوصى بها"
                      : "Tried, loved, recommended"}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-1.5">
                    {isAr
                      ? "شقق مميزة. وتقييمات رائعة."
                      : "Good homes. Great reviews."}
                  </h2>
                  <p className="text-sm text-[#68766F] mt-1.5">
                    {isAr
                      ? "خيارات متنوعة في الشيخ زايد، السلطان حسين، التمساح، ومدينة المستقبل."
                      : "Great picks across Sheikh Zayed, Sultan Hussein, Temsah & Al-Mostaqbal."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAllHomes}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#DFE5DA] text-sm font-semibold text-[#193D34] hover:bg-[#EAF0DF] transition cursor-pointer"
                >
                  {isAr ? "استكشف الأعلى تقييماً" : "Explore top rated"}{" "}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredTopRated.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    isCompared={compareList.some((p) => p.id === prop.id)}
                    onToggleCompare={toggleCompare}
                    onOpenTour={setTourProperty}
                    isAr={isAr}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Floating Glassmorphic Compare Dock */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-2xl rounded-full bg-[#193D34]/95 backdrop-blur-md text-white px-5 py-3 shadow-2xl border border-white/15 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 overflow-x-auto">
              <span className="text-xs font-semibold text-[#D9EDAB] whitespace-nowrap">
                {isAr
                  ? `مقارنة (${compareList.length}/3):`
                  : `Compare (${compareList.length}/3):`}
              </span>
              {compareList.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs whitespace-nowrap"
                >
                  {isAr ? item.titleAr || item.title : item.title}
                  <button
                    type="button"
                    onClick={() => toggleCompare(item)}
                    className="hover:text-[#D9EDAB] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowCompareModal(true)}
              className="shrink-0 px-4 py-2 rounded-full bg-[#D9EDAB] text-[#193D34] text-xs font-bold hover:opacity-90 transition cursor-pointer"
            >
              {isAr ? "قارن الآن" : "Compare Now"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side-by-Side Comparison Modal */}
      <AnimatePresence>
        {showCompareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowCompareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-[#DFE5DA] max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-semibold text-[#193D34]">
                    {isAr ? "مقارنة الشقق" : "Property Comparison"}
                  </h3>
                  <p className="text-xs text-[#68766F]">
                    {isAr
                      ? "قارن سعر الفرد، سعر الشقة بالكامل، والغرف جنباً إلى جنب."
                      : "Compare per-person price, full flat price, and rooms side-by-side."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompareModal(false)}
                  className="p-2 rounded-full bg-[#FAFAF5] hover:bg-[#EAF0DF] text-[#193D34] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {compareList.map((prop) => {
                  const propTitle = isAr
                    ? prop.titleAr || prop.title
                    : prop.title;
                  const propDistance = isAr
                    ? prop.distanceAr || prop.distance
                    : prop.distance;
                  const propRoomType = isAr
                    ? prop.roomTypeAr || prop.roomType
                    : prop.roomType;
                  const propGender = isAr
                    ? prop.gender === "Girls"
                      ? "بنات"
                      : "شباب"
                    : prop.gender;
                  const propAmenities = isAr
                    ? prop.amenitiesAr || prop.amenities
                    : prop.amenities;

                  return (
                    <div
                      key={prop.id}
                      className="rounded-2xl border border-[#DFE5DA] bg-[#FAFAF5] p-4 space-y-3"
                    >
                      <img
                        src={prop.images[0]}
                        alt={propTitle}
                        loading="lazy"
                        className="w-full h-36 object-cover rounded-xl"
                      />
                      <h4 className="font-semibold text-[#193D34]">
                        {propTitle}
                      </h4>
                      <div>
                        <div className="text-lg font-bold text-[#214F40]">
                          {isAr
                            ? `${prop.price.toLocaleString()} ج.م`
                            : `EGP ${prop.price.toLocaleString()}`}
                          <span className="text-xs font-normal text-[#68766F]">
                            {isAr ? " /للفرد" : "/person"}
                          </span>
                        </div>
                        {prop.fullApartmentPrice && (
                          <p className="text-[11px] text-[#68766F]">
                            {isAr
                              ? `الشقة كاملة: ${prop.fullApartmentPrice.toLocaleString()} ج.م`
                              : `Full flat: EGP ${prop.fullApartmentPrice.toLocaleString()}`}
                          </p>
                        )}
                      </div>
                      <div className="text-xs text-[#68766F] space-y-1.5 pt-2 border-t border-[#DFE5DA]">
                        <p>
                          <strong>{isAr ? "المسافة:" : "Distance:"}</strong>{" "}
                          {propDistance}
                        </p>
                        <p>
                          <strong>{isAr ? "زملاء السكن:" : "Roommates:"}</strong>{" "}
                          {isAr ? prop.facultyAr : prop.facultyEn}
                        </p>
                        <p>
                          <strong>{isAr ? "التقسيم:" : "Layout:"}</strong>{" "}
                          {isAr
                            ? `${prop.roomsCount} غرف • ${prop.bedsPerRoom} سرير/غرفة`
                            : `${prop.roomsCount} rooms • ${prop.bedsPerRoom} bed/room`}
                        </p>
                        <p>
                          <strong>{isAr ? "النوع:" : "Type:"}</strong>{" "}
                          {propRoomType} ({propGender})
                        </p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {propAmenities.map((a) => (
                            <span
                              key={a}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#DFE5DA] text-[10px] text-[#193D34]"
                            >
                              <CheckCircle2 className="w-2.5 h-2.5 text-[#214F40]" />
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {tourProperty && (
        <Tour360Modal
          property={tourProperty}
          onClose={() => setTourProperty(null)}
        />
      )}
    </section>
  );
}