import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "./ui/carousel";
import { useLanguage } from "../contexts/LanguageContext";
import { useState, useEffect } from "react";
import type { CarouselApi } from "./ui/carousel";

export function Pricing() {
  const { language, t } = useLanguage();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);
  
  const pricingPlans = language === 'en' ? [
    {
      name: "Mixing (finished track)",
      price: "from €80",
      unit: "/ track mini",
      description: "For already arranged tracks",
      features: [
        "Gain balancing",
        "EQ, compression, saturation",
        "Spatial processing (stereo / depth)",
        "Automation",
        "Club / streaming optimization",
        "1 revision included"
      ]
    },
    {
      name: "Mastering",
      price: "€20",
      unit: "/ track",
      description: "Final audio optimization",
      features: [
        "Stereo mastering",
        "Multiband compression",
        "Final EQ",
        "Loudness optimization",
        "All format delivery",
        "1 revision included"
      ]
    },
    {
      name: "Stem Mastering",
      price: "€50",
      unit: "/ track",
      description: "From stems (drums, bass, synths, FX, etc.)",
      features: [
        "Full gain rebalance",
        "Group processing",
        "Glue and overall cohesion",
        "Club optimization",
        "1 revision included",
        "Depending on complexity"
      ]
    },
    {
      name: "Arrangement & finishing",
      price: "from €100",
      unit: "/ track mini",
      description: "For works in progress or blocked tracks",
      features: [
        "Structure (intro, breaks, drops, outro)",
        "Dynamics and variations",
        "Transitions and FX",
        "Groove reinforcement",
        "Mix preparation",
        "Quote depending on intervention level"
      ]
    },
    {
      name: "Mix + Arrangement",
      price: "from €170",
      unit: "/ track",
      description: "Complete artistic and technical work",
      features: [
        "Arrangement work (structure, groove, transitions)",
        "Light sound design if needed",
        "Full club-oriented mixing",
        "1 to 2 revisions included",
        "Quote depending on intervention level"
      ],
      highlighted: true
    },
    {
      name: "Artistic support",
      price: "from €25",
      unit: "/ hour",
      description: "Personalized project follow-up",
      features: [
        "Detailed artistic feedback",
        "Sound direction guidance",
        "Arrangement / mix advice",
        "Exchange sessions (video call or in person)",
        "Or project-based package"
      ]
    },
    {
      name: "Ableton Live Lessons",
      price: "€30",
      unit: "/ hour",
      description: "From beginner to intermediate level",
      features: [
        "Private lessons",
        "Production basics",
        "Mixing techniques",
        "Workflow optimization",
        "Personalized guidance",
        "Video call or in person"
      ]
    }
  ] : [
    {
      name: "Mixage (morceau finalisé)",
      price: "à partir de €80",
      unit: "/ morceau mini",
      description: "Pour les morceaux déjà arrangés",
      features: [
        "Équilibrage des niveaux",
        "EQ, compression, saturation",
        "Traitement spatial (stéréo / profondeur)",
        "Automations",
        "Optimisation club / streaming",
        "1 révision incluse"
      ]
    },
    {
      name: "Mastering",
      price: "€20",
      unit: "/ morceau",
      description: "Optimisation audio finale",
      features: [
        "Mastering stéréo",
        "Compression multiband",
        "EQ finale",
        "Optimisation du loudness",
        "Livraison tous formats",
        "1 révision incluse"
      ]
    },
    {
      name: "Stem Mastering",
      price: "€50",
      unit: "/ morceau",
      description: "À partir des stems (drums, bass, synths, FX, etc.)",
      features: [
        "Rééquilibrage complet des niveaux",
        "Traitement par groupes",
        "Cohésion et glue d'ensemble",
        "Optimisation club",
        "1 révision incluse",
        "Selon la complexité"
      ]
    },
    {
      name: "Arrangement & finalisation",
      price: "dès €100",
      unit: "/ morceau mini",
      description: "Pour les morceaux en cours ou bloqués",
      features: [
        "Structure (intro, breaks, drops, outro)",
        "Dynamique et variations",
        "Transitions et FX",
        "Renforcement du groove",
        "Préparation du mix",
        "Devis selon niveau d'intervention"
      ]
    },
    {
      name: "Mix + Arrangement",
      price: "dès €170",
      unit: "/ morceau",
      description: "Travail artistique et technique complet",
      features: [
        "Travail d'arrangement (structure, groove, transitions)",
        "Sound design léger si besoin",
        "Mixage complet orienté club",
        "1 à 2 révisions incluses",
        "Devis selon niveau d'intervention"
      ],
      highlighted: true
    },
    {
      name: "Accompagnement artistique",
      price: "dès €25",
      unit: "/ heure",
      description: "Suivi de projet personnalisé",
      features: [
        "Feedback artistique détaillé",
        "Guidance sur la direction sonore",
        "Conseils arrangement / mix",
        "Sessions d'échange (visio ou en personne)",
        "Ou forfait sur projet"
      ]
    },
    {
      name: "Leçons Ableton Live",
      price: "€30",
      unit: "/ heure",
      description: "Du débutant au niveau intermédiaire",
      features: [
        "Leçons privées",
        "Bases de production",
        "Techniques de mixage",
        "Optimisation du workflow",
        "Guidance personnalisée",
        "Visio ou en personne"
      ]
    }
  ];

  const additionalInfo = language === 'en' ? {
    title: "Additional Information",
    negotiable: {
      title: "Pricing flexibility",
      items: [
        "All prices are negotiable depending on project scope",
        "Custom packages available for specific needs",
        "Don't hesitate to discuss your budget"
      ]
    },
    revisions: {
      title: "Revisions",
      items: [
        "1 revision included in each package",
        "Additional revision: €20"
      ]
    },
    epPacks: {
      title: "EP packs (examples)",
      items: [
        "Multiple tracks pricing available",
        "Let's discuss your project together"
      ]
    },
    requirements: {
      title: "What is required upfront",
      items: [
        "WAV / AIFF files, minimum 24-bit",
        "Recommended headroom: -6 dB",
        "BPM and key if possible",
        "Sound references (optional but recommended)"
      ]
    },
    turnaround: {
      title: "Turnaround time",
      items: [
        "3 to 7 days per track depending on schedule",
        "Adjustable deadlines in case of urgency"
      ]
    }
  } : {
    title: "Informations complémentaires",
    negotiable: {
      title: "Flexibilité des prix",
      items: [
        "Tous les prix sont négociables selon l'envergure du projet",
        "Forfaits personnalisés disponibles selon vos besoins",
        "N'hésitez pas à discuter de votre budget"
      ]
    },
    revisions: {
      title: "Révisions",
      items: [
        "1 révision incluse dans chaque package",
        "Révision supplémentaire : 20€"
      ]
    },
    epPacks: {
      title: "Packs EP (exemples)",
      items: [
        "Tarifs pour plusieurs morceaux disponibles",
        "Discutons ensemble de votre projet"
      ]
    },
    requirements: {
      title: "Ce qu'il faut fournir",
      items: [
        "Fichiers WAV / AIFF, minimum 24-bit",
        "Headroom recommandé : -6 dB",
        "BPM et tonalité si possible",
        "Références sonores (optionnel mais recommandé)"
      ]
    },
    turnaround: {
      title: "Délais de livraison",
      items: [
        "3 à 7 jours par morceau selon le planning",
        "Délais ajustables en cas d'urgence"
      ]
    }
  };

  const popularText = language === 'en' ? 'Popular' : 'Populaire';
  const getStartedText = language === 'en' ? 'Get started' : 'Commencer';

  return (
    <section id="tarifs" className="py-20 bg-[rgb(0,0,0)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">{t('pricingTitle')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('pricingSubtitle')}
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto px-12">
          <Carousel
            setApi={setApi}
            opts={{ align: "center", loop: true }}
            className="w-full"
          >
            <CarouselContent>
              {pricingPlans.map((plan, index) => (
                <CarouselItem key={index} className="md:basis-1/2">
                  <Card className={`relative h-full ${plan.highlighted ? 'border-primary shadow-lg' : ''}`}>
                    {plan.highlighted && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black px-3 py-1 rounded-full text-sm font-medium">
                        {popularText}
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="mt-4">
                        <span className="text-3xl">{plan.price}</span>
                        <span className="text-muted-foreground ml-2 text-sm">{plan.unit}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="size-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="w-full"
                        variant={plan.highlighted ? "default" : "outline"}
                        asChild
                      >
                        <a href="mailto:bones33prod@gmail.com">
                          {getStartedText}
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-white/20 text-white hover:bg-white/10" />
            <CarouselNext className="border-white/20 text-white hover:bg-white/10" />
          </Carousel>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                className={`h-1.5 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
        
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="bg-muted/20">
            <CardHeader>
              <CardTitle>{additionalInfo.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="mb-2">{additionalInfo.negotiable.title}</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {additionalInfo.negotiable.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="mb-2">{additionalInfo.revisions.title}</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {additionalInfo.revisions.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="mb-2">{additionalInfo.epPacks.title}</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {additionalInfo.epPacks.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="mb-2">{additionalInfo.requirements.title}</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {additionalInfo.requirements.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="mb-2">{additionalInfo.turnaround.title}</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {additionalInfo.turnaround.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}