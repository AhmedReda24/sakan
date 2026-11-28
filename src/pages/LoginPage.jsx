import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";
import AuthSplitLayout from "@/features/auth/components/AuthSplitLayout";
import { useLanguage } from "@/context/LanguageContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAr } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => navigate("/"), 1200);
  };

  return (
    <AuthSplitLayout
      image="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80&fm=webp"
      quote={
        isAr
          ? "لقيت سكني جنب الجامعة في يومين — بدون سماسرة وبدون أي توتر."
          : "Found my home near campus in two days — zero brokers, zero stress."
      }
      author={
        isAr
          ? "نورا، طالبة بالفرقة الثالثة • جامعة قناة السويس"
          : "Noura, 3rd-year student • Suez Canal Univ."
      }
    >
      <h1 className="text-3xl font-semibold text-[#193D34] tracking-tight">
        {isAr ? "أهلاً بعودتك" : "Welcome back"}
      </h1>
      <p className="text-sm text-[#68766F] mt-1.5 mb-7">
        {isAr
          ? "سجّل دخولك لمتابعة حجوزاتك والشقق المحفوظة."
          : "Sign in to manage your bookings and saved homes."}
      </p>

      {success ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl bg-[#EAF0DF] border border-[#214F40]/30 p-6 text-center space-y-2"
        >
          <CheckCircle2 className="w-10 h-10 text-[#214F40] mx-auto" />
          <h3 className="font-bold text-[#193D34]">
            {isAr ? "تم تسجيل الدخول بنجاح!" : "Signed in successfully!"}
          </h3>
          <p className="text-xs text-[#68766F]">
            {isAr ? "جاري تحويلك إلى سَكَن..." : "Redirecting you to Sakan..."}
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
              {isAr ? "البريد الإلكتروني" : "Email address"}
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@university.edu.eg"
              className="w-full rounded-xl bg-white border border-[#DFE5DA] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#193D34] mb-1.5">
              {isAr ? "كلمة المرور" : "Password"}
            </label>
            <div className="relative">
              <input
                required
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-white border border-[#DFE5DA] ps-4 pe-11 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute end-3.5 top-1/2 -translate-y-1/2 text-[#68766F] hover:text-[#193D34] cursor-pointer"
              >
                {showPass ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="inline-flex items-center gap-2 text-[#68766F] cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-[#DFE5DA] accent-[#214F40]"
              />
              {isAr ? "تذكرني" : "Remember me"}
            </label>
            <Link
              to="/forgot-password"
              className="font-semibold text-[#214F40] hover:underline"
            >
              {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
            </Link>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-md transition cursor-pointer mt-2"
          >
            {isAr ? "تسجيل الدخول" : "Sign in"}
          </motion.button>

          <div className="relative py-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#DFE5DA]" />
            </div>
            <div className="relative flex justify-center text-[11px] text-[#68766F]">
              <span className="bg-[#FAFAF5] px-3">
                {isAr ? "أو المتابعة باستخدام" : "or continue with"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleSubmit}
              className="py-2.5 rounded-full bg-white border border-[#DFE5DA] hover:bg-[#EAF0DF] text-xs font-semibold text-[#193D34] transition cursor-pointer"
            >
              G &nbsp;{isAr ? "جوجل" : "Google"}
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="py-2.5 rounded-full bg-white border border-[#DFE5DA] hover:bg-[#EAF0DF] text-xs font-semibold text-[#193D34] transition cursor-pointer"
            >
               &nbsp;{isAr ? "آبل" : "Apple"}
            </button>
          </div>

          <p className="text-center text-xs text-[#68766F] pt-3">
            {isAr ? "جديد في سَكَن؟" : "New to Sakan?"}{" "}
            <Link
              to="/signup"
              className="font-bold text-[#214F40] hover:underline"
            >
              {isAr ? "إنشاء حساب جديد" : "Create an account"}
            </Link>
          </p>
        </form>
      )}
    </AuthSplitLayout>
  );
}