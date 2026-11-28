import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ShieldCheck,
  Camera,
  Share2,
  Edit3,
  Star,
  X,
  QrCode,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ProfileHeroAndPass3D({
  user,
  onUpdateUser,
  savedCount,
}) {
  const { isAr } = useLanguage();
  const [showPassModal, setShowPassModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    phone: user.phone,
    university: user.university,
  });

  // 3D Tilt for Holographic Student Pass
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    onUpdateUser({ ...user, ...editForm });
    setShowEditModal(false);
  };

  return (
    <>
      {/* Top Profile Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[30px] bg-gradient-to-r from-[#EAF0DF] via-[#F2F4EA] to-[#F7F1E5] border border-[#DFE5DA] p-6 sm:p-8 shadow-[0_12px_32px_rgba(25,61,52,0.05)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        {/* Left: Avatar + Name + Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative shrink-0">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
            />
            <button
              type="button"
              onClick={() => setShowEditModal(true)}
              title={isAr ? "تحديث الصورة" : "Update profile"}
              className="absolute bottom-0 end-0 w-8 h-8 rounded-full bg-white border border-[#DFE5DA] text-[#193D34] hover:bg-[#214F40] hover:text-white flex items-center justify-center shadow-sm transition cursor-pointer"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#193D34] tracking-tight">
                {user.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#214F40] border border-[#DFE5DA] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isAr ? "طالب موثق" : "Verified Student"}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#68766F] mt-1">
              {isAr
                ? `طالب في ${user.university} • انضم في ${user.joined}`
                : `Student at ${user.university} • Joined ${user.joined}`}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => setShowPassModal(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-xs font-semibold shadow-sm transition cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                {isAr ? "مشاركة بطاقة الـ 3D" : "Share 3D Pass"}
              </button>
              <button
                type="button"
                onClick={() => setShowEditModal(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/90 hover:bg-white border border-[#DFE5DA] text-[#193D34] text-xs font-semibold transition cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {isAr ? "تعديل الحساب" : "Edit profile"}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Quick Stats */}
        <div className="flex items-center gap-6 sm:gap-10 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#DFE5DA]/80">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#193D34]">2</p>
            <p className="text-xs text-[#68766F]">
              {isAr ? "حجوزات نشطة" : "Active bookings"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#193D34]">{savedCount}</p>
            <p className="text-xs text-[#68766F]">
              {isAr ? "شقق محفوظة" : "Saved homes"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#193D34] flex items-center justify-center gap-1">
              4.9
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </p>
            <p className="text-xs text-[#68766F]">
              {isAr ? "تقييم المستأجر" : "Tenant rating"}
            </p>
          </div>
        </div>
      </motion.div>

      {/* 3D Holographic Student Pass Modal */}
      <AnimatePresence>
        {showPassModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPassModal(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ perspective: 1100 }}
              className="w-full max-w-sm"
            >
              <motion.div
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  x.set((e.clientX - rect.left) / rect.width - 0.5);
                  y.set((e.clientY - rect.top) / rect.height - 0.5);
                }}
                onMouseLeave={() => {
                  x.set(0);
                  y.set(0);
                }}
                style={{ rotateX, rotateY }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative rounded-[28px] bg-gradient-to-br from-[#214F40] via-[#193D34] to-[#0E241E] text-white p-6 border-2 border-[#D9EDAB]/50 shadow-2xl transform-gpu overflow-hidden"
              >
                <div className="pointer-events-none absolute -top-20 -end-20 w-48 h-48 rounded-full bg-[#D9EDAB]/25 blur-3xl" />

                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#D9EDAB]">
                    <Sparkles className="w-3.5 h-3.5" />
                    {isAr ? "بطاقة سَكَن الـ 3D" : "Sakan 3D Tenant Pass"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPassModal(false)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D9EDAB]"
                  />
                  <div>
                    <h3 className="text-lg font-bold">{user.name}</h3>
                    <p className="text-xs text-[#D9EDAB]">{user.university}</p>
                    <p className="text-[11px] text-white/70 mt-0.5">
                      {isAr ? `الرقم الجامعي: ${user.studentId}` : `ID: ${user.studentId}`}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/65">
                      {isAr ? "درجة الموثوقية" : "Trust Score"}
                    </p>
                    <p className="text-lg font-bold text-[#D9EDAB]">
                      {isAr ? "4.9 ★ موثق" : "4.9 ★ Verified"}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white text-[#193D34] flex items-center justify-center">
                    <QrCode className="w-8 h-8" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full py-3 rounded-full bg-[#D9EDAB] text-[#193D34] text-xs font-bold flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      {isAr ? "تم نسخ رابط الحساب!" : "Profile Link Copied!"}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {isAr ? "نسخ رابط الحساب الموثق" : "Copy Verified Profile Link"}
                    </>
                  )}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowEditModal(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[26px] bg-white border border-[#DFE5DA] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-[#193D34]">
                  {isAr ? "تعديل البيانات الشخصية" : "Edit Profile"}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="p-1.5 rounded-full bg-[#FAFAF5] hover:bg-[#EAF0DF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#193D34] mb-1">
                    {isAr ? "الاسم الكامل" : "Full Name"}
                  </label>
                  <input
                    required
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#193D34] mb-1">
                    {isAr ? "رقم الهاتف" : "Phone Number"}
                  </label>
                  <input
                    required
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#193D34] mb-1">
                    {isAr ? "الجامعة" : "University"}
                  </label>
                  <input
                    required
                    type="text"
                    value={editForm.university}
                    onChange={(e) =>
                      setEditForm({ ...editForm, university: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-xs font-bold transition cursor-pointer"
                >
                  {isAr ? "حفظ التعديلات" : "Save Changes"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}