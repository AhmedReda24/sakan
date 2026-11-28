import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  RotateCw,
  BedDouble,
  Users,
  Utensils,
  Sofa,
  Sparkles,
  Sun,
  Moon,
  Move,
  DoorOpen,
  LogOut,
  Play,
  Pause,
  ArrowRight,
  ArrowLeft,
  Layers,
  LampDesk,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const roomIcons = {
  "room-1": BedDouble,
  "room-2": Users,
  "room-3": BedDouble,
  living: Sofa,
  kitchen: Utensils,
  balcony: LampDesk,
};

const roomPanoramas = {
  "room-1":
    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=75&fm=webp",
  "room-2":
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=75&fm=webp",
  "room-3":
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=75&fm=webp",
  living:
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=75&fm=webp",
  kitchen:
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=75&fm=webp",
  balcony:
    "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=75&fm=webp",
};

const twoBedroomAr = [
  {
    id: "room-1",
    name: "غرفة 01 (متاحة)",
    status: "available",
    area: "18 م²",
    price: "2,600 ج.م / شهرياً",
    details: "سرير خاص، شباك واسع، مكتب مذاكرة مريح، تكييف، ودولاب ملابس.",
  },
  {
    id: "room-2",
    name: "غرفة 02 (محجوزة)",
    status: "occupied",
    area: "15 م²",
    price: "محجوزة",
    details: "يسكنها يوسف (طالب بالفرقة الرابعة هندسة، هادئ ومنظم).",
  },
  {
    id: "living",
    name: "الريسبشن والبلكونة",
    status: "shared",
    area: "24 م²",
    price: "مساحة مشتركة",
    details: "مساحة جلوس مشمسة وراوتر إنترنت فايبر مركزي.",
  },
  {
    id: "kitchen",
    name: "المطبخ والحمام",
    status: "shared",
    area: "15 م²",
    price: "مساحة مشتركة",
    details: "ثلاجة، بوتاجاز، ميكروويف، غسالة أوتوماتيك، وحمام عصري.",
  },
];

const threeBedroomEn = [
  {
    id: "room-1",
    name: "Room 01 (Available)",
    status: "available",
    area: "18 m²",
    price: "EGP 2,600/mo",
    details: "Private bed, large window, ergonomic desk, AC, wardrobe.",
  },
  {
    id: "room-2",
    name: "Room 02 (Occupied)",
    status: "occupied",
    area: "16 m²",
    price: "Taken",
    details: "Occupied by Youssef (4th-year Engineering student, quiet & tidy).",
  },
  {
    id: "room-3",
    name: "Room 03 (Available)",
    status: "available",
    area: "15 m²",
    price: "EGP 2,350/mo",
    details: "Cozy quiet room with study desk, fast Wi-Fi coverage & closet.",
  },
  {
    id: "living",
    name: "Shared Lounge",
    status: "shared",
    area: "22 m²",
    price: "Shared Space",
    details: "Sunny seating area and central fiber router hub.",
  },
  {
    id: "kitchen",
    name: "Kitchen & Bath",
    status: "shared",
    area: "15 m²",
    price: "Shared Space",
    details: "Fridge, stove, microwave, washing machine, and modern shower.",
  },
  {
    id: "balcony",
    name: "Study Balcony",
    status: "shared",
    area: "10 m²",
    price: "Shared Space",
    details: "Leafy street-view balcony with coffee table for morning study.",
  },
];

const threeBedroomAr = [
  {
    id: "room-1",
    name: "غرفة 01 (متاحة)",
    status: "available",
    area: "18 م²",
    price: "2,600 ج.م / شهرياً",
    details: "سرير خاص، شباك واسع، مكتب مذاكرة مريح، تكييف، ودولاب ملابس.",
  },
  {
    id: "room-2",
    name: "غرفة 02 (محجوزة)",
    status: "occupied",
    area: "16 م²",
    price: "محجوزة",
    details: "يسكنها يوسف (طالب بالفرقة الرابعة هندسة، هادئ ومنظم).",
  },
  {
    id: "room-3",
    name: "غرفة 03 (متاحة)",
    status: "available",
    area: "15 م²",
    price: "2,350 ج.م / شهرياً",
    details: "غرفة هادئة بمكتب مذاكرة وتغطية واي فاي قوية ودولاب.",
  },
  {
    id: "living",
    name: "الريسبشن المشترك",
    status: "shared",
    area: "22 م²",
    price: "مساحة مشتركة",
    details: "مساحة جلوس مشمسة وراوتر إنترنت فايبر مركزي.",
  },
  {
    id: "kitchen",
    name: "المطبخ والحمام",
    status: "shared",
    area: "15 م²",
    price: "مساحة مشتركة",
    details: "ثلاجة، بوتاجاز، ميكروويف، غسالة أوتوماتيك، وحمام عصري.",
  },
  {
    id: "balcony",
    name: "بلكونة المذاكرة",
    status: "shared",
    area: "10 م²",
    price: "مساحة مشتركة",
    details: "بلكونة مطلة على شارع هادئ مع طاولة قهوة للمذاكرة الصباحية.",
  },
];

export default function IsometricFloorplan3D({ rooms }) {
  const { isAr } = useLanguage();
  const [layoutMode, setLayoutMode] = useState("2br");

  const activeRooms =
    layoutMode === "2br"
      ? isAr
        ? twoBedroomAr
        : rooms
      : isAr
      ? threeBedroomAr
      : threeBedroomEn;

  const [selectedRoom, setSelectedRoom] = useState(activeRooms[0]);
  const [rotateZ, setRotateZ] = useState(-36);
  const [rotateX, setRotateX] = useState(54);
  const [isNight, setIsNight] = useState(false);
  const [showRoof, setShowRoof] = useState(false);

  const [doorOpen, setDoorOpen] = useState(false);
  const [isInside, setIsInside] = useState(false);
  const [autoTour, setAutoTour] = useState(true);

  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const panRef = useRef(0);
  const imgRef = useRef(null);

  useEffect(() => {
    setSelectedRoom(activeRooms[0]);
  }, [layoutMode, isAr]);

  useEffect(() => {
    Object.values(roomPanoramas).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const applyPanTransform = (val) => {
    if (imgRef.current) {
      imgRef.current.style.transform = `translate3d(-${val}%, 0, 0)`;
    }
  };

  useEffect(() => {
    panRef.current = 0;
    applyPanTransform(0);
  }, [selectedRoom.id, isInside]);

  useEffect(() => {
    if (!isInside || !autoTour) return;

    let frameId;
    const step = () => {
      panRef.current += 0.06;
      if (panRef.current >= 36) {
        panRef.current = 0;
        setSelectedRoom((curr) => {
          const idx = activeRooms.findIndex((r) => r.id === curr.id);
          return activeRooms[(idx + 1) % activeRooms.length];
        });
      }
      applyPanTransform(panRef.current);
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInside, autoTour, activeRooms]);

  const handleEnterApartment = () => {
    setShowRoof(false);
    setDoorOpen(true);
    setTimeout(() => {
      setIsInside(true);
      setAutoTour(true);
    }, 400);
  };

  const handleExitApartment = () => {
    setIsInside(false);
    setAutoTour(false);
    setTimeout(() => setDoorOpen(false), 250);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest("button")) return;
    isDragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
    if (isInside) setAutoTour(false);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };

    if (isInside) {
      panRef.current = Math.max(0, Math.min(38, panRef.current - dx * 0.08));
      applyPanTransform(panRef.current);
    } else {
      setRotateZ((prev) => prev + dx * 0.45);
      setRotateX((prev) => Math.max(28, Math.min(72, prev - dy * 0.35)));
    }
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const getRoomSurface = (status, isSelected) => {
    if (status === "available") {
      return isSelected
        ? "bg-[#214F40] text-white border-[#D9EDAB]"
        : "bg-[#D9EDAB] text-[#193D34] border-[#214F40]/40 hover:bg-[#cbe68e]";
    }
    if (status === "occupied") {
      return isSelected
        ? "bg-[#193D34] text-white border-amber-300"
        : isNight
        ? "bg-[#243E36] text-white/80 border-white/15"
        : "bg-[#EAE6DF] text-[#68766F] border-[#D5CFC4]";
    }
    return isSelected
      ? "bg-[#214F40] text-white border-[#D9EDAB]"
      : isNight
      ? "bg-[#1F3830] text-white/90 border-white/15"
      : "bg-white text-[#193D34] border-[#DFE5DA] hover:bg-[#EAF0DF]";
  };

  const getStatusLabel = (status) => {
    if (!isAr) return status;
    if (status === "available") return "متاحة";
    if (status === "occupied") return "محجوزة";
    return "مشتركة";
  };

  const currentIdx = activeRooms.findIndex((r) => r.id === selectedRoom.id);
  const nextRoom = activeRooms[(currentIdx + 1) % activeRooms.length];

  return (
    <div className="rounded-[28px] bg-white border border-[#DFE5DA] p-6 sm:p-8 shadow-[0_12px_36px_rgba(25,61,52,0.07)]">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#214F40]">
            <Box className="w-3.5 h-3.5" />
            {isInside
              ? isAr
                ? "جولة افتراضية داخل الشقة"
                : "Inside Virtual Walkthrough"
              : isAr
              ? "مجسّم الشقة التفاعلي 3D"
              : "Interactive 3D House"}
          </span>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#193D34] mt-1">
            {isInside
              ? isAr
                ? `جولة داخل: ${selectedRoom.name}`
                : `Touring: ${selectedRoom.name}`
              : isAr
              ? "اضغط على باب الشقة للدخول أو أغلق السقف"
              : "Click the front door or toggle the 3D roof"}
          </h2>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-full bg-[#FAFAF5] border border-[#DFE5DA]">
            <button
              type="button"
              onClick={() => setLayoutMode("2br")}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                layoutMode === "2br"
                  ? "bg-[#214F40] text-white shadow-xs"
                  : "text-[#68766F] hover:text-[#193D34]"
              }`}
            >
              {isAr ? "غرفتين" : "2 Rooms"}
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("3br")}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                layoutMode === "3br"
                  ? "bg-[#214F40] text-white shadow-xs"
                  : "text-[#68766F] hover:text-[#193D34]"
              }`}
            >
              {isAr ? "3 غرف" : "3 Rooms"}
            </button>
          </div>

          {!isInside ? (
            <>
              <button
                type="button"
                onClick={() => setShowRoof(!showRoof)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                  showRoof
                    ? "bg-[#214F40] text-white border-[#214F40]"
                    : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA] hover:bg-[#EAF0DF]"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                {showRoof
                  ? isAr
                    ? "فتح السقف"
                    : "Open Roof"
                  : isAr
                  ? "تغطية السقف"
                  : "Close Roof"}
              </button>

              <button
                type="button"
                onClick={() => setIsNight(!isNight)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                  isNight
                    ? "bg-[#193D34] text-[#D9EDAB] border-[#193D34]"
                    : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA] hover:bg-[#EAF0DF]"
                }`}
              >
                {isNight ? (
                  <>
                    <Moon className="w-3.5 h-3.5" /> {isAr ? "ليلي" : "Night"}
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5" /> {isAr ? "نهاري" : "Day"}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setRotateZ(-36);
                  setRotateX(54);
                }}
                title={isAr ? "إعادة ضبط الزاوية" : "Reset 3D Angle"}
                className="p-2 rounded-full bg-[#FAFAF5] border border-[#DFE5DA] text-[#214F40] hover:bg-[#EAF0DF] transition cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setAutoTour(!autoTour)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                  autoTour
                    ? "bg-[#D9EDAB] text-[#193D34] border-[#214F40]"
                    : "bg-[#FAFAF5] text-[#193D34] border-[#DFE5DA]"
                }`}
              >
                {autoTour ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    {isAr ? "إيقاف الجولة" : "Pause Tour"}
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    {isAr ? "استكمال الجولة" : "Resume Tour"}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleExitApartment}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#193D34] text-white hover:bg-[#214F40] transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#D9EDAB]" />
                {isAr ? "الخروج للمجسّم 3D" : "Exit to 3D House"}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Main 3D Stage */}
        <div
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ perspective: 1300 }}
          className={`lg:col-span-7 h-[410px] sm:h-[440px] rounded-[24px] border border-[#DFE5DA] flex items-center justify-center overflow-hidden relative select-none cursor-grab active:cursor-grabbing transition-colors duration-300 ${
            isNight && !isInside
              ? "bg-gradient-to-b from-[#0E241E] via-[#143028] to-[#193D34]"
              : "bg-gradient-to-b from-[#F4F7EF] via-[#FAFAF5] to-[#EAF0DF]/60"
          }`}
        >
          <AnimatePresence mode="wait">
            {!isInside ? (
              <motion.div
                key="exterior-house"
                initial={{ opacity: 0, scale: 1.25 }}
                animate={{
                  opacity: 1,
                  scale: doorOpen ? 1.45 : 1,
                  rotateX,
                  rotateZ,
                }}
                exit={{ opacity: 0, scale: 1.8 }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-[280px] sm:w-[340px] h-[230px] sm:h-[260px] will-change-transform"
              >
                {/* Back-Left Full Wall */}
                <div
                  style={{
                    transform: "rotateX(-90deg) translateY(-74px)",
                    transformOrigin: "top",
                  }}
                  className={`absolute top-0 left-0 w-full h-[74px] border-2 rounded-t-sm flex items-center justify-around px-6 transition-colors ${
                    isNight
                      ? "bg-[#16332B] border-[#2C5E4F]"
                      : "bg-[#E6ECE0] border-[#C9D6C0]"
                  }`}
                >
                  {[1, 2, 3].map((w) => (
                    <div
                      key={w}
                      className={`w-12 h-8 rounded-sm border-2 ${
                        isNight
                          ? "bg-amber-200/85 border-[#214F40]"
                          : "bg-sky-100/90 border-white"
                      }`}
                    />
                  ))}
                </div>

                {/* Back-Right Full Wall */}
                <div
                  style={{
                    transform: "rotateY(90deg) translateX(-74px)",
                    transformOrigin: "left",
                  }}
                  className={`absolute top-0 left-0 w-[74px] h-full border-2 flex flex-col items-center justify-around py-6 transition-colors ${
                    isNight
                      ? "bg-[#122B24] border-[#2C5E4F]"
                      : "bg-[#DCE4D5] border-[#C9D6C0]"
                  }`}
                >
                  <div
                    className={`w-8 h-12 rounded-sm border-2 ${
                      isNight
                        ? "bg-amber-200/75 border-[#214F40]"
                        : "bg-sky-100/90 border-white"
                    }`}
                  />
                  <div
                    className={`w-8 h-12 rounded-sm border-2 ${
                      isNight
                        ? "bg-amber-200/75 border-[#214F40]"
                        : "bg-sky-100/90 border-white"
                    }`}
                  />
                </div>

                {/* Front-Right Full Wall */}
                <div
                  style={{
                    transform: "rotateY(90deg) translateZ(340px) translateX(-74px)",
                    transformOrigin: "left",
                  }}
                  className={`hidden sm:flex absolute top-0 left-0 w-[74px] h-full border-2 flex-col items-center justify-center transition-colors ${
                    isNight
                      ? "bg-[#17352D]/95 border-[#2C5E4F]"
                      : "bg-[#E3EADF]/95 border-[#C9D6C0]"
                  }`}
                >
                  <div
                    className={`w-8 h-14 rounded-sm border-2 ${
                      isNight
                        ? "bg-amber-200/75 border-[#214F40]"
                        : "bg-sky-100/90 border-white"
                    }`}
                  />
                </div>

                {/* Front-Bottom Full Wall + Clickable Door */}
                <div
                  style={{
                    transform: "rotateX(-90deg) translateZ(260px) translateY(-74px)",
                    transformOrigin: "top",
                    transformStyle: "preserve-3d",
                  }}
                  className={`hidden sm:flex absolute top-0 left-0 w-full h-[74px] border-2 items-end justify-center gap-6 px-6 transition-colors ${
                    isNight
                      ? "bg-[#193D34]/95 border-[#2C5E4F]"
                      : "bg-[#DDE6D6]/95 border-[#BFCDB6]"
                  }`}
                >
                  <div
                    className={`w-10 h-8 mb-4 rounded-sm border-2 ${
                      isNight
                        ? "bg-amber-200/75 border-[#214F40]"
                        : "bg-sky-100/90 border-white"
                    }`}
                  />

                  <div className="relative w-16 h-14 bg-[#0F261F] rounded-t-md border-2 border-[#D9EDAB]/80">
                    <motion.button
                      type="button"
                      onClick={handleEnterApartment}
                      animate={{ rotateY: doorOpen ? -105 : 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      style={{ transformOrigin: "left center" }}
                      className="w-full h-full bg-[#214F40] hover:bg-[#193D34] rounded-t-sm flex items-center justify-end pr-2 cursor-pointer shadow-md group"
                      title={isAr ? "اضغط للدخول للشقة" : "Click to enter apartment"}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#D9EDAB] group-hover:scale-125 transition-transform" />
                    </motion.button>
                  </div>

                  <div
                    className={`w-10 h-8 mb-4 rounded-sm border-2 ${
                      isNight
                        ? "bg-amber-200/75 border-[#214F40]"
                        : "bg-sky-100/90 border-white"
                    }`}
                  />
                </div>

                {/* Main Floor Plate */}
                <div
                  style={{ transformStyle: "preserve-3d" }}
                  className={`absolute inset-0 grid gap-2.5 p-3 rounded-[16px] border-2 shadow-xl transition-colors ${
                    layoutMode === "3br"
                      ? "grid-cols-3 grid-rows-2"
                      : "grid-cols-2 grid-rows-2"
                  } ${
                    isNight
                      ? "bg-[#122922] border-[#2C5E4F]"
                      : "bg-[#F3F6EE] border-[#214F40]/30"
                  }`}
                >
                  {activeRooms.map((room) => {
                    const isSelected = selectedRoom.id === room.id;
                    const Icon = roomIcons[room.id] || BedDouble;
                    return (
                      <motion.button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoom(room)}
                        animate={{ z: isSelected ? 18 : 4 }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                        style={{ transformStyle: "preserve-3d" }}
                        className={`relative rounded-xl border-2 p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-colors shadow-md ${getRoomSurface(
                          room.status,
                          isSelected
                        )}`}
                      >
                        <Icon className="w-4 h-4 mb-1 shrink-0" />
                        <span className="text-[10px] font-bold leading-tight">
                          {room.name.split(" (")[0]}
                        </span>
                        <span className="text-[8px] opacity-80 mt-0.5">
                          {room.area}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Clickable 3D Roof */}
                <AnimatePresence>
                  {showRoof && (
                    <motion.button
                      type="button"
                      onClick={() => setShowRoof(false)}
                      initial={{ z: 165, opacity: 0 }}
                      animate={{ z: 75, opacity: 0.98 }}
                      exit={{ z: 165, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 130, damping: 18 }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="absolute -inset-2 rounded-[20px] bg-gradient-to-br from-[#214F40] via-[#193D34] to-[#0F261F] border-2 border-[#D9EDAB]/60 shadow-2xl flex flex-col items-center justify-center text-white cursor-pointer"
                    >
                      <span className="font-cairo text-3xl font-extrabold text-[#D9EDAB] tracking-tight">
                        سَكَن
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 mt-1">
                        {layoutMode === "3br"
                          ? isAr
                            ? "وحدة 3 غرف"
                            : "3-Bedroom Unit"
                          : isAr
                          ? "وحدة غرفتين"
                          : "2-Bedroom Unit"}
                      </span>
                      <span className="mt-2 px-2.5 py-0.5 rounded-full bg-white/15 text-[9px] text-[#D9EDAB]">
                        {isAr ? "اضغط على السقف لفتحه" : "Click roof to open"}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              /* INSIDE SMOOTH GPU WALKTHROUGH */
              <motion.div
                key={`inside-${selectedRoom.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative w-full h-full bg-[#193D34] overflow-hidden"
              >
                <img
                  ref={imgRef}
                  src={roomPanoramas[selectedRoom.id] || roomPanoramas["room-1"]}
                  alt={selectedRoom.name}
                  draggable={false}
                  className="h-full w-[165%] max-w-none object-cover will-change-transform"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#193D34]/75 via-transparent to-[#193D34]/35" />

                <div
                  dir={isAr ? "rtl" : "ltr"}
                  className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none"
                >
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#193D34]/85 text-white text-xs font-bold border border-white/15">
                    {selectedRoom.name}
                  </span>

                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-[#193D34] text-[11px] font-bold">
                    <Move className="w-3.5 h-3.5 text-[#214F40]" />
                    {isAr ? "اسحب للتجول حولك" : "Drag to look around"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedRoom(nextRoom)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 hover:bg-[#D9EDAB] text-[#193D34] text-xs font-bold shadow-lg cursor-pointer transition"
                >
                  <span>
                    {isAr
                      ? `الانتقال إلى ${nextRoom.name.split(" (")[0]}`
                      : `Go to ${nextRoom.name.split(" (")[0]}`}
                  </span>
                  {isAr ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>

                <div
                  dir={isAr ? "rtl" : "ltr"}
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 flex-wrap"
                >
                  {activeRooms.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                        selectedRoom.id === room.id
                          ? "bg-[#D9EDAB] text-[#193D34] border-[#D9EDAB]"
                          : "bg-[#193D34]/80 text-white border-white/20 hover:bg-[#193D34]"
                      }`}
                    >
                      {room.name.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Floating Bar (Outside) */}
          {!isInside && (
            <div
              dir={isAr ? "rtl" : "ltr"}
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20"
            >
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border ${
                  isNight
                    ? "bg-[#193D34]/80 text-[#D9EDAB] border-white/15"
                    : "bg-white/90 text-[#214F40] border-[#DFE5DA]"
                }`}
              >
                <Move className="w-3.5 h-3.5" />
                {isAr ? "اسحب لتدوير المجسّم" : "Drag to rotate"}
              </span>

              <button
                type="button"
                onClick={handleEnterApartment}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D9EDAB] hover:bg-white text-[#193D34] text-xs font-bold shadow-md transition cursor-pointer"
              >
                <DoorOpen className="w-4 h-4" />
                {isAr ? "افتح الباب وادخل الشقة" : "Open Door & Walk Inside"}
              </button>
            </div>
          )}
        </div>

        {/* Selected Room Details */}
        <div className="lg:col-span-5 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRoom.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-[24px] bg-[#193D34] text-white p-6 space-y-3.5 shadow-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D9EDAB] text-[#193D34] text-[10px] font-bold uppercase">
                  <Sparkles className="w-3 h-3" />{" "}
                  {getStatusLabel(selectedRoom.status)}
                </span>
                <span className="text-xs font-bold text-[#D9EDAB]">
                  {selectedRoom.area}
                </span>
              </div>

              <h3 className="text-xl font-bold">{selectedRoom.name}</h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {selectedRoom.details}
              </p>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs text-white/65">
                  {isAr ? "الإيجار الشهري" : "Monthly Rate"}
                </span>
                <span className="text-base font-bold text-[#D9EDAB]">
                  {selectedRoom.price}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="grid grid-cols-2 gap-2">
            {activeRooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => setSelectedRoom(room)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-start transition cursor-pointer ${
                  selectedRoom.id === room.id
                    ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34]"
                    : "bg-[#FAFAF5] border-[#DFE5DA] text-[#68766F] hover:text-[#193D34]"
                }`}
              >
                {room.name.split(" (")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}