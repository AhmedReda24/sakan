import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";
import AuthSplitLayout from "@/features/auth/components/AuthSplitLayout";
import { useLanguage } from "@/context/LanguageContext";

function getPasswordStrength(pass) {
  let score = 0;
  if (pass.length >= 6) score++;
  if (pass.length >= 8) score++;
  if (/\d/.test(pass)) score++;
  if (/[A-Z!@#$%^&*]/.test(pass)) score++;
  return score;
}

export default function SignupPage() {
  const navigate = useNavigate();
  const { isAr } = useLanguage();
  const [role, setRole] = useState("student");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [created, setCreated] = useState(false);

  const strength = getPasswordStrength(password);
  const strengthLabels = isAr
    ? ["", "ضعيفة", "متوسطة", "جيدة", "قوية"]
    : ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColors = [
    "bg-[#DFE5DA]",
    "bg-red-400",
    "bg-amber-400",
    "bg-emerald-500",
    "bg-[#214F40]",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setCreated(true);
    setTimeout(() => navigate("/"), 1400);
  };

  return (
    <AuthSplitLayout
      image="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80&fm=webp"
      quote={
        isAr
          ? "شقق موثقة، أسعار واضحة، ومجتمع طلابي حقيقي."
          : "Verified homes, transparent prices, and a real student community."
      }
      author={isAr ? "مجتمع سَكَن • الإسماعيلية" : "Sakan Community • Ismailia"}
    >
      <h1 className="text-3xl font-semibold text-[#193D34] tracking-tight">
        {isAr ? "إنشاء حسابك الجديد" : "Create your account"}
      </h1>
      <p className="text-sm text-[#68766F] mt-1.5 mb-5">
        {isAr
          ? "اعثر على سكن طلابي موثق في دقائق."
          : "Find verified student housing in minutes."}
      </p>

      {/* Role Switcher */}
      <div className="grid grid-cols-2 p-1 rounded-full bg-white border border-[#DFE5DA] mb-5">
        <button
          type="button"
          onClick={() => setRole("student")}
          className={`py-2 rounded-full text-xs font-bold transition cursor-pointer ${
            role === "student"
              ? "bg-[#214F40] text-white shadow-sm"
              : "text-[#68766F] hover:text-[#193D34]"
          }`}
        >
          {isAr ? "أنا طالب" : "I'm a student"}
        </button>
        <button
          type="button"
          onClick={() => setRole("landlord")}
          className={`py-2 rounded-full text-xs font-bold transition cursor-pointer ${
            role === "landlord"
              ? "bg-[#214F40] text-white shadow-sm"
              : "text-[#68766F] hover:text-[#193D34]"
          }`}
        >
          {isAr ? "أنا مالك عقار" : "I'm a landlord"}
        </button>
      </div>

      {created ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl bg-[#EAF0DF] border border-[#214F40]/30 p-6 text-center space-y-2"
        >
          <CheckCircle2 className="w-10 h-10 text-[#214F40] mx-auto" />
          <h3 className="font-bold text-[#193D34]">
            {isAr ? "أهلاً بك في سَكَن!" : "Welcome to Sakan!"}
          </h3>
          <p className="text-xs text-[#68766F]">
            {isAr
              ? "حسابك جاهز الآن. جاري تحويلك للرئيسية..."
              : `Your ${role} account is ready. Taking you home...`}
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#193D34] mb-1">
                {isAr ? "الاسم الأول" : "First name"}
              </label>
              <input
                required
                type="text"
                placeholder={isAr ? "أحمد" : "Ahmed"}
                className="w-full rounded-xl bg-white border border-[#DFE5DA] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#193D34] mb-1">
                {isAr ? "اسم العائلة" : "Last name"}
              </label>
              <input
                required
                type="text"
                placeholder={isAr ? "رضا" : "Reda"}
                className="w-full rounded-xl bg-white border border-[#DFE5DA] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#193D34] mb-1">
              {role === "student"
                ? isAr
                  ? "البريد الجامعي"
                  : "University email"
                : isAr
                ? "البريد الإلكتروني"
                : "Email address"}
            </label>
            <input
              required
              type="email"
              placeholder={
                role === "student"
                  ? "name@eng.suez.edu.eg"
                  : "owner@example.com"
              }
              className="w-full rounded-xl bg-white border border-[#DFE5DA] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#193D34] mb-1">
              {isAr ? "رقم الهاتف" : "Phone number"}
            </label>
            <input
              required
              type="tel"
              placeholder="+20 10 XXXX XXXX"
              className="w-full rounded-xl bg-white border border-[#DFE5DA] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#193D34] mb-1">
              {isAr ? "كلمة المرور" : "Password"}
            </label>
            <div className="relative">
              <input
                required
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isAr ? "أنشئ كلمة مرور قوية" : "Create a strong password"}
                className="w-full rounded-xl bg-white border border-[#DFE5DA] ps-3.5 pe-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#214F40]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-[#68766F] cursor-pointer"
              >
                {showPass ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5 mt-2">
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                    strength >= bar ? strengthColors[strength] : "bg-[#DFE5DA]"
                  }`}
                />
              ))}
              <span className="text-[10px] font-semibold text-[#68766F] ms-1.5 min-w-[44px]">
                {strengthLabels[strength] || (isAr ? "8+ أحرف" : "8+ chars")}
              </span>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#68766F] pt-1 cursor-pointer">
            <input
              required
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="rounded border-[#DFE5DA] accent-[#214F40]"
            />
            <span>
              {isAr ? "أوافق على " : "I agree to the "}
              <Link to="/contact" className="font-semibold text-[#193D34] underline">
                {isAr ? "شروط الخدمة" : "Terms of Service"}
              </Link>{" "}
              {isAr ? "و" : "and"}{" "}
              <Link to="/contact" className="font-semibold text-[#193D34] underline">
                {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
            </span>
          </label>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-md transition cursor-pointer"
          >
            {isAr ? "إنشاء الحساب" : "Create account"}
          </motion.button>

          <p className="text-center text-xs text-[#68766F] pt-2">
            {isAr ? "لديك حساب بالفعل؟" : "Already have an account?"}{" "}
            <Link
              to="/login"
              className="font-bold text-[#214F40] hover:underline"
            >
              {isAr ? "تسجيل الدخول" : "Sign in"}
            </Link>
          </p>
        </form>
      )}
    </AuthSplitLayout>
  );
}