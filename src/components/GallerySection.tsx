import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import bedroomImg from "@/assets/hero-bedroom.jpg";
import livingRoomImg from "@/assets/living-room.jpg";
import hotelImg from "@/assets/hotel-room.jpg";
import wardrobeImg from "@/assets/wardrobe.jpg";

const categories = [
  { id: "all", label: "الكل" },
  { id: "bedrooms", label: "غرف النوم" },
  { id: "hotels", label: "الفنادق" },
  { id: "wardrobes", label: "الخزائن" },
  { id: "living", label: "الصالات" },
  { id: "recent", label: "أحدث الأعمال" },
];

// Dynamically import all images
const allImagesConfig = import.meta.glob('@/assets/*.{jpg,jpeg,png}', {
  eager: true,
  import: 'default'
});

const manualImages = {
  bedroom: bedroomImg,
  living: livingRoomImg,
  hotel: hotelImg,
  wardrobe: wardrobeImg
};

// Generate gallery items from all found images
const dynamicGalleryItems = Object.entries(allImagesConfig).map(([path, imagePath], index) => {
  // Determine category based on filename or random assignment for generic names
  let category = "recent";
  let title = "من أعمالنا المميزة";
  let caption = "تم التنفيذ بأعلى معايير الجودة";

  const lowerPath = path.toLowerCase();

  if (lowerPath.includes('bedroom')) {
    category = "bedrooms";
    title = "غرفة نوم فاخرة";
  } else if (lowerPath.includes('living')) {
    category = "living";
    title = "طقم جلوس عصري";
  } else if (lowerPath.includes('hotel')) {
    category = "hotels";
    title = "تجهيز فندقي";
  } else if (lowerPath.includes('wardrobe')) {
    category = "wardrobes";
    title = "خزانة ملابس";
  } else {
    // Distribute generic images across categories to populate them
    const cats = ["bedrooms", "living", "hotels", "wardrobes"];
    category = cats[index % cats.length];
    title = `مشروع منفذ ${index + 1}`;
  }

  return {
    id: index + 100, // Offset ID to avoid conflicts
    category,
    image: imagePath as string, // Vite eager import returns the string path
    title,
    caption,
  };
});

// Filter out the manually imported ones if they appear in dynamic list to avoid exact duplicates
// (Optional, but good for cleanliness. We'll simply combine them and let the user see everything)
// We will prioritize the manual items at the start for their specific captions

const galleryItems = [
  {
    id: 1,
    category: "bedrooms",
    image: manualImages.bedroom,
    title: "غرفة نوم كلاسيكية فاخرة",
    caption: "تصميم كلاسيكي بخشب الجوز الطبيعي - صناعة تركية",
  },
  {
    id: 2,
    category: "living",
    image: manualImages.living,
    title: "طقم جلوس عصري",
    caption: "كنبات فاخرة بتصميم عصري وألوان دافئة",
  },
  {
    id: 3,
    category: "hotels",
    image: manualImages.hotel,
    title: "تجهيز غرفة فندقية",
    caption: "تجهيز كامل لأحد الفنادق - جودة عالية",
  },
  {
    id: 4,
    category: "wardrobes",
    image: manualImages.wardrobe,
    title: "خزانة ملابس واسعة",
    caption: "خزانة بأبواب سحابة وإضاءة داخلية",
  },
  {
    id: 5,
    category: "bedrooms",
    image: manualImages.bedroom,
    title: "غرفة نوم عصرية",
    caption: "تصميم مودرن بألوان هادئة ومريحة",
  },
  {
    id: 6,
    category: "hotels",
    image: manualImages.hotel,
    title: "جناح فندقي فاخر",
    caption: "تجهيز أجنحة VIP بأعلى المعايير",
  },
  ...dynamicGalleryItems.filter(item => {
    // Simple filter to avoid showing the exact same manual images if the glob picked them up
    // We compare generic filenames or just allow all "WhatsApp" images mostly
    return !Object.values(manualImages).includes(item.image);
  })
];

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const handlePrev = () => {
    if (selectedImage === null) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    setSelectedImage(filteredItems[prevIndex].id);
  };

  const handleNext = () => {
    if (selectedImage === null) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
    const nextIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    setSelectedImage(filteredItems[nextIndex].id);
  };

  const selectedItem = galleryItems.find(item => item.id === selectedImage);

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            أعمالنا
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            معرض الصور
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            شاهدوا نماذج من أعمالنا ومنتجاتنا الفاخرة
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedImage(item.id)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-background font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-background/80 text-sm">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && selectedItem && (
        <div className="fixed inset-0 z-50 bg-secondary/95 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 left-4 text-background hover:text-primary transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-background" />
          </button>

          <button
            onClick={handleNext}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-background" />
          </button>

          <div className="max-w-5xl w-full">
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="w-full max-h-[70vh] object-contain rounded-xl"
            />
            <div className="text-center mt-6">
              <h3 className="text-background text-2xl font-bold mb-2">{selectedItem.title}</h3>
              <p className="text-background/80">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
