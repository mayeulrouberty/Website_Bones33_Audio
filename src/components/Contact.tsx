import { Mail, Music } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useLanguage } from "../contexts/LanguageContext";

const FORMATS = ["WAV", "AIFF", "24-bit min", "Ableton Live"];
const PLUGINS = ["Fabfilter", "Valhalla", "Sooth2", "UAD", "T-Racks 5", "Brainworx", "iZotope"];

export function Contact() {
  const { language, t } = useLanguage();

  const info = language === 'en' ? {
    subtitle: "For any request, quote, or question: → project description + number of tracks + deadline",
    sendMessage: "Send me a message",
    clickToContact: "Click the button below to contact me via email",
    projectInfo: "For any project inquiry, please include:",
    projectItems: ["Project description", "Number of tracks", "Desired service", "Deadline"],
    contactButton: "Contact by email",
    contactInfoTitle: "Contact information",
    email: "Email",
    studio: "Studio",
    focusTitle: "Electronic music / Techno focus",
    focusDesc: "Specialized in club-oriented mixing with focus on sound system impact, groove clarity and low-end definition.",
    formatsTitle: "Accepted formats",
    formatsDesc: "We accept all professional audio formats:",
  } : {
    subtitle: "Pour toute demande, devis ou question : → description du projet + nombre de morceaux + délai",
    sendMessage: "Envoyez-moi un message",
    clickToContact: "Cliquez sur le bouton ci-dessous pour me contacter par email",
    projectInfo: "Pour toute demande de projet, merci d'inclure :",
    projectItems: ["Description du projet", "Nombre de morceaux", "Service souhaité", "Délai souhaité"],
    contactButton: "Contacter par email",
    contactInfoTitle: "Informations de contact",
    email: "Email",
    studio: "Studio",
    focusTitle: "Focus musique électronique / Techno",
    focusDesc: "Spécialisé dans le mixage orienté club avec attention particulière à l'impact sound system, la clarté du groove et la définition des basses.",
    formatsTitle: "Formats acceptés",
    formatsDesc: "Nous acceptons tous les formats audio professionnels :",
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">{t('contactTitle')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{info.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>{info.sendMessage}</CardTitle>
              <CardDescription>{info.clickToContact}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{info.projectInfo}</p>
              <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                {info.projectItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <Button className="w-full" asChild>
                <a href="mailto:bones33prod@gmail.com">
                  <Mail className="size-4 mr-2" />
                  {info.contactButton}
                </a>
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{info.contactInfoTitle}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Mail, label: info.email, value: "bones33prod@gmail.com" },
                  { icon: Music, label: info.studio, value: "Ableton Live" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{label}</p>
                      <p>{value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="mb-2">{info.focusTitle}</h3>
                <p className="text-primary-foreground/90">{info.focusDesc}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="mb-2">{info.formatsTitle}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{info.formatsDesc}</p>
                  <div className="flex flex-wrap gap-2">
                    {FORMATS.map((f) => <Badge key={f} variant="secondary">{f}</Badge>)}
                  </div>
                </div>
                <div>
                  <h3 className="mb-2">{t('pluginsUsed')}</h3>
                  <div className="flex flex-wrap gap-2">
                    {PLUGINS.map((p) => <Badge key={p} variant="secondary">{p}</Badge>)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
