import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Calendar,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeownerEnquiry3D() {
  const { isAr } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    location: "",
    spaceType: isAr ? "غرفة خاصة" : "Private room",
    availability: isAr ? "سبتمبر 2026" : "September 2026",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Subtle 3D Tilt for Live Preview Card
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  const spaceOptions = isAr
    ? ["غرفة خاصة", "غرفة مشتركة", "شقة كاملة (2–3 غرف)", "ستوديو قرب الجامعة"]
    : [
        "Private room",
        "Shared room",
        "Whole apartment (2–3 rooms)",
        "Studio near campus",
      ];

  const availabilityOptions = isAr
    ? ["متاح فوراً", "سبتمبر 2026", "الترم القادم (فبراير 2027)"]
    : ["Available immediately", "September 2026", "Next Semester (Feb 2027)"];

  return (
    <section
      id="owner-enquiry"
      className="bg-[#214F40] text-white py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Start: Pitch + Live 3D Listing Preview Card */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D9EDAB]">
              {isAr ? "اصنع مساحة لبداية جديدة" : "Make room for a new chapter"}
            </span>
            <h2 className="text-4xl sm:text-5xl font-semibold leading-[1.15] tracking-tight mt-3 mb-4">
              {isAr
                ? "السكن المميز يبدأ بمحادثة بسيطة."
                : "Good homes start with a conversation."}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {isAr
                ? "احكيلنا شوية عن شقتك، وشاهد معاينة إعلانك الـ 3D تتحدث لحظياً وأنت بتكتب."
                : "Tell us a little about your space. Watch your live 3D listing preview update as you type."}
            </p>
          </div>

          {/* Live 3D Preview Card */}
          <div style={{ perspective: 1000 }}>
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => {
                x.set(0);
                y.set(0);
              }}
              style={{ rotateX, rotateY }}
              className="rounded-[24px] bg-white/10 backdrop-blur-md border border-white/20 p-5 shadow-2xl transform-gpu"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9EDAB] text-[#193D34] text-[10px] font-bold uppercase">
                  <Sparkles className="w-3 h-3" />
                  {isAr ? "معاينة حية للطلاب" : "Live Student Preview"}
                </span>
                <span className="text-xs font-semibold text-white/80">
                  {form.spaceType}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">
                {form.name
                  ? isAr
                    ? `سكن ${form.name} الطلابي`
                    : `${form.name}'s Student Home`
                  : isAr
                  ? "سكنك الطلابي الموثق"
                  : "Your Verified Student Home"}
              </h3>

              <p className="text-xs text-[#D9EDAB] flex items-center gap-1.5 mt-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {form.location ||
                  (isAr ? "الشيخ زايد، الإسماعيلية" : "El-Sheikh Zayed, Ismailia")}
              </p>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/15 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D9EDAB]" />
                  {form.availability}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#D9EDAB]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {isAr ? "موثق من سَكَن" : "Sakan Verified"}
                </span>
              </div>
            </motion.div>
          </div>

          <p className="text-xs text-white/70">
            {isAr ? "تفضل التواصل بالبريد؟ " : "Prefer to email? "}
            <a
              href="mailto:hello@sakan.eg"
              dir="ltr"
              className="text-[#D9EDAB] font-semibold hover:underline"
            >
              hello@sakan.eg
            </a>
          </p>
        </div>

        {/* End: White Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-[28px] bg-[#FAFAF5] text-[#193D34] p-6 sm:p-10 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-1">
              {isAr ? "خلّينا نتعرف على شقتك." : "Let's get to know your home."}
            </h3>
            <p className="text-xs sm:text-sm text-[#68766F] mb-6">
              {isAr
                ? "بعض التفاصيل البسيطة لنبدأ. الحقول اللي عليها * مطلوبة."
                : "A few details to get the conversation started. * Required"}
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-14 text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full bg-[#D9EDAB] text-[#193D34] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold">
                  {isAr ? "تم استلام طلبك بنجاح!" : "Enquiry Received!"}
                </h4>
                <p className="text-sm text-[#68766F] max-w-sm mx-auto">
                  {isAr
                    ? "سيتواصل معك فريق التوثيق في الإسماعيلية خلال 24 ساعة لتحديد موعد التصوير المجاني 360°."
                    : "Our Ismailia verification team will contact you within 24 hours to schedule your free 360° photo shoot."}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {isAr ? "الاسم *" : "Your name *"}
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder={isAr ? "مثال: م. طارق أحمد" : "e.g. Eng. Tarek Ahmed"}
                      className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {isAr ? "البريد الإلكتروني *" : "Email address *"}
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {isAr ? "موقع العقار *" : "Property location *"}
                  </label>
                  <input
                    required
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder={
                      isAr
                        ? "مثال: شارع شبين، الشيخ زايد، الإسماعيلية"
                        : "e.g. Shebeen Street, El-Sheikh Zayed, Ismailia"
                    }
                    className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {isAr ? "نوع السكن المعروض *" : "Space you'd like to list *"}
                    </label>
                    <select
                      value={form.spaceType}
                      onChange={(e) =>
                        setForm({ ...form, spaceType: e.target.value })
                      }
                      className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    >
                      {spaceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {isAr ? "موعد الإتاحة" : "Availability"}
                    </label>
                    <select
                      value={form.availability}
                      onChange={(e) =>
                        setForm({ ...form, availability: e.target.value })
                      }
                      className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    >
                      {availabilityOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {isAr ? "أي تفاصيل إضافية؟" : "Anything else we should know?"}
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder={
                      isAr
                        ? "احكيلنا عن الشقة، المرافق، أو قواعد السكن المفضلة..."
                        : "Tell us a little about your space, amenities, or preferred student rules..."
                    }
                    className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40] resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#214F40] hover:bg-[#193D34] text-white font-semibold text-sm py-3.5 shadow-md transition cursor-pointer"
                >
                  <span>{isAr ? "إرسال الطلب" : "Send enquiry"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>

                <p className="text-[11px] text-center text-[#68766F]">
                  {isAr
                    ? "بإرسال الطلب، فإنك توافق على سياسة الخصوصية الخاصة بنا."
                    : "By sending, you agree to our Privacy Policy."}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}