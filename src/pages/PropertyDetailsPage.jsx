import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  MapPin,
  BedDouble,
  Users,
  Heart,
  Eye,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Phone,
  User,
  Sparkles,
  Home,
  Video,
  GraduationCap,
} from "lucide-react";
import { SmoothScrollProvider, Navbar, Footer } from "@/components/shared";
import CustomSelect from "@/components/shared/CustomSelect";
import CustomDatePicker from "@/components/shared/CustomDatePicker";
import Tour360Modal from "@/components/shared/Tour360Modal";
import { allProperties } from "@/features/home/data/mockProperties";
import { useLanguage } from "@/context/LanguageContext";
import { useSaved } from "@/context/SavedContext";

const ROOM_IMAGES = {
  reception:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  room1:
    "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
  room2:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  room3:
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
  kitchen:
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
  bathroom:
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
};

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAr } = useLanguage();
  const { isSaved, toggleSave, showToast } = useSaved();

  const property = useMemo(
    () => allProperties.find((p) => p.id === id) || allProperties[0],
    [id]
  );

  const roomGallery = useMemo(() => {
    const rooms = [
      {
        key: "reception",
        labelAr: "الصالة (الريسبشن)",
        labelEn: "Reception / Living",
        image: property.images?.[0] || ROOM_IMAGES.reception,
      },
      {
        key: "room1",
        labelAr: "الغرفة الأولى",
        labelEn: "Bedroom 1",
        image: property.images?.[1] || ROOM_IMAGES.room1,
      },
    ];

    if (property.roomsCount >= 2) {
      rooms.push({
        key: "room2",
        labelAr: "الغرفة الثانية",
        labelEn: "Bedroom 2",
        image: ROOM_IMAGES.room2,
      });
    }

    if (property.roomsCount >= 3) {
      rooms.push({
        key: "room3",
        labelAr: "الغرفة الثالثة",
        labelEn: "Bedroom 3",
        image: ROOM_IMAGES.room3,
      });
    }

    rooms.push(
      {
        key: "kitchen",
        labelAr: "المطبخ",
        labelEn: "Kitchen",
        image: ROOM_IMAGES.kitchen,
      },
      {
        key: "bathroom",
        labelAr: "الحمام",
        labelEn: "Bathroom",
        image: ROOM_IMAGES.bathroom,
      }
    );

    return rooms;
  }, [property]);

  const [activeRoomKey, setActiveRoomKey] = useState("reception");
  const [showTour, setShowTour] = useState(false);

  const [actionTab, setActionTab] = useState("book"); // "book" | "viewing"
  const [bookingType, setBookingType] = useState("bed"); // "bed" | "room" | "full"
  const [viewingType, setViewingType] = useState("in-person");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("12:00 PM");
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [submittedState, setSubmittedState] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setActiveRoomKey("reception");
    setSubmittedState(null);
  }, [id]);

  const activeRoom =
    roomGallery.find((r) => r.key === activeRoomKey) || roomGallery[0];

  const liked = isSaved(property.id);
  const title = isAr ? property.titleAr || property.title : property.title;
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
    ? property.facultyAr || "خليط من الكليات"
    : property.facultyEn || "Mixed Faculties";

  // حساب سعر الغرفة الكاملة تلقائياً
  const roomPrice =
    property.roomPrice ||
    property.price * (property.bedsPerRoom || 1);
  const fullPrice = property.fullApartmentPrice || property.price;

  const displayPrice =
    bookingType === "full"
      ? fullPrice
      : bookingType === "room"
      ? roomPrice
      : property.price;

  const priceUnitLabel =
    bookingType === "full"
      ? isAr
        ? " / للشقة كاملة شهرياً"
        : " / full flat monthly"
      : bookingType === "room"
      ? isAr
        ? " / للغرفة كاملة شهرياً"
        : " / full room monthly"
      : isAr
      ? " / للفرد شهرياً"
      : " / person monthly";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate) {
      showToast(
        isAr ? "من فضلك اختر التاريخ أولاً" : "Please select a date first",
        "info"
      );
      return;
    }

    if (actionTab === "book") {
      setSubmittedState("booked");
      showToast(
        isAr
          ? `تم إرسال طلب حجز "${title}" بنجاح! سيتواصل معك المالك قريباً.`
          : `Booking request for "${title}" sent! The owner will contact you soon.`,
        "success"
      );
    } else {
      setSubmittedState("viewing");
      showToast(
        isAr
          ? `تم تأكيد موعد المعاينة (${selectedDate} - ${selectedTime}) بنجاح!`
          : `Viewing scheduled (${selectedDate} - ${selectedTime})!`,
        "success"
      );
    }
  };

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAFAF5] text-[#193D34]">
        <Navbar />

        <main className="pt-28 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
          {/* Top Breadcrumb & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DFE5DA] text-xs sm:text-sm font-semibold text-[#193D34] hover:bg-[#EAF0DF] transition cursor-pointer"
            >
              {isAr ? (
                <ArrowRight className="w-4 h-4" />
              ) : (
                <ArrowLeft className="w-4 h-4" />
              )}
              <span>{isAr ? "الرجوع للشقق" : "Back to Homes"}</span>
            </button>

            <div className="flex items-center gap-2">
              {property.has360Tour && (
                <button
                  type="button"
                  onClick={() => setShowTour(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#193D34] text-[#D9EDAB] text-xs sm:text-sm font-semibold hover:bg-[#214F40] transition cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{isAr ? "جولة 360°" : "360° Tour"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => toggleSave(property)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#DFE5DA] text-xs sm:text-sm font-semibold text-[#193D34] hover:bg-[#EAF0DF] transition cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    liked ? "fill-[#B42318] text-[#B42318]" : "text-[#193D34]"
                  }`}
                />
                <span>
                  {liked
                    ? isAr
                      ? "تم الحفظ"
                      : "Saved"
                    : isAr
                    ? "حفظ"
                    : "Save"}
                </span>
              </button>
            </div>
          </div>

          {/* Title & Meta Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  property.gender === "Girls"
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-[#EAF0DF] text-[#214F40] border border-[#DFE5DA]"
                }`}
              >
                {genderLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#214F40] bg-[#EAF0DF] border border-[#DFE5DA] px-3 py-1 rounded-full">
                <GraduationCap className="w-3.5 h-3.5" />
                {facultyLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#193D34] px-3 py-1 rounded-full bg-white border border-[#DFE5DA]">
                <Star className="w-3.5 h-3.5 fill-[#214F40] text-[#214F40]" />
                {property.rating.toFixed(1)} ({property.reviewsCount}{" "}
                {isAr ? "تقييم" : "reviews"})
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isAr ? "0% عمولة سماسرة" : "0% Broker Fees"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#193D34] tracking-tight">
              {title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[#68766F]">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#214F40]" />
                {location}
              </span>
              <span className="font-medium text-[#214F40]">• {distance}</span>
            </div>
          </div>

          {/* Main 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT / MAIN COLUMN */}
            <div className="lg:col-span-8 space-y-8">
              {/* Interactive Room-by-Room Gallery */}
              <div className="bg-white rounded-[28px] border border-[#DFE5DA] p-4 sm:p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {roomGallery.map((room) => {
                    const isActive = room.key === activeRoomKey;
                    return (
                      <button
                        key={room.key}
                        type="button"
                        onClick={() => setActiveRoomKey(room.key)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                          isActive
                            ? "bg-[#214F40] text-white shadow-sm"
                            : "bg-[#FAFAF5] text-[#68766F] border border-[#DFE5DA] hover:bg-[#EAF0DF] hover:text-[#193D34]"
                        }`}
                      >
                        {isAr ? room.labelAr : room.labelEn}
                      </button>
                    );
                  })}
                </div>

                <div className="relative h-[320px] sm:h-[440px] rounded-2xl overflow-hidden bg-[#EAF0DF]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeRoom.key}
                      src={activeRoom.image}
                      alt={isAr ? activeRoom.labelAr : activeRoom.labelEn}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  <span className="absolute bottom-4 start-4 px-3.5 py-1.5 rounded-full bg-[#193D34]/90 backdrop-blur-md text-white text-xs font-semibold">
                    {isAr ? activeRoom.labelAr : activeRoom.labelEn}
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {roomGallery.map((room) => {
                    const isActive = room.key === activeRoomKey;
                    return (
                      <button
                        key={room.key}
                        type="button"
                        onClick={() => setActiveRoomKey(room.key)}
                        className={`relative h-16 sm:h-20 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                          isActive
                            ? "border-[#214F40] ring-2 ring-[#D9EDAB]"
                            : "border-transparent opacity-75 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={room.image}
                          alt={isAr ? room.labelAr : room.labelEn}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[9px] font-medium py-0.5 text-center truncate px-1">
                          {isAr ? room.labelAr : room.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Apartment Specs & Description */}
              <div className="bg-white rounded-[28px] border border-[#DFE5DA] p-6 sm:p-8 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-[#193D34]">
                  {isAr ? "تفاصيل وتقسيم الشقة" : "Apartment Details & Layout"}
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]">
                    <Home className="w-5 h-5 text-[#214F40] mb-2" />
                    <p className="text-xs text-[#68766F]">
                      {isAr ? "عدد الغرف" : "Rooms"}
                    </p>
                    <p className="text-base font-bold text-[#193D34] mt-0.5">
                      {property.roomsCount} {isAr ? "غرف" : "Rooms"}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]">
                    <BedDouble className="w-5 h-5 text-[#214F40] mb-2" />
                    <p className="text-xs text-[#68766F]">
                      {isAr ? "السراير بكل غرفة" : "Beds / Room"}
                    </p>
                    <p className="text-base font-bold text-[#193D34] mt-0.5">
                      {property.bedsPerRoom} {isAr ? "سرير" : "Beds"}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]">
                    <Users className="w-5 h-5 text-[#214F40] mb-2" />
                    <p className="text-xs text-[#68766F]">
                      {isAr ? "الأماكن المتاحة" : "Available Spots"}
                    </p>
                    <p className="text-base font-bold text-[#214F40] mt-0.5">
                      {isAr
                        ? `${property.spotsLeft} من ${property.totalSpots}`
                        : `${property.spotsLeft} of ${property.totalSpots}`}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]">
                    <Sparkles className="w-5 h-5 text-[#214F40] mb-2" />
                    <p className="text-xs text-[#68766F]">
                      {isAr ? "النوع" : "Room Type"}
                    </p>
                    <p className="text-base font-bold text-[#193D34] mt-0.5">
                      {isAr ? property.roomTypeAr : property.roomType}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#193D34] mb-2">
                    {isAr ? "وصف الشقة" : "About this home"}
                  </h3>
                  <p className="text-sm text-[#68766F] leading-relaxed">
                    {description}
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#193D34] mb-3">
                    {isAr ? "المميزات والخدمات" : "Amenities & Features"}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {amenities.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] text-xs sm:text-sm font-medium text-[#193D34]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT / STICKY BOOKING & VIEWING CARD */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-white rounded-[28px] border border-[#DFE5DA] p-6 shadow-[0_14px_40px_rgba(25,61,52,0.08)] space-y-5">
                {/* Price Summary */}
                <div className="pb-4 border-b border-[#DFE5DA]">
                  <div>
                    <span className="text-2xl font-bold text-[#193D34]">
                      {isAr
                        ? `${displayPrice.toLocaleString()} ج.م`
                        : `EGP ${displayPrice.toLocaleString()}`}
                    </span>
                    <span className="text-xs text-[#68766F]">
                      {priceUnitLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#68766F] mt-1">
                    {isAr
                      ? `الفرد: ${property.price.toLocaleString()} ج.م • الشقة كاملة: ${fullPrice.toLocaleString()} ج.م`
                      : `Per person: EGP ${property.price.toLocaleString()} • Full flat: EGP ${fullPrice.toLocaleString()}`}
                  </p>
                </div>

                {/* Switch Tabs: Book vs Schedule Viewing */}
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#FAFAF5] border border-[#DFE5DA]">
                  <button
                    type="button"
                    onClick={() => {
                      setActionTab("book");
                      setSubmittedState(null);
                    }}
                    className={`py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      actionTab === "book"
                        ? "bg-[#214F40] text-white shadow-sm"
                        : "text-[#68766F] hover:text-[#193D34]"
                    }`}
                  >
                    {isAr ? "حجز الآن" : "Book Now"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActionTab("viewing");
                      setSubmittedState(null);
                    }}
                    className={`py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      actionTab === "viewing"
                        ? "bg-[#214F40] text-white shadow-sm"
                        : "text-[#68766F] hover:text-[#193D34]"
                    }`}
                  >
                    {isAr ? "حجز معاينة" : "Schedule Viewing"}
                  </button>
                </div>

                {submittedState ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 rounded-2xl bg-[#EAF0DF] border border-[#214F40]/20 text-center space-y-3"
                  >
                    <CheckCircle2 className="w-10 h-10 text-[#214F40] mx-auto" />
                    <h3 className="text-base font-bold text-[#193D34]">
                      {submittedState === "booked"
                        ? isAr
                          ? "تم استلام طلب الحجز!"
                          : "Booking Request Received!"
                        : isAr
                        ? "تم تأكيد موعد المعاينة!"
                        : "Viewing Appointment Confirmed!"}
                    </h3>
                    <p className="text-xs text-[#68766F] leading-relaxed">
                      {isAr
                        ? "سيتواصل معك المالك مباشرةً خلال ساعات بدون أي وسطاء أو عمولة."
                        : "The verified homeowner will contact you directly within hours—zero broker fees."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedState(null)}
                      className="px-4 py-2 rounded-full bg-[#214F40] text-white text-xs font-semibold cursor-pointer"
                    >
                      {isAr ? "تعديل الطلب" : "Edit Request"}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* 3 Booking Options: Bed | Room | Full Apartment */}
                    {actionTab === "book" && (
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setBookingType("bed")}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                            bookingType === "bed"
                              ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                              : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold">
                            {isAr ? "سرير (فرد)" : "1 Bed"}
                          </span>
                          <span className="block text-[11px] mt-0.5 font-semibold">
                            {property.price.toLocaleString()}{" "}
                            {isAr ? "ج.م" : "EGP"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setBookingType("room")}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                            bookingType === "room"
                              ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                              : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold">
                            {isAr ? "حجز غرفة" : "1 Room"}
                          </span>
                          <span className="block text-[11px] mt-0.5 font-semibold">
                            {roomPrice.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setBookingType("full")}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                            bookingType === "full"
                              ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                              : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F]"
                          }`}
                        >
                          <span className="block text-[11px] font-bold">
                            {isAr ? "حجز شقة" : "Full Flat"}
                          </span>
                          <span className="block text-[11px] mt-0.5 font-semibold">
                            {fullPrice.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                          </span>
                        </button>
                      </div>
                    )}

                    {/* Viewing Type Selector */}
                    {actionTab === "viewing" && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingType("in-person")}
                          className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-semibold transition cursor-pointer ${
                            viewingType === "in-person"
                              ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                              : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F]"
                          }`}
                        >
                          <MapPin className="w-4 h-4 shrink-0" />
                          <span>{isAr ? "معاينة واقعية" : "In-Person"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewingType("video")}
                          className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-semibold transition cursor-pointer ${
                            viewingType === "video"
                              ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                              : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F]"
                          }`}
                        >
                          <Video className="w-4 h-4 shrink-0" />
                          <span>{isAr ? "فيديو أونلاين" : "Video Call"}</span>
                        </button>
                      </div>
                    )}

                    {/* Sleek Custom Date Picker */}
                    <CustomDatePicker
                      label={
                        actionTab === "book"
                          ? isAr
                            ? "تاريخ الاستلام المتوقع"
                            : "Expected Move-in Date"
                          : isAr
                          ? "اختر يوم المعاينة"
                          : "Select Viewing Date"
                      }
                      value={selectedDate}
                      onChange={setSelectedDate}
                    />

                    {/* Time Slot (Only for Viewing) */}
                    {actionTab === "viewing" && (
                      <div className="rounded-xl bg-[#FAFAF5] border border-[#DFE5DA]">
                        <CustomSelect
                          label={isAr ? "الموعد المناسب" : "Preferred Time"}
                          icon={Clock}
                          value={selectedTime}
                          onChange={setSelectedTime}
                          options={[
                            {
                              value: "10:00 AM",
                              label: isAr ? "10:00 صباحاً" : "10:00 AM",
                            },
                            {
                              value: "12:00 PM",
                              label: isAr ? "12:00 ظهراً" : "12:00 PM",
                            },
                            {
                              value: "03:00 PM",
                              label: isAr ? "03:00 عصراً" : "03:00 PM",
                            },
                            {
                              value: "06:00 PM",
                              label: isAr ? "06:00 مساءً" : "06:00 PM",
                            },
                          ]}
                        />
                      </div>
                    )}

                    {/* Student Name */}
                    <div>
                      <label className="block text-xs font-semibold text-[#68766F] mb-1.5">
                        {isAr ? "اسم الطالب" : "Student Name"}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#214F40] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder={
                            isAr ? "اكتب اسمك الكامل" : "Enter your full name"
                          }
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          className="w-full ps-10 pe-3.5 py-2.5 rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] text-sm text-[#193D34] focus:outline-none focus:border-[#214F40]"
                        />
                      </div>
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-xs font-semibold text-[#68766F] mb-1.5">
                        {isAr ? "رقم الموبايل / واتساب" : "Phone / WhatsApp"}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#214F40] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                        <input
                          type="tel"
                          required
                          placeholder="010 xxxx xxxx"
                          value={studentPhone}
                          onChange={(e) => setStudentPhone(e.target.value)}
                          className="w-full ps-10 pe-3.5 py-2.5 rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] text-sm text-[#193D34] focus:outline-none focus:border-[#214F40]"
                        />
                      </div>
                    </div>

                    {/* Submit CTA */}
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-md transition cursor-pointer"
                    >
                      {actionTab === "book"
                        ? isAr
                          ? "تأكيد طلب الحجز"
                          : "Confirm Booking Request"
                        : isAr
                        ? "تأكيد موعد المعاينة"
                        : "Confirm Viewing Appointment"}
                    </motion.button>

                    <p className="text-[11px] text-center text-[#68766F]">
                      {isAr
                        ? "لن يتم خصم أي مبلغ الآن • التواصل مباشر مع المالك"
                        : "No payment required now • Direct contact with owner"}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </main>

        <Footer />

        {showTour && (
          <Tour360Modal
            property={property}
            onClose={() => setShowTour(false)}
          />
        )}
      </div>
    </SmoothScrollProvider>
  );
}