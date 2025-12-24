import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `السلام عليكم، أنا ${formData.name}
رقم هاتفي: ${formData.phone}
${formData.message}`;
    window.open(`https://wa.me/9647801378739?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding bg-muted">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            تواصل معنا
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            نحن هنا لخدمتكم
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            تواصلوا معنا للاستفسار أو لحجز موعد زيارة للمعرض
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">بيانات التواصل</h3>

            <div className="space-y-6">
              <a
                href="tel:+9647801378739"
                className="flex items-center gap-4 bg-card p-5 rounded-xl border border-border hover:border-primary hover:shadow-medium transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">اتصل بنا</p>
                  <p className="text-muted-foreground" dir="ltr">0780 137 8739</p>
                </div>
              </a>

              <a
                href="https://wa.me/9647801378739"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-card p-5 rounded-xl border border-border hover:border-[#25D366] hover:shadow-medium transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">واتساب</p>
                  <p className="text-muted-foreground">راسلنا مباشرة</p>
                </div>
              </a>

              <a
                href="mailto:jaafers.hamza@yahoo.com"
                className="flex items-center gap-4 bg-card p-5 rounded-xl border border-border hover:border-primary hover:shadow-medium transition-all duration-300"
              >
                <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">البريد الإلكتروني</p>
                  <p className="text-muted-foreground">jaafers.hamza@yahoo.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-card p-5 rounded-xl border border-border">
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">أوقات العمل</p>
                  <p className="text-muted-foreground">السبت - الخميس: 9 ص - 9 م</p>
                </div>
              </div>
            </div>

            {/* Contact Person */}
            <div className="mt-8 bg-primary/10 rounded-xl p-6">
              <p className="text-sm text-muted-foreground mb-2">للتواصل المباشر</p>
              <p className="text-xl font-bold text-foreground">علي ستار المظفر</p>
              <p className="text-muted-foreground">المدير التنفيذي</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-2xl p-8 border border-border shadow-soft">
            <h3 className="text-2xl font-bold text-foreground mb-6">أرسل رسالة</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-foreground font-medium mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="07XX XXX XXXX"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-foreground font-medium mb-2">رسالتك</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                  placeholder="اكتب رسالتك أو استفسارك هنا..."
                />
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full">
                <Send className="w-5 h-5" />
                إرسال عبر واتساب
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
