import { Headphones, Music, Mic, Sliders, Users, GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { useLanguage } from "../contexts/LanguageContext";

export function Services() {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Sliders,
      title: t('mixingTitle'),
      description: t('mixingDesc'),
    },
    {
      icon: Headphones,
      title: t('masteringTitle'),
      description: t('masteringDesc'),
    },
    {
      icon: Music,
      title: t('stemMixTitle'),
      description: t('stemMixDesc'),
    },
    {
      icon: Mic,
      title: t('arrangementTitle'),
      description: t('arrangementDesc'),
    },
    {
      icon: Users,
      title: t('artisticSupportTitle'),
      description: t('artisticSupportDesc'),
    },
    {
      icon: GraduationCap,
      title: t('abletonLessonsTitle'),
      description: t('abletonLessonsDesc'),
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30 bg-[rgb(0,0,0)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">{t('servicesTitle')}</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {t('servicesSubtitle')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="bg-card/50 border-border/50">
                <CardHeader>
                  <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}