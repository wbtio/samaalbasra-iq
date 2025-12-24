import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import bedroomImg from "@/assets/hero-bedroom.jpg";
import livingRoomImg from "@/assets/living-room.jpg";
import wardrobeImg from "@/assets/wardrobe.jpg";

const categories = [
  {
    id: 1,
    title: "غرف النوم",
    description: "تشكيلة واسعة من غرف النوم الكلاسيكية والعصرية بخامات عالية الجودة",
    image: bedroomImg,
    count: "+50 تصميم",
  },
  {
    id: 2,
    title: "الخزائن والدواليب",
    description: "خزائن ملابس بتصاميم عملية وأنيقة تستوعب كل احتياجاتكم",
    image: wardrobeImg,
    count: "+30 تصميم",
  },
  {
    id: 3,
    title: "أثاث الصالات",
    description: "كنبات وطقم جلوس فاخر يضفي لمسة أناقة على بيتكم",
    image: livingRoomImg,
    count: "+40 تصميم",
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            منتجاتنا
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            تصنيفات الأثاث
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اختاروا من بين أفضل التصاميم العصرية والكلاسيكية بجودة تركية وأوروبية
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
                
                {/* Count badge */}
                <span className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                  {category.count}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 right-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-background mb-2">{category.title}</h3>
                <p className="text-background/80 text-sm mb-4 line-clamp-2">{category.description}</p>
                <Button variant="hero" size="sm" className="group-hover:shadow-glow">
                  تصفح التصنيف
                  <ChevronLeft className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            عرض جميع المنتجات
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
