import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Plus,
  Minus,
  Sparkles,
  Wifi,
  LampDesk,
  Wind,
  BedDouble,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeownersStepsAndReady() {
  const { isAr } = useLanguage();
  const [checkedIds, setCheckedIds] = useState([
    "desk",
    "wifi",
    "furnished",
    "near",
  ]);
  const [openFaq, setOpenFaq] = useState(0);

  const steps = isAr
    ? [
        {
          num: "01",
          title: "احكيلنا عن شقتك",
          desc: "شاركنا الموقع في الإسماعيلية، نوع الغرف، الإيجار الشهري، وبعض التفاصيل البسيطة عن السكن.",
        },
        {
          num: "02",
          title: "وثّق شقتك مجاناً",
          desc: "فريقنا بيزور الشقة ويصورها بتقنية 360° ويتأكد إن الإعلان واضح وجاهز للطلاب.",
        },
        {
          num: "03",
          title: "استقبل المستأجر الجديد",
          desc: "تواصل مباشرة مع طلاب موثقين، حدّد موعد المعاينة، ووقّع عقداً واضحاً بدون وسطاء.",
        },
      ]
    : [
        {
          num: "01",
          title: "Tell us about your space",
          desc: "Share the location in Ismailia, room type, monthly rent, and a few details about your home.",
        },
        {
          num: "02",
          title: "Get your home verified",
          desc: "Our team visits, shoots 360° photos, and ensures your listing is clear and ready for students.",
        },
        {
          num: "03",
          title: "Welcome your next tenant",
          desc: "Connect directly with verified university students, arrange a viewing, and sign a clear lease.",
        },
      ];

  const readinessChecklist = [
    {
      id: "desk",
      label: isAr ? "مكتب مذاكرة وكرسي مريح" : "Dedicated study desk & chair",
      icon: LampDesk,
      bonus: 20,
      rentAdd: 200,
    },
    {
      id: "wifi",
      label: isAr ? "إنترنت فايبر فائق السرعة" : "High-speed Fiber Wi-Fi",
      icon: Wifi,
      bonus: 20,
      rentAdd: 150,
    },
    {
      id: "ac",
      label: isAr ? "تكييف أو تهوية ممتازة" : "Air conditioning / good ventilation",
      icon: Wind,
      bonus: 15,
      rentAdd: 350,
    },
    {
      id: "furnished",
      label: isAr ? "سرير مريح ودولاب ملابس" : "Comfortable bed & wardrobe",
      icon: BedDouble,
      bonus: 20,
      rentAdd: 250,
    },
    {
      id: "near",
      label: isAr
        ? "على بُعد 15 دقيقة من جامعة قناة السويس"
        : "Within 15 min of Suez Canal Univ.",
      icon: MapPin,
      bonus: 15,
      rentAdd: 300,
    },
    {
      id: "clear",
      label: isAr
        ? "إيجار واضح وقواعد سكن محددة"
        : "Upfront rent & clear house rules",
      icon: ShieldCheck,
      bonus: 10,
      rentAdd: 100,
    },
  ];

  const faqs = isAr
    ? [
        {
          q: "هل يمكنني عرض غرفة واحدة أم يجب أن تكون شقة كاملة؟",
          a: "يمكنك عرض غرفة خاصة، أو غرفة مشتركة، أو شقة كاملة. سنساعدك في عرض المساحة بوضوح ليعرف الطالب بالضبط ما هو متاح.",
        },
        {
          q: "ما الذي يحدث قبل نشر إعلان شقتي؟",
          a: "يقوم فريق التوثيق في الإسماعيلية بتحديد زيارة سريعة لمراجعة تفاصيل الشقة، وتصويرها بجودة عالية مع جولة 360°، وتوثيق هوية المالك.",
        },
        {
          q: "ما المعلومات التي أحتاج لتجهيزها؟",
          a: "فقط موقع الشقة، عدد الغرف أو الأسرّة المتاحة، الإيجار الشهري المتوقع، سياسة الفواتير، وقواعد السكن الأساسية.",
        },
        {
          q: "كيف تتم المعاينات والاتفاق على الإيجار؟",
          a: "يطلب الطلاب الموثقون معاينة حضورية أو جولة فيديو لايف. وبمجرد موافقتك على الطالب، تتفقان على العقد مباشرة بدون أي عمولة سماسرة.",
        },
      ]
    : [
        {
          q: "Can I list a room, or does it need to be a whole home?",
          a: "You can list a private room, a shared room, or a whole apartment. We help you present the space clearly so students know exactly what is available.",
        },
        {
          q: "What happens before my listing goes live?",
          a: "Our Ismailia verification team schedules a quick visit to confirm the property details, take high-quality & 360° photos, and verify ownership ID.",
        },
        {
          q: "What information should I have ready?",
          a: "Just your property location, number of available rooms/beds, expected monthly rent, utility policy, and basic house rules.",
        },
        {
          q: "How do viewings and tenancy details work?",
          a: "Verified students request either an in-person visit or a live video tour. Once you approve a student, you agree on the lease directly with 0% broker fees.",
        },
      ];

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const score = readinessChecklist
    .filter((i) => checkedIds.includes(i.id))
    .reduce((acc, i) => acc + i.bonus, 0);

  const estimatedRent =
    1800 +
    readinessChecklist
      .filter((i) => checkedIds.includes(i.id))
      .reduce((acc, i) => acc + i.rentAdd, 0);

  return (
    <div className="space-y-24 py-24 px-4 sm:px-6">
      {/* Section 1: Three steps */}
      <section className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#214F40]">
            {isAr
              ? "من باب شقتك لبداية فصله الجديد"
              : "From your door to their next chapter"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-2">
            {isAr
              ? "ثلاث خطوات بسيطة لسكن جاهز."
              : "Three steps to a welcoming home."}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-4"
            >
              <span className="text-3xl font-bold text-[#214F40] leading-none">
                {step.num}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-[#193D34] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#68766F] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Student-Ready Checker */}
      <section id="student-ready" className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image + Live Readiness Gauge */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[30px] overflow-hidden border border-[#DFE5DA] shadow-[0_18px_45px_rgba(25,61,52,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80&fm=webp"
                alt={isAr ? "غرفة مذاكرة جاهزة" : "Student-ready study room"}
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#193D34]/90 via-[#193D34]/20 to-transparent" />

              {/* Live Score HUD */}
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#DFE5DA] p-5 shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#214F40]">
                    <Sparkles className="w-4 h-4" />
                    {isAr ? "مؤشر جاهزية السكن للطلاب" : "Student-Ready Score"}
                  </span>
                  <span className="text-lg font-extrabold text-[#193D34]">
                    {score}%
                  </span>
                </div>

                <div className="w-full h-2.5 rounded-full bg-[#EAF0DF] overflow-hidden mb-3">
                  <motion.div
                    animate={{ width: `${score}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    className="h-full rounded-full bg-[#214F40]"
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#68766F]">
                    {isAr
                      ? "السعر المتوقع في الإسماعيلية:"
                      : "Estimated Ismailia Rate:"}
                  </span>
                  <span className="font-bold text-[#214F40]">
                    {isAr
                      ? `~${estimatedRent.toLocaleString()} ج.م / غرفة`
                      : `~EGP ${estimatedRent.toLocaleString()} / room`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#214F40]">
              {isAr
                ? "تفاصيل صغيرة. فرق كبير."
                : "Small details. A big difference."}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-2 mb-3">
              {isAr
                ? "ما الذي يجعل الشقة جاهزة للطلاب؟"
                : "What makes a home student-ready?"}
            </h2>
            <p className="text-sm text-[#68766F] mb-6">
              {isAr
                ? "علّم على المميزات المتوفرة في شقتك لتعرف نسبة الجاهزية ومتوسط الإيجار الشهري المتوقع."
                : "Tick what your space already has to see your readiness score and estimated monthly rate."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {readinessChecklist.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-start transition cursor-pointer ${
                      isChecked
                        ? "bg-[#EAF0DF] border-[#214F40] text-[#193D34] shadow-xs"
                        : "bg-white border-[#DFE5DA] text-[#68766F] hover:border-[#214F40]/40"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? "bg-[#214F40] text-[#D9EDAB]"
                          : "bg-[#FAFAF5] text-[#68766F]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold leading-snug flex-1">
                      {item.label}
                    </span>
                    {isChecked && (
                      <CheckCircle2 className="w-4 h-4 text-[#214F40] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#68766F]">
              {isAr
                ? "مش متأكد تبدأ منين؟ فريقنا هيساعدك خطوة بخطوة."
                : "Not sure where to start? We'll walk through it together."}
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: FAQ Accordion */}
      <section className="max-w-7xl mx-auto pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#214F40]">
              {isAr ? "قبل ما تفتح باب شقتك" : "Before you open your door"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-2 mb-3">
              {isAr ? "معلومات تهمك معرفتها." : "A few things worth knowing."}
            </h2>
            <p className="text-sm text-[#68766F] leading-relaxed mb-5">
              {isAr
                ? "كل شقة ليها ظروفها الخاصة. لو سؤالك مش هنا، فريقنا جاهز يجاوبك."
                : "Every home is different. If your question isn't here, our team is happy to help."}
            </p>
            <a
              href="#owner-enquiry"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#214F40] hover:underline"
            >
              {isAr ? "تواصل معنا" : "Get in touch"}{" "}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DFE5DA] border-t border-b border-[#DFE5DA]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#193D34]">
                      {faq.q}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white border border-[#DFE5DA] flex items-center justify-center text-[#214F40] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-[#68766F] leading-relaxed pt-3 pe-8">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}