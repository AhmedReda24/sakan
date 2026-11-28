import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Grid,
  Compass,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PropertyGallery360({ images, panoramaImage, title }) {
  const { isAr } = useLanguage();
  const [viewMode, setViewMode] = useState("photos"); // "photos" | "360"
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // 360 Interactive Drag-to-Look State
  const [panX, setPanX] = useState(50); // 0% to 100%
  const isDragging = useRef(false);
  const lastX = useRef(0);

  const handlePointerDown = (e) => {
    isDragging.current = true;
    lastX.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const delta = e.clientX - lastX.current;
    lastX.current = e.clientX;
    setPanX((prev) => Math.max(0, Math.min(100, prev - delta * 0.18)));
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const nextPhoto = () =>
    setLightboxIndex((prev) => (prev + 1) % images.length);
  const prevPhoto = () =>
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative">
      {/* Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="inline-flex items-center p-1 rounded-full bg-white border border-[#DFE5DA] shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode("photos")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              viewMode === "photos"
                ? "bg-[#214F40] text-white shadow-sm"
                : "text-[#68766F] hover:text-[#193D34]"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            {isAr ? `الصور (${images.length})` : `Photos (${images.length})`}
          </button>
          <button
            type="button"
            onClick={() => setViewMode("360")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              viewMode === "360"
                ? "bg-[#214F40] text-white shadow-sm"
                : "text-[#68766F] hover:text-[#193D34]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            {isAr ? "جولة افتراضية 360°" : "360° Virtual Tour"}
            <span className="ms-1 px-1.5 py-0.5 rounded-full bg-[#D9EDAB] text-[#193D34] text-[9px] font-bold uppercase">
              {isAr ? "مباشر" : "Live"}
            </span>
          </button>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#68766F]">
          <Sparkles className="w-3.5 h-3.5 text-[#214F40]" />
          {isAr
            ? "صور موثقة على أرض الواقع — فريق الإسماعيلية"
            : "Verified on-site photos — Ismailia Team"}
        </span>
      </div>

      {/* Main Viewer Area */}
      <AnimatePresence mode="wait">
        {viewMode === "photos" ? (
          <motion.div
            key="photos-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 h-[380px] sm:h-[460px] rounded-[28px] overflow-hidden"
          >
            {/* Large Left Image */}
            <div
              onClick={() => setLightboxIndex(0)}
              className="md:col-span-7 relative h-full min-h-0 overflow-hidden group cursor-pointer"
            >
              <img
                src={images[0]?.url}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-4 start-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-[#193D34] opacity-0 group-hover:opacity-100 transition-opacity">
                {images[0]?.caption}
              </span>
            </div>

            {/* Right 2x2 Grid */}
            <div className="hidden md:grid md:col-span-5 grid-cols-2 grid-rows-2 gap-3 h-full min-h-0">
              {images.slice(1, 5).map((img, i) => (
                <div
                  key={img.url}
                  onClick={() => setLightboxIndex(i + 1)}
                  className="relative h-full min-h-0 overflow-hidden group cursor-pointer"
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />

                  {/* View All Photos Button on Last Tile */}
                  {i === 3 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(0);
                      }}
                      className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-[#193D34] text-xs font-bold shadow-lg transition cursor-pointer z-10"
                    >
                      <Grid className="w-3.5 h-3.5" />
                      {isAr ? "عرض كل الصور" : "View all photos"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* Interactive 360° Panoramic Drag Viewer */
          <motion.div
            key="360-tour"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative h-[380px] sm:h-[460px] rounded-[28px] overflow-hidden border border-[#DFE5DA] shadow-xl select-none cursor-grab active:cursor-grabbing bg-[#193D34]"
          >
            <div
              className="w-full h-full bg-cover bg-no-repeat transition-[background-position] duration-75"
              style={{
                backgroundImage: `url(${panoramaImage})`,
                backgroundSize: "190% auto",
                backgroundPosition: `${panX}% 50%`,
              }}
            />

            {/* Top HUD */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#193D34]/85 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
                <Compass className="w-4 h-4 text-[#D9EDAB] animate-spin [animation-duration:8s]" />
                {isAr
                  ? `عرض الغرفة التفاعلي 360° — ${Math.round(panX * 3.6)}°`
                  : `360° Interactive Room View — ${Math.round(panX * 3.6)}°`}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 text-[#193D34] text-xs font-bold shadow-md">
                <MoveHorizontal className="w-4 h-4 text-[#214F40]" />
                {isAr
                  ? "اسحب يميناً أو يساراً للتجول حولك"
                  : "Drag left or right to look around"}
              </span>
            </div>

            {/* Bottom Angle Slider */}
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] max-w-md rounded-full bg-[#193D34]/85 backdrop-blur-md border border-white/20 px-5 py-2.5 flex items-center gap-3"
            >
              <span className="text-[11px] font-bold text-[#D9EDAB] whitespace-nowrap">
                {isAr ? "تحريك" : "PAN"}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={panX}
                onChange={(e) => setPanX(Number(e.target.value))}
                className="w-full h-1.5 bg-white/25 rounded-lg appearance-none cursor-pointer accent-[#D9EDAB]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#193D34]/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 end-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex items-center justify-center"
            >
              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-2 sm:-left-14 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="w-full text-center">
                <img
                  src={images[lightboxIndex].url}
                  alt={images[lightboxIndex].caption}
                  className="max-h-[75vh] mx-auto rounded-2xl object-contain shadow-2xl"
                />
                <p className="text-white text-sm font-medium mt-4">
                  {images[lightboxIndex].caption}{" "}
                  <span className="text-[#D9EDAB] ms-2">
                    ({lightboxIndex + 1} / {images.length})
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-2 sm:-right-14 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}