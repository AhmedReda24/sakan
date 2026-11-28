import { ShieldCheck, Clock, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HostCard({
  name,
  badge,
  responseTime,
  avatar,
  onMessage,
}) {
  const { isAr } = useLanguage();

  return (
    <div className="rounded-[24px] bg-white border border-[#DFE5DA] p-6 shadow-xs space-y-5">
      {/* Host Header */}
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <img
            src={avatar}
            alt={name}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#EAF0DF]"
          />
          <span className="absolute -bottom-1 -end-1 w-6 h-6 rounded-full bg-[#214F40] text-white border-2 border-white flex items-center justify-center">
            <ShieldCheck className="w-3.5 h-3.5" />
          </span>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#193D34]">{name}</h3>
          <p className="text-xs text-[#68766F] mt-0.5">{badge}</p>
        </div>
      </div>

      {/* Response Time */}
      <div className="flex items-center gap-2 text-xs text-[#68766F]">
        <Clock className="w-4 h-4 text-[#214F40] shrink-0" />
        <span>{responseTime}</span>
      </div>

      {/* Message Host Button */}
      <button
        type="button"
        onClick={onMessage}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#193D34] hover:text-[#214F40] transition cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 text-[#214F40]" />
        <span className="underline underline-offset-4">
          {isAr ? "مراسلة المالك" : "Message host"}
        </span>
      </button>
    </div>
  );
}