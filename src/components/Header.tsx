import { Phone, MessageCircle, MapPin, Mail, Clock, ChevronLeft, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "الرئيسية", href: "#" },
    { label: "من نحن", href: "#about" },
    { label: "خدماتنا", href: "#services" },
    { label: "المنتجات", href: "#products" },
    { label: "معرض الصور", href: "#gallery" },
    { label: "اتصل بنا", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="bg-secondary text-secondary-foreground py-2">
        <div className="container-custom flex flex-wrap items-center justify-between gap-2 px-4 text-sm">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:+9647801378739" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Phone className="w-3 h-3" />
              <span>0780 137 8739</span>
            </a>
            <a href="mailto:jaafers.hamza@yahoo.com" className="hidden sm:flex items-center gap-1 hover:text-primary transition-colors">
              <Mail className="w-3 h-3" />
              <span>jaafers.hamza@yahoo.com</span>
            </a>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>السبت - الخميس: 9 صباحاً - 9 مساءً</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-custom px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">سما</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground leading-tight">سما البصرة</h1>
              <p className="text-xs text-muted-foreground">للأثاث الفاخر</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="whatsapp" size="sm" asChild>
              <a href="https://wa.me/9647801378739" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" />
                واتساب
              </a>
            </Button>
            <Button variant="default" size="sm" asChild>
              <a href="tel:+9647801378739">
                <Phone className="w-4 h-4" />
                اتصل الآن
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-2 mt-4">
                <Button variant="whatsapp" size="sm" className="flex-1" asChild>
                  <a href="https://wa.me/9647801378739" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" />
                    واتساب
                  </a>
                </Button>
                <Button variant="default" size="sm" className="flex-1" asChild>
                  <a href="tel:+9647801378739">
                    <Phone className="w-4 h-4" />
                    اتصل الآن
                  </a>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
