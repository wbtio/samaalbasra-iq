import { Button } from "@/components/ui/button";
import { Building2, Users, Briefcase, ChevronLeft, MessageCircle } from "lucide-react";
import hotelImg from "@/assets/hotel-room.jpg";

const stats = [
  { icon: Building2, value: "+100", label: "فندق ومنشأة" },
  { icon: Users, value: "+5000", label: "عميل سعيد" },
  { icon: Briefcase, value: "+200", label: "مشروع مكتمل" },
];

const B2BSection = () => {
  return (
    <section className="section-padding bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
              تجهيز الشركات والفنادق
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              شريككم الموثوق في تجهيز
              <span className="text-primary"> الفنادق والمؤسسات</span>
            </h2>
            <p className="text-secondary-foreground/80 text-lg mb-6 leading-relaxed">
              نقدم حلول تجهيز متكاملة للفنادق والشركات والدوائر الحكومية. نوفر أثاث عالي الجودة 
              بأسعار الجملة مع إمكانية التصنيع حسب الطلب في معاملنا في تركيا والصين.
            </p>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-sm">✓</span>
                </div>
                <span>أسعار جملة خاصة للمشاريع الكبيرة</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-sm">✓</span>
                </div>
                <span>تصنيع حسب المواصفات والألوان المطلوبة</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-sm">✓</span>
                </div>
                <span>تركيب وتسليم في كل محافظات العراق</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-sm">✓</span>
                </div>
                <span>نتعامل مع الدوائر الحكومية والقطاع الخاص</span>
              </li>
            </ul>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <a href="https://wa.me/9647801378739?text=السلام عليكم، أريد الاستفسار عن تجهيز فندق/شركة" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  اطلب عرض سعر
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                تفاصيل أكثر
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-large">
              <img
                src={hotelImg}
                alt="تجهيز غرف فندقية من سما البصرة"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent" />
            </div>

            {/* Stats */}
            <div className="absolute -bottom-6 right-6 left-6 bg-card rounded-xl p-6 shadow-large border border-border">
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default B2BSection;
