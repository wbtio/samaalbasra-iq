import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "أحمد الجبوري",
    location: "بغداد",
    rating: 5,
    text: "جهزت غرفة نوم كاملة من سما البصرة للعرس. الجودة ممتازة والتركيب كان احترافي جداً. الله يوفقهم.",
    type: "عريس",
  },
  {
    name: "فاطمة العلي",
    location: "البصرة",
    rating: 5,
    text: "من أحسن المعارض اللي تعاملت وياهم. الموظفين محترمين والأسعار معقولة مع التقسيط.",
    type: "ربة منزل",
  },
  {
    name: "محمد الربيعي",
    location: "النجف",
    rating: 5,
    text: "جهزت مكتبي من عندهم. التعامل راقي والتسليم كان بالموعد المحدد. شكراً سما البصرة.",
    type: "صاحب شركة",
  },
  {
    name: "زينب الموسوي",
    location: "كربلاء",
    rating: 5,
    text: "الصيانة بعد سنة من الشراء ممتازة. صلحولي خزانة بدون أي مشكلة. خدمة عملاء ممتازة.",
    type: "عميلة",
  },
  {
    name: "علي الحسيني",
    location: "البصرة",
    rating: 5,
    text: "جهزت فندقي الصغير من سما البصرة. أسعار الجملة ممتازة والجودة تركية أصلية.",
    type: "صاحب فندق",
  },
  {
    name: "نور الدين السعدي",
    location: "ذي قار",
    rating: 5,
    text: "التوصيل للناصرية كان سريع والأثاث وصل سالم. التغليف احترافي ما شاء الله.",
    type: "عميل",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            آراء عملائنا
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ماذا يقول عملاؤنا؟
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نفتخر بثقة آلاف العوائل والشركات العراقية بنا منذ عام 1985
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border relative"
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.type} - {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
