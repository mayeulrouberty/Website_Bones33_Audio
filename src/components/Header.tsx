import { Languages, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";
import { useState } from "react";

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fr' : 'en');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-[rgb(0,0,0)]">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 bg-[rgb(0,0,0)]">
        <div className="flex items-center gap-2 bg-[rgb(0,0,0)]">
          <img src="/logo.png" alt="33 Audio Services" className="h-10 w-auto" />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => scrollToSection("services")} 
            className="hover:text-primary transition-colors text-[rgb(255,255,255)]"
          >
            {t('services')}
          </button>
          <button 
            onClick={() => scrollToSection("tarifs")} 
            className="hover:text-primary transition-colors text-[rgb(255,255,255)]"
          >
            {t('pricing')}
          </button>
          <Button onClick={() => scrollToSection("contact")} className="text-[rgb(0,0,0)] bg-[rgb(255,255,255)]">
            {t('contact')}
          </Button>
          <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10">
            <a href="https://soundcloud.com/bones303" target="_blank" rel="noopener noreferrer">
              {t('listenToExamples')}
            </a>
          </Button>
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/20 hover:bg-white/10 transition-colors text-[rgb(255,255,255)]"
            aria-label="Change language"
          >
            <Languages className="size-4" />
            <span className="text-sm font-medium">{language.toUpperCase()}</span>
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[rgb(0,0,0)]">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <button 
              onClick={() => scrollToSection("services")} 
              className="text-left hover:text-primary transition-colors text-[rgb(255,255,255)] py-2"
            >
              {t('services')}
            </button>
            <button 
              onClick={() => scrollToSection("tarifs")} 
              className="text-left hover:text-primary transition-colors text-[rgb(255,255,255)] py-2"
            >
              {t('pricing')}
            </button>
            <Button onClick={() => scrollToSection("contact")} className="text-[rgb(0,0,0)] bg-[rgb(255,255,255)] w-full">
              {t('contact')}
            </Button>
            <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/10 w-full">
              <a href="https://soundcloud.com/bones303" target="_blank" rel="noopener noreferrer">
                {t('listenToExamples')}
              </a>
            </Button>
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-white/20 hover:bg-white/10 transition-colors text-[rgb(255,255,255)]"
              aria-label="Change language"
            >
              <Languages className="size-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}