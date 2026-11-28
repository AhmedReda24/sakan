import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Circle, LogOut } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ProfileSidebar({ user }) {
  const navigate = useNavigate();
  const { isAr } = useLanguage();
  const [guarantorDone, setGuarantorDone] = useState(false);
  const [prefs, setPrefs] = useState({
    email: true,
    reminders: true,
    marketing: false,
  });

  const togglePref = (key) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="space-y-5">
      {/* 1. Personal Details */}
      <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#193D34]">
          {isAr ? "البيانات الشخصية" : "Personal details"}
        </h3>

        <div className="space-y-3 text-xs">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
              {isAr ? "الاسم الكامل" : "Full Name"}
            </p>
            <p className="font-semibold text-[#193D34] mt-0.5">{user.name}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
              {isAr ? "البريد الجامعي" : "University Email"}
            </p>
            <p className="font-semibold text-[#193D34] mt-0.5">{user.email}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
              {isAr ? "رقم الهاتف" : "Phone"}
            </p>
            <p className="font-semibold text-[#193D34] mt-0.5" dir="ltr">
              {user.phone}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
              {isAr ? "الجامعة" : "University"}
            </p>
            <p className="font-semibold text-[#193D34] mt-0.5">
              {user.university}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
                {isAr ? "الرقم الجامعي" : "Student ID"}
              </p>
              <p className="font-semibold text-[#193D34] mt-0.5">
                {user.studentId}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#68766F]">
                {isAr ? "النوع" : "Gender"}
              </p>
              <p className="font-semibold text-[#193D34] mt-0.5">
                {user.gender}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Verification Checklist */}
      <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-6 shadow-xs space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#193D34]">
            {isAr ? "حالة التوثيق" : "Verification"}
          </h3>
          <span className="text-xs font-bold text-[#214F40]">
            {guarantorDone ? "100%" : "75%"}
          </span>
        </div>

        <ul className="space-y-3 text-xs font-medium text-[#193D34]">
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#214F40]" />
            {isAr ? "تم توثيق البريد الإلكتروني" : "Email verified"}
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#214F40]" />
            {isAr ? "تم توثيق رقم الهاتف" : "Phone verified"}
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#214F40]" />
            {isAr ? "تم توثيق الكارنيه الجامعي" : "University ID verified"}
          </li>
          <li className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2.5 text-[#68766F]">
              {guarantorDone ? (
                <CheckCircle2 className="w-4 h-4 text-[#214F40]" />
              ) : (
                <Circle className="w-4 h-4 text-[#DFE5DA]" />
              )}
              <span className={guarantorDone ? "text-[#193D34]" : ""}>
                {isAr ? "بيانات ولي الأمر / الضامن" : "Guarantor details"}
              </span>
            </span>
            {!guarantorDone && (
              <button
                type="button"
                onClick={() => setGuarantorDone(true)}
                className="px-2.5 py-1 rounded-full bg-[#EAF0DF] hover:bg-[#D9EDAB] text-[#214F40] text-[10px] font-bold transition cursor-pointer"
              >
                {isAr ? "إكمال" : "Complete"}
              </button>
            )}
          </li>
        </ul>
      </div>

      {/* 3. Preferences Toggles */}
      <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#193D34]">
          {isAr ? "الإعدادات والإشعارات" : "Preferences"}
        </h3>

        {[
          {
            key: "email",
            label: isAr ? "إشعارات البريد الإلكتروني" : "Email notifications",
          },
          {
            key: "reminders",
            label: isAr ? "تذكيرات مواعيد المعاينة" : "Viewing reminders",
          },
          {
            key: "marketing",
            label: isAr ? "العروض والنشرات البريدية" : "Marketing emails",
          },
        ].map((item) => {
          const active = prefs[item.key];
          return (
            <div
              key={item.key}
              className="flex items-center justify-between text-xs font-medium text-[#193D34]"
            >
              <span>{item.label}</span>
              <button
                type="button"
                onClick={() => togglePref(item.key)}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                  active ? "bg-[#214F40]" : "bg-[#DFE5DA]"
                }`}
              >
                <span
                  className={`block w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform ${
                    active
                      ? isAr
                        ? "-translate-x-4.5"
                        : "translate-x-4.5"
                      : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* 4. Log Out */}
      <button
        type="button"
        onClick={() => navigate("/login")}
        className="w-full py-3 rounded-2xl hover:bg-rose-50 text-[#B42318] text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        {isAr ? "تسجيل الخروج" : "Log out"}
      </button>
    </div>
  );
}