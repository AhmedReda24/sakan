import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Compass,
  MoveHorizontal,
  Pause,
  Play,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Tour360Modal({ property, onClose }) {
  const { isAr } = useLanguage();
  const [activeScene, setActiveScene] = useState(0);
  const [panX, setPanX] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const lastPanX = useRef(0);

  if (!property) return null;

  const title = isAr ? property.titleAr || property.title : property.title;

  const scenes = [
    {
      id: "main",
      label: isAr ? "الغرفة الرئيسية" : "Main Room",
      image: property.images[0],
    },
    {
      id: "study",
      label: isAr ? "منطقة المذاكرة" : "Study Area",
      image:
        property.images[1] ||
        "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80",
    },
    {
      id: "living",
      label: isAr ? "المساحة المشتركة" : "Living Space",
      image:
        property.images[2] ||
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
    },
  ];

  // Auto-rotate animation loop
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    let frameId;
    const step = () => {
      setPanX((prev) => prev - 0.35);
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [autoRotate, isDragging]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    setAutoRotate(false);
    dragStartX.current = e.clientX;
    lastPanX.current = panX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    setPanX(lastPanX.current + deltaX * 1.15);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const angle = Math.abs(Math.round(panX / 3) % 360);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      >
        <motion.div
          initial={{ scale: 0.94, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl h-[80vh] min-h-[480px] rounded-[28px] overflow-hidden bg-[#0B1612] border border-[#1F382F] shadow-2xl flex flex-col"
        >
          {/* Top Bar */}
          <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between gap-3 p-4 sm:p-5 bg-gradient-to-b from-black/75 via-black/40 to-transparent">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9EDAB] text-[#193D34] text-xs font-bold">
                <RotateCw className="w-3.5 h-3.5 animate-spin [animation-duration:8s]" />
                360°
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-white leading-tight">
                  {title}
                </h3>
                <p className="text-[11px] text-white/70 flex items-center gap-1">
                  <Compass className="w-3 h-3 text-[#D9EDAB]" />
                  {isAr ? `زاوية الرؤية: ${angle}°` : `View Angle: ${angle}°`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive 360 Panoramic Viewport */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative flex-1 w-full overflow-hidden select-none touch-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div
              style={{
                backgroundImage: `url(${scenes[activeScene].image})`,
                backgroundPosition: `${panX}px center`,
                backgroundSize: `${Math.round(180 * zoom)}% auto`,
                backgroundRepeat: "repeat-x",
              }}
              className="w-full h-full transition-[background-size] duration-300 ease-out"
            />

            {/* Subtle Drag Hint */}
            <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white/90 text-xs flex items-center gap-2">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#D9EDAB]" />
              <span>
                {isAr
                  ? "اسحب يميناً أو يساراً للاستكشاف"
                  : "Drag left or right to look around"}
              </span>
            </div>
          </div>

          {/* Bottom Controls: Room Switcher + Zoom + Auto-Rotate */}
          <div className="absolute bottom-0 inset-x-0 z-20 p-4 sm:p-5 bg-gradient-to-t from-black/80 via-black/45 to-transparent flex flex-wrap items-center justify-between gap-3">
            {/* Scene Switcher */}
            <div className="flex items-center gap-2 overflow-x-auto">
              {scenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => {
                    setActiveScene(idx);
                    setPanX(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    activeScene === idx
                      ? "bg-[#D9EDAB] text-[#193D34]"
                      : "bg-white/15 text-white hover:bg-white/25 backdrop-blur-md"
                  }`}
                >
                  {scene.label}
                </button>
              ))}
            </div>

            {/* Zoom & Auto-rotate */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-medium transition cursor-pointer"
              >
                {autoRotate ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#D9EDAB]" />
                    <span>{isAr ? "إيقاف" : "Pause"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#D9EDAB]" />
                    <span>{isAr ? "دوران" : "Auto"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, +(z - 0.2).toFixed(1)))}
                aria-label="Zoom out"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white flex items-center justify-center transition cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(1)))
                }
                aria-label="Zoom in"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white flex items-center justify-center transition cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}