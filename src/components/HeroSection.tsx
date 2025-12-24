import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, ChevronLeft, Shield, Calendar, CreditCard } from "lucide-react";
import heroBg from "@/assets/hero-bedroom.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="غرفة نوم فاخرة من سما البصرة للأثاث"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-secondary/90 via-secondary/70 to-secondary/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-4">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-primary-foreground text-sm font-medium">منذ عام 1985 نخدم العراق</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6 animate-fade-in">
            نجهّزكم من الألف للياء
            <span className="block text-primary mt-2">أثاث عراقي بجودة عالمية</span>
          </h1>

          <p className="text-lg md:text-xl text-background/90 mb-8 leading-relaxed max-w-2xl animate-fade-in">
            سما البصرة للأثاث - نقدم لكم أفضل غرف النوم والأثاث المنزلي بتصاميم عصرية وجودة أوروبية. 
            نوفر التوصيل والتركيب والصيانة لمدة سنة كاملة.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in">
            <Button variant="hero" size="xl" asChild>
              <a href="#products">
                تصفح المنتجات
                <ChevronLeft className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="https://wa.me/9647801378739?text=السلام عليكم، أريد الاستفسار عن منتجاتكم" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                احصل على عرض سعر
              </a>
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
            <div className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4 border border-background/20">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-background font-bold">منذ 1985</p>
                <p className="text-background/70 text-sm">خبرة 40 عاماً</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4 border border-background/20">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-background font-bold">صيانة سنة</p>
                <p className="text-background/70 text-sm">ضمان شامل</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4 border border-background/20">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
                <CreditCard className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-background font-bold">تقسيط Qi Card</p>
                <p className="text-background/70 text-sm">دفع مريح</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-8 h-12 border-2 border-background/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
