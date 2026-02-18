import { useLanguage } from "../contexts/LanguageContext";
import { Badge } from "./ui/badge";

const PLUGINS = ["Fabfilter", "Valhalla", "Sooth2", "UAD", "T-Racks 5", "Brainworx", "iZotope"];

export function Tech() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl mb-4">{t('workingWith')}</h2>
          <p className="text-muted-foreground">{t('abletonLive')}</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center mb-6">{t('pluginsUsed')}</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {PLUGINS.map((plugin) => (
              <Badge key={plugin} variant="outline" className="px-4 py-2 text-sm">
                {plugin}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
