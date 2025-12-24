import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "هل توفرون التوصيل لكل محافظات العراق؟",
    answer: "نعم، نوفر خدمة التوصيل لجميع محافظات العراق. نحرص على تغليف الأثاث بشكل احترافي لضمان وصوله بحالة ممتازة.",
  },
  {
    question: "ما هي مدة الصيانة بعد الشراء؟",
    answer: "نقدم ضمان صيانة شامل لمدة سنة كاملة بعد تركيب الأثاث. يشمل الضمان إصلاح أي عيوب تصنيعية مجاناً.",
  },
  {
    question: "هل يمكن التقسيط عن طريق الكي كارت (Qi Card)؟",
    answer: "نعم، نوفر خيار التقسيط المريح عن طريق الكي كارت (Qi Card) بأقساط شهرية ميسرة. تواصلوا معنا لمعرفة التفاصيل.",
  },
  {
    question: "هل تصنعون الأثاث حسب الطلب؟",
    answer: "نعم، لدينا معامل خاصة في تركيا والصين يمكنها تصنيع الأثاث حسب المقاسات والألوان والتصاميم اللي تريدونها.",
  },
  {
    question: "ما هي أوقات عمل المعرض؟",
    answer: "المعرض مفتوح من السبت إلى الخميس، من الساعة 9 صباحاً حتى 9 مساءً. يوم الجمعة عطلة.",
  },
  {
    question: "هل تجهزون الفنادق والشركات؟",
    answer: "نعم، لدينا خبرة واسعة في تجهيز الفنادق والشركات والدوائر الحكومية. نقدم أسعار جملة خاصة للمشاريع الكبيرة.",
  },
  {
    question: "من أين تستوردون الأثاث؟",
    answer: "نستورد من أفضل المصانع في تركيا والصين، مع التزام صارم بمعايير الجودة الأوروبية. كل منتجاتنا تخضع لفحص دقيق قبل العرض.",
  },
  {
    question: "كيف يمكنني التواصل معكم؟",
    answer: "يمكنكم التواصل معنا عبر الهاتف 0780 137 8739 أو عبر الواتساب. نرحب بزيارتكم لمعارضنا للاطلاع على المنتجات مباشرة.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              أسئلة شائعة
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              الأسئلة الأكثر شيوعاً
            </h2>
            <p className="text-muted-foreground text-lg">
              إجابات على الأسئلة اللي يسألها عملاؤنا بشكل متكرر
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 shadow-soft"
              >
                <AccordionTrigger className="text-right font-semibold text-foreground hover:text-primary py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
