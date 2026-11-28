import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactFaqAndCta() {
  const { isAr } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = isAr
    ? [
        {
          q: "هل يمكنكم مساعدتي في إيجاد سكن قريب من جامعتي؟",
          a: "بالتأكيد. أخبرنا بكليتك في جامعة قناة السويس، وميزانيتك الشهرية، وموعد السكن المفضل، وسنرشح لك شققاً موثقة بدون أي عمولة سماسرة.",
        },
        {
          q: "أنا مالك عقار، كيف أبدأ في عرض شقتي؟",
          a: "حوّل النموذج أعلاه إلى 'مالك عقار' أو ادخل على صفحة للملاك. سيتواصل معك فريقنا في الإسماعيلية لتحديد موعد التوثيق والتصوير المجاني 360°.",
        },
        {
          q: "هل يمكنني الاستفسار قبل اختيار السكن؟",
          a: "طبعاً. يمكنك مراسلة المالك الموثق مباشرة، أو حجز معاينة فيديو لايف قبل السفر للإسماعيلية، أو التواصل مع فريق دعم الطلاب في أي وقت.",
        },
      ]
    : [
        {
          q: "Can you help me find a home near my university?",
          a: "Yes. Tell us your faculty at Suez Canal University, your monthly budget, and preferred move-in date. We'll point you directly to verified student-friendly homes with zero broker fees.",
        },
        {
          q: "I'm a homeowner. How do I get started?",
          a: "Switch the form above to 'Homeowner' or visit our For Homeowners page. Our Ismailia team will schedule a quick verification visit and free 360° photography.",
        },
        {
          q: "Can I ask a question before choosing a home?",
          a: "Of course. You can message verified homeowners directly, book a live video tour before traveling to Ismailia, or reach out to our student support team anytime.",
        },
      ];

  return (
    <div className="space-y-20 pt-16">
      {/* FAQ Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#214F40]">
              {isAr ? "توضيحات سريعة" : "A little clarity"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#193D34] tracking-tight mt-2 mb-3">
              {isAr ? "أسئلة قد تخطر ببالك." : "You might be wondering."}
            </h2>
            <p className="text-sm text-[#68766F]">
              {isAr
                ? "إجابات سريعة قبل ما تضغط إرسال."
                : "A few answers before you press send."}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DFE5DA] border-t border-b border-[#DFE5DA]">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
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

      {/* Bottom Homeowners Banner */}
      <section className="bg-[#EAF0DF] border-t border-[#DFE5DA] py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold text-[#193D34]">
              {isAr ? "غرفة فاضية.. بداية جديدة لطالب." : "A spare room. A fresh start."}
            </h3>
            <p className="text-sm text-[#68766F] mt-1">
              {isAr
                ? "ساعد طالباً يشعر وكأنه في بيته. اكتشف كيف تعرض سكنك على سَكَن."
                : "Help a student feel at home. Explore what listing with Sakan looks like."}
            </p>
          </div>

          <Link
            to="/homeowners"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#214F40] hover:bg-[#193D34] text-white text-sm font-semibold shadow-sm transition shrink-0"
          >
            <span>{isAr ? "للملاك" : "For homeowners"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}