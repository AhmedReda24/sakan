import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Ticket,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const studentTopicsEn = [
  "Finding a student home",
  "Booking a viewing or 360° tour",
  "AI roommate matching",
  "Contract & zero-broker policy",
];

const studentTopicsAr = [
  "البحث عن سكن طلابي",
  "حجز معاينة أو جولة 360°",
  "مطابقة الزملاء بالذكاء الاصطناعي",
  "العقد وسياسة 0% عمولة سماسرة",
];

const homeownerTopicsEn = [
  "Listing my apartment or room",
  "Scheduling free 360° photography",
  "Student verification process",
  "Rent & lease management",
];

const homeownerTopicsAr = [
  "إضافة شقتي أو غرفتي على سَكَن",
  "حجز تصوير 360° مجاني",
  "إجراءات توثيق الطلاب",
  "إدارة الإيجار والعقود",
];

export default function ContactHeroAndForm3D() {
  const { isAr } = useLanguage();
  const [role, setRole] = useState("student");

  const topics =
    role === "student"
      ? isAr
        ? studentTopicsAr
        : studentTopicsEn
      : isAr
      ? homeownerTopicsAr
      : homeownerTopicsEn;

  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [ticketId, setTicketId] = useState(null);

  useEffect(() => {
    setTopic(topics[0]);
  }, [isAr, role]);

  // 3D Parallax for Hero
  const heroX = useMotionValue(0);
  const heroY = useMotionValue(0);
  const smoothHeroX = useSpring(heroX, { stiffness: 120, damping: 20 });
  const smoothHeroY = useSpring(heroY, { stiffness: 120, damping: 20 });
  const cardLeftX = useTransform(smoothHeroX, [-0.5, 0.5], [-22, 22]);
  const cardLeftY = useTransform(smoothHeroY, [-0.5, 0.5], [-16, 16]);
  const cardRightX = useTransform(smoothHeroX, [-0.5, 0.5], [24, -24]);
  const cardRightY = useTransform(smoothHeroY, [-0.5, 0.5], [18, -18]);

  // 3D Tilt for Dark Contact Card
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const smoothCardX = useSpring(cardX, { stiffness: 160, damping: 20 });
  const smoothCardY = useSpring(cardY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothCardY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothCardX, [-0.5, 0.5], [-6, 6]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@sakan.eg");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomId = `SKN-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(randomId);
  };

  const resetForm = () => {
    setTicketId(null);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      {/* 3D Perspective Hero */}
      <section
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          heroX.set((e.clientX - rect.left) / rect.width - 0.5);
          heroY.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        className="relative pt-32 pb-16 px-4 sm:px-6 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[#D9EDAB]/35 blur-[100px]" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Floating 3D Status Card — Start */}
          <motion.div
            style={{ x: cardLeftX, y: cardLeftY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:flex items-center gap-3 absolute -start-20 top-8 bg-white/90 backdrop-blur-md border border-[#DFE5DA] px-4 py-3 rounded-2xl shadow-[0_14px_34px_rgba(25,61,52,0.09)]"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </span>
            <div className="text-start">
              <p className="text-xs font-bold text-[#193D34]">
                {isAr ? "فريق الإسماعيلية متاح الآن" : "Ismailia Team Online"}
              </p>
              <p className="text-[11px] text-[#68766F]">
                {isAr ? "متوسط الرد أقل من 15 دقيقة" : "Avg. reply under 15 mins"}
              </p>
            </div>
          </motion.div>

          {/* Floating 3D Office Card — End */}
          <motion.div
            style={{ x: cardRightX, y: cardRightY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:flex items-center gap-3 absolute -end-20 bottom-2 bg-[#193D34] text-white border border-white/15 px-4 py-3 rounded-2xl shadow-[0_14px_34px_rgba(25,61,52,0.18)]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#D9EDAB] text-[#193D34] flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-start">
              <p className="text-xs font-bold">
                {isAr ? "مكتب دعم الطلاب" : "Campus Support Hub"}
              </p>
              <p className="text-[11px] text-white/75">
                {isAr ? "الشيخ زايد، الإسماعيلية" : "El-Sheikh Zayed, Ismailia"}
              </p>
            </div>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EAF0DF] border border-[#DFE5DA] text-[11px] font-bold uppercase tracking-[0.15em] text-[#214F40] mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isAr ? "مساعدة بسيطة لبداية مستقرة" : "A little help settling in"}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[#193D34] leading-[1.15] tracking-tight mb-5"
          >
            {isAr ? (
              <>
                مدينة جديدة وألف سؤال؟
                <br />
                <span className="text-[#214F40]">خلّينا نتكلم.</span>
              </>
            ) : (
              <>
                New city. A thousand
                <br />
                questions. <span className="text-[#214F40]">Let&apos;s talk.</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="max-w-xl mx-auto text-sm sm:text-base text-[#68766F] leading-relaxed"
          >
            {isAr
              ? "من أول ما تدور على غرفتك جنب جامعة قناة السويس لحد ما تفتح باب شقتك للطلبة، شوية توجيه بسيط بيخلي المكان الجديد يحسسك إنه بيتك."
              : "From finding your first room near Suez Canal University to opening your door to students, a little guidance can make a new place feel like home."}
          </motion.p>
        </div>
      </section>

      {/* Main 2-Column Contact Card & Smart Form */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Start: 3D Interactive Dark Emerald Info Card */}
          <div className="lg:col-span-5" style={{ perspective: 1100 }}>
            <motion.div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                cardX.set((e.clientX - rect.left) / rect.width - 0.5);
                cardY.set((e.clientY - rect.top) / rect.height - 0.5);
              }}
              onMouseLeave={() => {
                cardX.set(0);
                cardY.set(0);
              }}
              style={{ rotateX, rotateY }}
              className="h-full rounded-[30px] bg-gradient-to-br from-[#214F40] via-[#193D34] to-[#122D26] text-white p-8 sm:p-10 shadow-[0_24px_60px_rgba(25,61,52,0.22)] border border-white/10 flex flex-col justify-between gap-8 transform-gpu"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9EDAB]">
                  {isAr ? "خلّينا نخليه زي بيتك" : "Let's make it feel like home"}
                </span>
                <h2 className="text-3xl font-semibold leading-tight mt-3 mb-3">
                  {isAr ? (
                    <>
                      سؤال حقيقي.
                      <br />
                      وحوار حقيقي.
                    </>
                  ) : (
                    <>
                      A real question.
                      <br />A real conversation.
                    </>
                  )}
                </h2>
                <p className="text-sm text-white/75 leading-relaxed">
                  {isAr
                    ? "مش عارف تبدأ منين؟ احكيلنا اللي في بالك، مش لازم تكون مرتّب كل حاجة من الأول."
                    : "Not sure where to start? Tell us what's on your mind. You don't have to have it all figured out."}
                </p>

                {/* Direct Email with One-Click Copy */}
                <div className="mt-8 pt-7 border-t border-white/15">
                  <p className="text-xs text-white/65 mb-2">
                    {isAr ? "تفضل تراسلنا مباشرة؟" : "Prefer to write directly?"}
                  </p>
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 border border-white/15 px-4 py-3">
                    <a
                      href="mailto:hello@sakan.eg"
                      dir="ltr"
                      className="text-base sm:text-lg font-bold text-white hover:text-[#D9EDAB] transition"
                    >
                      hello@sakan.eg
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#D9EDAB] text-[#193D34] text-[11px] font-bold cursor-pointer hover:opacity-90 transition"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          {isAr ? "تم النسخ" : "Copied"}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          {isAr ? "نسخ" : "Copy"}
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-[11px] text-white/60 mt-2">
                    {isAr
                      ? "توجيه بسيط بيخلي المكان الجديد أقرب ليك."
                      : "A little guidance can make a new place feel closer."}
                  </p>
                </div>
              </div>

              {/* Quick Channels & Ismailia Office */}
              <div className="space-y-4 pt-6 border-t border-white/15">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="tel:+201000000000"
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D9EDAB]" />
                    {isAr ? "اتصال مباشر" : "Call Support"}
                  </a>
                  <a
                    href="https://wa.me/201000000000"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#D9EDAB]" />
                    {isAr ? "واتساب" : "WhatsApp"}
                  </a>
                </div>

                <div className="rounded-2xl bg-black/20 border border-white/10 p-4 space-y-1.5 text-xs text-white/80">
                  <p className="font-bold text-[#D9EDAB] text-[10px] uppercase tracking-wider">
                    {isAr ? "للطلاب والملاك" : "For students & homeowners"}
                  </p>
                  <p className="font-semibold text-white">
                    {isAr
                      ? "بتدور على سكنك؟ أو عندك شقة عاوز تأجرها لطلبة؟"
                      : "Looking for your place? Making room for someone new?"}
                  </p>
                  <p className="text-white/65 flex items-center gap-1.5 pt-1">
                    <Clock className="w-3.5 h-3.5 text-[#D9EDAB]" />
                    {isAr
                      ? "يومياً 9:00 ص – 10:00 م (بتوقيت الإسماعيلية)"
                      : "Daily 9:00 AM – 10:00 PM (Ismailia Time)"}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* End: White Form Card / 3D Support Ticket Flip */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-[30px] bg-white border border-[#DFE5DA] p-7 sm:p-10 shadow-[0_14px_40px_rgba(25,61,52,0.06)]">
              <AnimatePresence mode="wait">
                {ticketId ? (
                  /* 3D Generated Support Ticket */
                  <motion.div
                    key="ticket-success"
                    initial={{ opacity: 0, rotateY: -20, scale: 0.95 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45 }}
                    className="h-full flex flex-col items-center justify-center text-center py-8 space-y-5"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#D9EDAB] text-[#193D34] flex items-center justify-center shadow-md">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAF0DF] text-[#214F40] text-xs font-bold mb-3">
                        <Ticket className="w-3.5 h-3.5" />
                        {isAr ? `تذكرة رقم #${ticketId}` : `Ticket #${ticketId}`}
                      </span>
                      <h3 className="text-2xl font-bold text-[#193D34]">
                        {isAr
                          ? `وصلتنا رسالتك يا ${name || "صديقي"}!`
                          : `We've got your message, ${name || "friend"}!`}
                      </h3>
                      <p className="text-sm text-[#68766F] max-w-md mx-auto mt-2">
                        {isAr ? (
                          <>
                            فريقنا في الإسماعيلية بيراجع استفسارك بخصوص{" "}
                            <strong className="text-[#193D34]">{topic}</strong>{" "}
                            وهيرد عليك على <strong>{email}</strong> خلال دقائق.
                          </>
                        ) : (
                          <>
                            Our Ismailia team is reviewing your inquiry about{" "}
                            <strong className="text-[#193D34]">{topic}</strong>{" "}
                            and will reply to <strong>{email}</strong> shortly.
                          </>
                        )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-xs font-bold transition cursor-pointer"
                    >
                      {isAr ? "إرسال رسالة أخرى" : "Send another message"}
                    </button>
                  </motion.div>
                ) : (
                  /* Contact Form */
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h2 className="text-2xl font-semibold text-[#193D34] mb-1">
                      {isAr ? "كيف يمكننا مساعدتك؟" : "How can we help?"}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#68766F] mb-6">
                      {isAr
                        ? "احكيلنا شوية عنك. الحقول اللي عليها * مطلوبة."
                        : "Tell us a little about yourself. Fields marked * are required."}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Role Selector Pills */}
                      <div>
                        <label className="block text-xs font-semibold text-[#193D34] mb-2">
                          {isAr ? "أنا..." : "I'm a..."}
                        </label>
                        <div className="inline-flex p-1 rounded-full bg-[#FAFAF5] border border-[#DFE5DA]">
                          <button
                            type="button"
                            onClick={() => setRole("student")}
                            className={`px-6 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                              role === "student"
                                ? "bg-[#EAF0DF] text-[#193D34] border border-[#214F40]/40 shadow-xs"
                                : "text-[#68766F] hover:text-[#193D34]"
                            }`}
                          >
                            {isAr ? "طالب" : "Student"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setRole("homeowner")}
                            className={`px-6 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                              role === "homeowner"
                                ? "bg-[#EAF0DF] text-[#193D34] border border-[#214F40]/40 shadow-xs"
                                : "text-[#68766F] hover:text-[#193D34]"
                            }`}
                          >
                            {isAr ? "مالك عقار" : "Homeowner"}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                            {isAr ? "الاسم *" : "Your name *"}
                          </label>
                          <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={isAr ? "مثال: نور أحمد" : "e.g. Nour Ahmed"}
                            className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                            {isAr ? "البريد الإلكتروني *" : "Email address *"}
                          </label>
                          <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@university.edu.eg"
                            className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                          {isAr ? "أتواصل بخصوص *" : "I'm reaching out about *"}
                        </label>
                        <select
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                        >
                          {topics.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                          {isAr ? "رسالتك *" : "Your message *"}
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={
                            isAr
                              ? "احكيلنا محتاج مساعدة في إيه..."
                              : "Tell us what you need a little help with..."
                          }
                          className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40] resize-none"
                        />
                        <p className="text-[11px] text-[#68766F] mt-1.5">
                          {isAr
                            ? "يرجى عدم كتابة كلمات مرور أو بيانات بطاقات بنكية."
                            : "Please don't include passwords or payment details."}
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#214F40] hover:bg-[#193D34] text-white font-semibold text-sm py-3.5 shadow-md transition cursor-pointer"
                      >
                        <span>{isAr ? "إرسال الرسالة" : "Send message"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.button>

                      <p className="text-[11px] text-center text-[#68766F]">
                        {isAr
                          ? "بإرسال الرسالة، فإنك توافق على سياسة الخصوصية الخاصة بنا."
                          : "By sending, you agree to our Privacy Policy."}
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}