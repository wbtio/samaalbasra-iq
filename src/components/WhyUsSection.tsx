import { Calendar, Shield, Factory, MapPin, Users, Award } from "lucide-react";

const WhyUsSection = () => {
  const reasons = [
    {
      icon: Calendar,
      title: "منذ عام 1985",
      description: "أكثر من 40 عاماً من الخبرة في صناعة وتجارة الأثاث العراقي والمستورد.",
    },
    {
      icon: Shield,
      title: "ضمان صيانة سنة",
      description: "نقدم ضمان صيانة شامل لمدة سنة كاملة بعد التركيب - راحة بالكم مضمونة.",
    },
    {
      icon: Factory,
      title: "تصنيع حسب الطلب",
      description: "معامل خاصة في تركيا والصين لتصنيع الأثاث حسب مقاساتكم وألوانكم.",
    },
    {
      icon: MapPin,
      title: "فروع في عدة محافظات",
      description: "نخدم كل العراق من خلال فروعنا المنتشرة مع خدمة توصيل لكل المحافظات.",
    },
    {
      icon: Users,
      title: "تجهيز بالجملة",
      description: "نجهز المعارض والشركات والفنادق بأسعار الجملة التنافسية.",
    },
    {
      icon: Award,
      title: "جودة أوروبية",
      description: "نلتزم بمعايير الجودة الأوروبية في كل منتجاتنا المستوردة والمصنعة.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            لماذا سما البصرة؟
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            خبرة تمتد لأربعة عقود
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            منذ تأسيسنا عام 1985، نسعى لنقل جودة الأثاث الأوروبي إلى البيوت والمؤسسات العراقية
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors duration-300">
                <reason.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="mt-20 bg-muted rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            رؤيتنا
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            نسعى لأن نكون الخيار الأول للعوائل والمؤسسات العراقية في تجهيز الأثاث، من خلال 
            تقديم منتجات عالية الجودة بأسعار عادلة، مع خدمة عملاء استثنائية تبدأ من الاستشارة 
            وتستمر حتى بعد التركيب.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
