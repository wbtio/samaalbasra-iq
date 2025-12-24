import { Phone, MessageCircle, Mail, MapPin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Quick Contact Bar */}
      <div className="bg-primary py-4">
        <div className="container-custom px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground">
            <a href="tel:+9647801378739" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="w-5 h-5" />
              <span>0780 137 8739</span>
            </a>
            <a href="https://wa.me/9647801378739" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <MessageCircle className="w-5 h-5" />
              <span>واتساب</span>
            </a>
            <a href="mailto:jaafers.hamza@yahoo.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="w-5 h-5" />
              <span>البريد الإلكتروني</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-padding py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* About */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">سما</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">سما البصرة</h3>
                  <p className="text-xs text-secondary-foreground/70">للأثاث الفاخر</p>
                </div>
              </div>
              <p className="text-secondary-foreground/80 leading-relaxed mb-4">
                منذ عام 1985 نقدم أفضل الأثاث للعوائل والمؤسسات العراقية. نسعى لنقل جودة الأثاث الأوروبي إلى كل بيت عراقي.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">الرئيسية</a></li>
                <li><a href="#about" className="text-secondary-foreground/80 hover:text-primary transition-colors">من نحن</a></li>
                <li><a href="#services" className="text-secondary-foreground/80 hover:text-primary transition-colors">خدماتنا</a></li>
                <li><a href="#products" className="text-secondary-foreground/80 hover:text-primary transition-colors">المنتجات</a></li>
                <li><a href="#gallery" className="text-secondary-foreground/80 hover:text-primary transition-colors">معرض الصور</a></li>
                <li><a href="#contact" className="text-secondary-foreground/80 hover:text-primary transition-colors">اتصل بنا</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-6">خدماتنا</h4>
              <ul className="space-y-3">
                <li className="text-secondary-foreground/80">غرف النوم</li>
                <li className="text-secondary-foreground/80">تجهيز الفنادق</li>
                <li className="text-secondary-foreground/80">تصنيع حسب الطلب</li>
                <li className="text-secondary-foreground/80">التوصيل والتركيب</li>
                <li className="text-secondary-foreground/80">التقسيط بالكي كارت</li>
                <li className="text-secondary-foreground/80">الصيانة والضمان</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-bold mb-6">تواصل معنا</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span dir="ltr">0780 137 8739</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-sm">jaafers.hamza@yahoo.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-secondary-foreground/80">فروع في عدة محافظات عراقية</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-secondary-foreground/10 py-6">
        <div className="container-custom px-4 text-center">
          <p className="text-secondary-foreground/60 text-sm">
            © {currentYear} سما البصرة للأثاث (Sama Al-Basra Furniture). جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
