import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { 
  Droplet, 
  Thermometer, 
  Wrench, 
  Clock, 
  Phone,
  ChevronRight,
  CheckCircle
} from "lucide-react";
import heroImage from "@/assets/images/hero-plumber.webp";
import heroDienstenImage from "@/assets/images/hero-diensten.webp";

const SERVICES = [
  {
    icon: Droplet,
    title: "Lekkage Reparatie",
    description: "Waterlekkages kunnen leiden tot waterschade en hoge kosten wanneer ze niet direct worden aangepakt. Onze loodgieters identificeren en repareren lekkages snel, zodat verdere schade wordt voorkomen."
  },
  {
    icon: Thermometer,
    title: "CV-ketel Onderhoud en Reparatie",
    description: "Een defecte cv-ketel in koude periodes is een noodgeval. Onze specialisten zorgen voor snelle reparatie of onderhoud, zodat uw verwarming weer optimaal functioneert."
  },
  {
    icon: Wrench,
    title: "Riool Ontstoppen",
    description: "Verstoppingen veroorzaken overlast en kunnen serieuze hygiëneproblemen geven. Wij ontstoppen uw riool snel en efficiënt met professionele apparatuur."
  },
  {
    icon: Droplet,
    title: "Sanitair Installatie en Reparatie",
    description: "Of het nu gaat om het installeren van nieuw sanitair of het herstellen van een defect: onze vakbekwame loodgieters staan voor u klaar."
  },
  {
    icon: Wrench,
    title: "Reparatie van Waterleidingen",
    description: "Beschadigde of gesprongen leidingen behandelen wij met spoed om wateroverlast te minimaliseren."
  }
];

const TRUST_POINTS = [
  "24/7 bereikbaar, ook ’s nachts, in het weekend en op feestdagen",
  "Snel ter plekke bij spoedeisende situaties",
  "Deskundige vakmensen met ervaring in uiteenlopende klussen",
  "Eerlijke en duidelijke tarieven zonder verrassingen"
];

const FAQ_ITEMS = [
  {
    question: "Welke spoedklussen lossen jullie op in Nijmegen?",
    answer: "We helpen onder meer bij lekkages, cv-ketelstoringen, verstopte rioleringen, sanitairproblemen en beschadigde of gesprongen waterleidingen."
  },
  {
    question: "In welke plaatsen is jullie spoedloodgieter actief?",
    answer: "We werken in Nijmegen, Arnhem en de regio daaromheen, waaronder Elst, Bemmel, Wijchen, Druten, Beuningen, Malden, Groesbeek en Lent."
  },
  {
    question: "Wanneer zijn jullie bereikbaar voor spoed?",
    answer: "U kunt ons 24 uur per dag, 7 dagen per week telefonisch bereiken, ook ’s nachts, in het weekend en op feestdagen, via 06-46352450."
  },
  {
    question: "Hoe worden de kosten voor spoedhulp bepaald?",
    answer: "De kosten hangen af van de aard van de klus en het tijdstip. Voor hulp buiten reguliere werktijden en in het weekend kan een toeslag gelden. Neem vooraf contact op voor een prijsindicatie en vraag om een prijsopgave voordat het werk begint."
  }
];

export default function HomePage() {
  return (
    <Layout>
      <SEO
        title="Spoed Loodgieter Nijmegen | 24/7 Expert Hulp"
        description="Spoed loodgieter nodig in Nijmegen? Wij staan 24/7 klaar voor lekkages, cv-ketelproblemen, verstoppingen en andere spoedklussen. Bel direct."
        canonical="/"
        breadcrumbs={[
          { name: "Home", url: "/" }
        ]}
        schemaMarkup={[
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": FAQ_ITEMS.map((item) => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            }))
          }
        ]}
      />

      <section className="relative min-h-[85vh] flex items-center">
        <img
          src={heroImage}
          alt="Loodgieter Nijmegen spoed - ervaren loodgieter repareert lekkage bij spoedklus in Nijmegen, 24 uur per dag beschikbaar"
          className="absolute inset-0 w-full h-full object-cover"
          {...{ fetchpriority: "high" } as any}
          decoding="async"
          width={1408}
          height={768}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-8 border border-white/20">
              <Clock className="w-4 h-4" />
              <span>24/7 Spoedservice Beschikbaar</span>
            </div>
            
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white drop-shadow-lg"
              data-testid="text-hero-title"
            >
              Spoed Loodgieter Nijmegen - 24/7 Expert Hulp
            </h1>
            
            <p 
              className="text-lg sm:text-xl text-white/85 max-w-2xl mb-10 leading-relaxed"
              data-testid="text-hero-subtitle"
            >
              Wanneer u te maken krijgt met een urgent loodgietersprobleem in Nijmegen, is het belangrijk om snel, betrouwbaar en professioneel geholpen te worden. Wij staan 24/7 klaar om uw spoedklus met precisie en vakmanschap uit te voeren.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a href="tel:+31646352450" data-testid="button-hero-call">
                <Button size="lg" className="gap-2 min-w-[200px]">
                  <Phone className="w-5 h-5" />
                  Bel Direct: 06-46352450
                </Button>
              </a>
              <Link href="/diensten" data-testid="button-hero-services">
                <Button size="lg" variant="outline" className="gap-2 min-w-[200px] bg-white/10 backdrop-blur-sm border-white/30 text-white">
                  Bekijk Onze Diensten
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/20 flex-wrap">
              <div className="flex items-center gap-2 text-white/80">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-sm font-medium">24/7 Spoedhulp</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <CheckCircle className="w-5 h-5 text-white" />
                <span className="text-sm font-medium">Snel ter plaatse</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-card" id="over">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-about-title">
              Betrouwbare Service in Nijmegen en Omgeving
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-description">
              Onze loodgietersdienst is lokaal verankerd in Nijmegen en omgeving. Of u nu in het centrum woont of in omliggende wijken, wij zijn er snel bij. Wij combineren lokale kennis met landelijke servicekwaliteit.
            </p>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28" id="diensten">
        <img
          src={heroDienstenImage}
          alt="Overzicht loodgietersdiensten Nijmegen - ontstopping, lekkage reparatie en CV ketel reparatie in regio Arnhem-Nijmegen"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          width={1408}
          height={768}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/75" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white drop-shadow-lg">
              Onze Loodgietersdiensten in Arnhem-Nijmegen
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Wij bieden een breed scala aan spoedloodgietersdiensten, zodat u altijd op ons kunt rekenen.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
                <Link href="/diensten" key={index} className="h-full">
                <Card 
                  className="p-6 text-center hover-elevate transition-all duration-300 h-full cursor-pointer bg-white/10 backdrop-blur-sm border-white/20"
                  data-testid={`card-service-${index}`}
                >
                  <div className="w-14 h-14 mx-auto mb-5 bg-white/15 rounded-md flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-white">{service.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link href="/diensten" data-testid="link-all-services">
              <Button variant="outline" className="gap-2 bg-white/10 backdrop-blur-sm border-white/30 text-white">
                Alle diensten bekijken
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Wat Kost een Spoed Loodgieter in Nijmegen?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              De kosten voor een spoedloodgieter in Nijmegen kunnen variëren afhankelijk van de aard van het probleem en het tijdstip van de oproep. Spoeddiensten buiten reguliere werktijden of in het weekend kunnen een toeslag bevatten. Neem contact met ons op voor een indicatie van onze tarieven en een heldere prijsopgave.
            </p>
            <Link href="/contact" className="inline-flex mt-8">
              <Button variant="outline" className="gap-2">
                Vraag een prijsopgave aan
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Waarom Kiezen voor Onze Spoed Loodgieter?
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Heeft u met spoed een loodgieter in Nijmegen nodig? Wij helpen u dag en nacht met deskundig advies en snelle service.
              </p>
              <ul className="space-y-4">
                {TRUST_POINTS.map((point, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`text-trust-${index}`}>
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card className="p-8 sm:p-10 bg-primary/5">
              <h3 className="text-2xl font-semibold mb-4">Actief in Nijmegen en omgeving</h3>
              <p className="text-muted-foreground leading-relaxed">
                Of u nu in het centrum woont of in een van de omliggende wijken, onze loodgieters staan klaar om u snel te helpen. We combineren lokale kennis met landelijke servicekwaliteit.
              </p>
              <Link href="/diensten" className="inline-flex mt-6">
                <Button className="gap-2">
                  Bekijk onze loodgietersdiensten
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Veelgestelde Vragen over Spoedloodgieters in Nijmegen
              </h2>
              <p className="text-lg text-muted-foreground">
                Praktische informatie over spoedklussen, werkgebied, bereikbaarheid en kosten.
              </p>
            </div>
            <div className="space-y-4">
              {FAQ_ITEMS.map((item) => (
                <details key={item.question} className="group rounded-lg border border-border bg-background p-5">
                  <summary className="cursor-pointer font-semibold marker:text-primary">
                    {item.question}
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Meer weten? Bekijk onze <Link href="/diensten" className="text-primary underline underline-offset-4">diensten</Link> of <Link href="/contact" className="text-primary underline underline-offset-4">neem contact op</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Direct een Spoed Loodgieter in Nijmegen Nodig?
            </h2>
            <p className="text-muted-foreground mb-8">
              Heeft u direct een spoedloodgieter nodig in Nijmegen? Bel ons. Wij adviseren u snel en bespreken met u welke hulp nodig is.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+31646352450" data-testid="button-cta-call">
                <Button size="lg" className="gap-2">
                  <Phone className="w-5 h-5" />
                  06-46352450
                </Button>
              </a>
              <Link href="/contact" data-testid="button-cta-contact">
                <Button size="lg" variant="outline" className="gap-2">
                  Contact Opnemen
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
