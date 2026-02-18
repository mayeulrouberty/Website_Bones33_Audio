import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Tech } from "./components/Tech";
import { Pricing } from "./components/Pricing";
import { Contact } from "./components/Contact";
import { useEffect } from "react";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";

function AppContent() {
  const { t } = useLanguage();
  
  // Update page title dynamically
  useEffect(() => {
    document.title = "33 Audio Services - Professional Mixing & Mastering for Electronic Music | Ableton Live Studio";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Tech />
        <Pricing />
        <Contact />
      </main>
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} 33 Audio Services. {t('allRightsReserved')}</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}