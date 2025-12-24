import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle2, Calculator, MessageCircle } from "lucide-react";

const InstallmentSection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary to-orange-dark text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 border-2 border-primary-foreground rounded-full" />
        <div className="absolute bottom-10 left-10 w-48 h-48 border-2 border-primary-foreground rounded-full" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <CreditCard className="w-5 h-5" />
              <span className="font-medium">التقسيط المريح</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              جهّز بيتك بالتقسيط
              <span className="block">عن طريق الكي كارت (Qi Card)</span>
            </h2>

            <p className="text-primary-foreground/90 text-lg mb-8 leading-relaxed">
              لأننا نفهم احتياجات العوائل العراقية، نوفر لكم خيار التقسيط المريح عن طريق 
              الكي كارت (Qi Card) بأقساط شهرية ميسرة تناسب ميزانيتكم.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent" />
                <span>موافقة سريعة بدون تعقيدات</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent" />
                <span>أقساط شهرية مريحة</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent" />
                <span>بدون فوائد إضافية</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent" />
                <span>متوفر لكل منتجاتنا</span>
              </li>
            </ul>

            <Button variant="secondary" size="lg" asChild>
              <a href="https://wa.me/9647801378739?text=السلام عليكم، أريد الاستفسار عن التقسيط بالكي كارت" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                استفسر عن التقسيط
              </a>
            </Button>
          </div>

          {/* Card Visual */}
          <div className="relative">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-8 border border-primary-foreground/20">
              <div className="bg-gradient-to-br from-secondary to-charcoal-light rounded-2xl p-6 shadow-large">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-primary-foreground/60 text-sm mb-1">بطاقة الكي كارت</p>
                    <p className="text-primary-foreground text-2xl font-bold">Qi Card</p>
                  </div>
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-accent-foreground" />
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="h-3 bg-primary-foreground/20 rounded-full w-3/4" />
                  <div className="h-3 bg-primary-foreground/20 rounded-full w-1/2" />
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-primary-foreground/60 text-xs">مثال على القسط الشهري</p>
                    <p className="text-primary-foreground text-xl font-bold">150,000 د.ع</p>
                  </div>
                  <div className="text-left">
                    <p className="text-primary-foreground/60 text-xs">لمدة</p>
                    <p className="text-primary-foreground font-bold">12 شهر</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-primary-foreground/80 text-sm">
                  * الأقساط تختلف حسب المبلغ والمدة المختارة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstallmentSection;
