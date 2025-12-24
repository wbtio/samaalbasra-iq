import { Truck, Wrench, Shield, Clock, Settings, HeartHandshake } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "التوصيل المجاني",
    description: "نوصل الأثاث لكل محافظات العراق بعناية فائقة وتغليف احترافي يحمي منتجاتكم.",
  },
  {
    icon: Settings,
    title: "التركيب والشد",
    description: "فريق متخصص يركب ويشد غرف النوم بدقة عالية في منزلكم مع ضمان الجودة.",
  },
  {
    icon: Shield,
    title: "صيانة لمدة سنة",
    description: "نقدم ضمان صيانة شامل لمدة سنة كاملة بعد الشد - راحة بالكم مضمونة.",
  },
  {
    icon: Wrench,
    title: "تصنيع حسب الطلب",
    description: "نصنع الأثاث حسب المقاسات والألوان اللي تريدونها في معاملنا الخارجية.",
  },
  {
    icon: HeartHandshake,
    title: "تجهيز الفنادق والشركات",
    description: "خبرة واسعة في تجهيز الفنادق والمكاتب والدوائر الحكومية بالجملة.",
  },
  {
    icon: Clock,
    title: "تسليم سريع",
    description: "التزام بمواعيد التسليم المتفق عليها مع متابعة مستمرة لحين الوصول.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-muted">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            خدماتنا
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            نخدمكم من البداية للنهاية
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            من اختيار الأثاث إلى التوصيل والتركيب والصيانة - نحن معكم في كل خطوة
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border border-border group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
