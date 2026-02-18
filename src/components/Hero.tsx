import { Button } from "./ui/button";
import { Play } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <picture>
          <source media="(orientation: portrait)" srcSet="/hero-portrait.png" />
          <img
            src="/hero-landscape.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-black/60" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <h1 className="text-5xl md:text-6xl mb-6 font-[Archivo_Black] text-[42px]">
          {t('heroTitle')}<br />{t('heroTitle2')}<br />{t('heroSubtitle')}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
          {t('heroDescription')}
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
            <a href="mailto:bones33prod@gmail.com">
              {t('getStarted')}
            </a>
          </Button>
          <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
            <a href="https://soundcloud.com/bones303" target="_blank" rel="noopener noreferrer">
              <Play className="size-4 mr-2" />
              {t('listenToExamples')}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}