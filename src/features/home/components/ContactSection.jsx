import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { isAr } = useLanguage();
  const [role, setRole] = useState("student");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="bg-[#214F40] text-white py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side */}
        <div className="lg:col-span-5">
          <div className="w-8 h-0.5 bg-[#D9EDAB] mb-5" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9EDAB]">
            {isAr ? "هنا من أجل بدايتك الجديدة" : "Here for your next chapter"}
          </span>

          <h2 className="text-4xl sm:text-5xl font-semibold leading-[1.12] tracking-tight mt-3 mb-5">
            {isAr ? (
              <>
                مدينة جديدة.
                <br />
                ألف سؤال.
                <br />
                دعنا نتحدث.
              </>
            ) : (
              <>
                New city.
                <br />A thousand questions.
                <br />
                Let&apos;s talk.
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
            {isAr
              ? "سواء كنت تبحث عن أول سكن طلابي لك أو تفتح باب شقتك لطلاب الجامعات، يسعدنا وجودك معنا."
              : "Whether you're finding your first student home or opening your door to university students, we're glad you're here."}
          </p>

          <div className="mb-7">
            <a
              href="mailto:hello@sakan.eg"
              className="text-lg font-semibold text-white hover:text-[#D9EDAB] transition-colors"
            >
              hello@sakan.eg
            </a>
            <p className="text-xs text-white/60 mt-1">
              {isAr
                ? "قليل من التوجيه يجعل المكان الجديد أقرب إلى قلبك."
                : "A little guidance can make a new place feel closer."}
            </p>
          </div>

          {/* Role Toggle Pills */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setRole("student")}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                role === "student"
                  ? "bg-[#D9EDAB] text-[#193D34]"
                  : "border border-white/25 text-white hover:bg-white/10"
              }`}
            >
              {isAr ? "أنا طالب" : "I'm a student"}
            </button>
            <button
              type="button"
              onClick={() => setRole("homeowner")}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                role === "homeowner"
                  ? "bg-[#D9EDAB] text-[#193D34]"
                  : "border border-white/25 text-white hover:bg-white/10"
              }`}
            >
              {isAr ? "أنا مالك عقار" : "I'm a homeowner"}
            </button>
          </div>
        </div>

        {/* Right Side: White Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-[28px] bg-[#FAFAF5] text-[#193D34] p-6 sm:p-10 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-1">
              {isAr ? "كيف يمكننا مساعدتك؟" : "How can we help?"}
            </h3>
            <p className="text-xs sm:text-sm text-[#68766F] mb-6">
              {isAr
                ? "أخبرنا قليلاً عما تبحث عنه."
                : "Tell us a little about what you're looking for."}
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#D9EDAB] text-[#193D34] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold">
                  {isAr ? "تم إرسال رسالتك!" : "Message sent!"}
                </h4>
                <p className="text-sm text-[#68766F]">
                  {isAr
                    ? "سيتواصل معك فريقنا خلال 24 ساعة."
                    : "Our team will get back to you within 24 hours."}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {isAr ? "اسمك" : "Your name"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder={isAr ? "مثال: محمد أحمد" : "e.g. Mohamed Ahmed"}
                      className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      {isAr ? "البريد الإلكتروني" : "Email address"}
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="you@university.edu.eg"
                      className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {isAr ? "أتواصل بخصوص" : "I'm reaching out about"}
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                  >
                    <option value="student">
                      {isAr ? "البحث عن سكن طلابي" : "Finding a student home"}
                    </option>
                    <option value="homeowner">
                      {isAr ? "عرض شقتي للإيجار" : "Listing my property"}
                    </option>
                    <option value="support">
                      {isAr
                        ? "الدعم العام والشراكات"
                        : "General support & partnership"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {isAr ? "رسالتك" : "Your message"}
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={
                      isAr
                        ? "مدينة جديدة، سؤال، أو مساعدة بسيطة للبدء..."
                        : "A new city, a question, or a little help getting started..."
                    }
                    className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40] resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#214F40] hover:bg-[#193D34] text-white font-semibold text-sm py-3.5 transition-colors cursor-pointer"
                >
                  <span>{isAr ? "إرسال الرسالة" : "Send message"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>

                <p className="text-[11px] text-[#68766F]">
                  {isAr
                    ? "بإرسالك، فإنك توافق على سياسة الخصوصية الخاصة بنا."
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