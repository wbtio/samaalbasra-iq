import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProductsSection from "@/components/ProductsSection";
import WhyUsSection from "@/components/WhyUsSection";
import B2BSection from "@/components/B2BSection";
import InstallmentSection from "@/components/InstallmentSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>سما البصرة للأثاث | غرف نوم وتجهيز فنادق منذ 1985</title>
        <meta 
          name="description" 
          content="سما البصرة للأثاث - خبرة 40 عاماً في غرف النوم والأثاث الفاخر. تجهيز فنادق وشركات، توصيل وتركيب، صيانة سنة، تقسيط بالكي كارت." 
        />
        <meta name="keywords" content="أثاث البصرة، غرف نوم، تجهيز فنادق، أثاث عراقي، سما البصرة" />
        <link rel="canonical" href="https://sama-albasra.com" />
        <html lang="ar" dir="rtl" />
      </Helmet>

      <div className="min-h-screen font-cairo">
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <ProductsSection />
          <WhyUsSection />
          <B2BSection />
          <InstallmentSection />
          <GallerySection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
