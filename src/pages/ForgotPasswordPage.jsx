import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { KeyRound, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Logo, Footer } from "@/components/shared";
import { useLanguage } from "@/context/LanguageContext";

export default function ForgotPasswordPage() {
  const { isAr } = useLanguage();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (!sent || countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [sent, countdown]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setCountdown(60);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] text-[#193D34] flex flex-col justify-between">
      <header className="max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <Logo />
        <Link
          to="/login"
          className="text-xs font-semibold text-[#214F40] hover:underline"
        >
          {isAr ? "العودة لتسجيل الدخول" : "Back to sign in"}
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-[28px] bg-white border border-[#DFE5DA] p-8 sm:p-10 shadow-[0_14px_40px_rgba(25,61,52,0.06)] text-center"
        >
          <div className="w-12 h-12 rounded-full bg-[#EAF0DF] text-[#214F40] flex items-center justify-center mx-auto mb-5">
            {sent ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <KeyRound className="w-5 h-5" />
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-[#193D34]">
            {sent
              ? isAr
                ? "تحقق من بريدك"
                : "Check your inbox"
              : isAr
              ? "نسيت كلمة المرور؟"
              : "Forgot your password?"}
          </h1>
          <p className="text-xs sm:text-sm text-[#68766F] mt-2 mb-7 leading-relaxed">
            {sent
              ? isAr
                ? `أرسلنا رابط إعادة تعيين كلمة المرور إلى ${email}.`
                : `We sent a password reset link to ${email}.`
              : isAr
              ? "لا تقلق. أدخل بريدك الجامعي وسنرسل لك رابطاً لإعادة تعيينها."
              : "No worries. Enter your university email and we'll send you a link to reset it."}
          </p>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-start">
              <div>
                <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
                  {isAr ? "البريد الجامعي" : "University email"}
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu.eg"
                  className="w-full rounded-xl bg-[#FAFAF5] border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-md transition cursor-pointer"
              >
                {isAr ? "إرسال رابط الاستعادة" : "Send reset link"}
              </motion.button>
            </form>
          ) : (
            <button
              type="button"
              disabled={countdown > 0}
              onClick={() => setCountdown(60)}
              className={`w-full py-3 rounded-full text-xs font-bold transition ${
                countdown > 0
                  ? "bg-[#FAFAF5] text-[#68766F] border border-[#DFE5DA] cursor-not-allowed"
                  : "bg-[#214F40] text-white hover:bg-[#193D34] cursor-pointer"
              }`}
            >
              {countdown > 0
                ? isAr
                  ? `إعادة الإرسال خلال ${countdown} ثانية`
                  : `Resend link in ${countdown}s`
                : isAr
                ? "إعادة إرسال الرابط"
                : "Resend reset link"}
            </button>
          )}

          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#214F40] hover:underline mt-6"
          >
            {isAr ? (
              <ArrowRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowLeft className="w-3.5 h-3.5" />
            )}
            {isAr ? "العودة لتسجيل الدخول" : "Back to sign in"}
          </Link>

          <p className="text-[11px] text-[#68766F] mt-4">
            {isAr
              ? "لم يصلك البريد؟ تفقد مجلد الرسائل غير المرغوب فيها (Spam)."
              : "Didn't get the email? Check your spam folder."}
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}