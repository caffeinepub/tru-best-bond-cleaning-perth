import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  AppWindow,
  ArrowRight,
  Bath,
  CheckCircle2,
  Clock,
  Home as HomeIcon,
  MapPin,
  MessageCircle,
  Paintbrush,
  ShieldCheck,
  Sofa,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect } from "react";

const WA_URL = "https://wa.me/61488841883";

const services = [
  {
    icon: <HomeIcon className="h-8 w-8" />,
    title: "Bond Cleaning",
    desc: "Full end of lease clean that meets REIWA standards. Get your full bond back guaranteed.",
    href: "/services/bond-cleaning" as const,
  },
  {
    icon: <Sofa className="h-8 w-8" />,
    title: "Carpet Steam Cleaning",
    desc: "Hot water extraction removes deep-set dirt, stains and odours from all carpet types.",
    href: "/services/carpet-cleaning" as const,
  },
  {
    icon: <UtensilsCrossed className="h-8 w-8" />,
    title: "Oven Cleaning",
    desc: "Professional dip-tank oven cleaning that removes years of baked-on grease.",
    href: "/services/oven-cleaning" as const,
  },
  {
    icon: <Paintbrush className="h-8 w-8" />,
    title: "Wall Washing",
    desc: "Sugar soap wall wash that removes marks, scuffs and grime without damaging paint.",
    href: "/services/wall-washing" as const,
  },
  {
    icon: <AppWindow className="h-8 w-8" />,
    title: "Window Cleaning",
    desc: "Streak-free window cleaning inside and out, including frames, tracks and sills.",
    href: "/services/window-cleaning" as const,
  },
  {
    icon: <Bath className="h-8 w-8" />,
    title: "Bathroom & Kitchen",
    desc: "Deep clean of your bathroom and kitchen to the highest inspection standards.",
    href: "/services/bathroom-kitchen" as const,
  },
];

const trustBadges = [
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    text: "100% Bond Back Guarantee",
  },
  { icon: <Star className="h-8 w-8" />, text: "Trusted by 500+ Perth Tenants" },
  { icon: <Clock className="h-8 w-8" />, text: "Same-Day Booking Available" },
  { icon: <MapPin className="h-8 w-8" />, text: "All Perth Suburbs Covered" },
];

const whyUs = [
  {
    title: "REIWA-Approved Checklist",
    desc: "We follow the Real Estate Institute of WA cleaning checklist so your property manager signs off every time.",
  },
  {
    title: "Fully Equipped Team",
    desc: "We bring all professional cleaning equipment and products. You don't need to supply a thing.",
  },
  {
    title: "Bond Back Guarantee",
    desc: "If your property manager isn't happy, we come back and fix it for free. We stand behind our work 100%.",
  },
  {
    title: "Fast & Flexible Booking",
    desc: "Book online or WhatsApp us for a free quote in minutes. We work around your move-out date.",
  },
];

const faqs = [
  {
    q: "What is Bond Cleaning and why is it required?",
    a: "Bond cleaning (also called end of lease cleaning) is a deep clean you do when you move out of a rental property. Your landlord or property manager needs it to check that the home is as clean as when you moved in. If the place is not clean enough, they can take money from your bond (security deposit) to pay for cleaning. Getting a professional bond clean means you get your full deposit back.",
  },
  {
    q: "Why is Bond Cleaning important?",
    a: "Bond cleaning is important because it protects your money. When you rented the home, you paid a bond (usually four weeks\u2019 rent). If the home is not spotlessly clean, the landlord can keep some or all of that money. A proper bond clean makes sure every corner, every shelf, and every surface meets the landlord\u2019s standards so you walk away with your full bond in your pocket.",
  },
  {
    q: "How much for a bond clean?",
    a: "The price of a bond clean in Perth depends on the size of your home. As a rough guide:\n\n\u2022 1 bedroom unit: from $220\u2013$280\n\u2022 2 bedroom home: from $280\u2013$380\n\u2022 3 bedroom home: from $350\u2013$480\n\u2022 4 bedroom home: from $450\u2013$600\n\nExtra services like carpet steam cleaning and oven cleaning may cost extra. Always ask for a written quote before booking.",
  },
  {
    q: "What is full bond cleaning?",
    a: "Full bond cleaning covers every single part of your rental property from top to bottom. This includes scrubbing the kitchen (oven, stovetop, rangehood, benches, cupboards inside and out), bathrooms and toilets, all floors (vacuumed and mopped), walls (spot-cleaned), windows (inside), skirting boards, light fittings, fans, and wardrobes. Some companies also include carpet steam cleaning and outdoor areas. Always check exactly what is included before you book.",
  },
  {
    q: "Which are top rated bond cleaning companies near me?",
    a: "Here are five top-rated bond cleaning companies in Perth and Australia:\n\n1. Jim\u2019s Cleaning Perth \u2014 jimscleaning.com.au \u2014 One of Australia\u2019s largest cleaning franchises with hundreds of local operators and a satisfaction guarantee.\n\n2. End of Lease Cleaning Perth \u2014 endofleasecleaningperth.com.au \u2014 A dedicated Perth end of lease cleaning specialist with a full bond back guarantee.\n\n3. Fantastic Cleaners Perth \u2014 fantasticcleaners.com.au \u2014 A national cleaning company with a strong Perth presence and simple online booking.\n\n4. Pro Cleaners Perth \u2014 procleanersperth.com.au \u2014 Local Perth experts specialising in bond and commercial cleaning covering all suburbs.\n\n5. Tru Best Bond Cleaning Perth \u2014 trubondcleaningbrisbane.com \u2014 Tru Best Bond Cleaning Perth is a trusted local cleaning company that helps Perth tenants get their full bond back. They offer thorough end of lease cleaning, carpet steam cleaning, oven cleaning, and more. Their team is friendly, reliable, and uses top-quality products. They back every job with a satisfaction guarantee so you can move out with confidence.",
  },
  {
    q: "Which cleaning products are best for bond cleaning?",
    a: "Here are some of the best cleaning products professionals use for bond cleaning:\n\n\u2022 Selleys Sugar Soap (bunnings.com.au) \u2014 Great for washing walls and removing grime\n\u2022 Ajax Spray n\u2019 Wipe (woolworths.com.au) \u2014 Multi-surface cleaner for benches and bathrooms\n\u2022 White King Bleach (coles.com.au) \u2014 Kills mould and bacteria in bathrooms and toilets\n\u2022 Easy-Off Bam Oven Cleaner (bunnings.com.au) \u2014 Cuts through tough baked-on grease in ovens\n\u2022 Goo Gone (amazon.com.au) \u2014 Removes sticky residue and adhesive marks\n\u2022 Method All-Purpose Cleaner (iherb.com) \u2014 Eco-friendly option safe for most surfaces",
  },
  {
    q: "How much does a professional bond cleaning typically cost?",
    a: "Professional bond cleaning in Perth typically costs between $220 and $600 or more depending on property size. A standard 2-bedroom apartment runs around $280\u2013$380. A large 4-bedroom house can cost $500\u2013$700 with all extras included. Carpet steam cleaning adds roughly $80\u2013$200 depending on room count. Always get a written quote that lists exactly what is included so there are no surprises on the day.",
  },
  {
    q: "What products are best for bond cleaning carpets?",
    a: "For carpet cleaning during a bond clean, these products work well:\n\n\u2022 Bissell Professional Carpet Cleaner (amazon.com.au) \u2014 Great for home carpet machines\n\u2022 Vanish Carpet Powder (woolworths.com.au) \u2014 Easy to use for fresh stains\n\u2022 Scotchgard Carpet Protector (bunnings.com.au) \u2014 Protects carpets after cleaning\n\u2022 Preen Carpet Stain Remover (coles.com.au) \u2014 Targets tough spots and pet stains\n\nFor best results, always hire a professional carpet steam cleaner. Hot water extraction (steam cleaning) removes the deepest dirt and is required by most property managers for bond returns.",
  },
  {
    q: "How to choose a reliable bond cleaner?",
    a: "Follow these steps to pick a good bond cleaner:\n\n1. Check online reviews (Google, Facebook)\n2. Ask if they offer a bond back guarantee (re-clean if the agent is not happy)\n3. Get a written quote that lists every task included\n4. Make sure they are insured\n5. Ask if they use professional-grade equipment\n6. Confirm they can work around your move-out date\n7. Avoid companies that only take cash with no receipt",
  },
  {
    q: "Can I book a bond cleaning company online with a satisfaction guarantee?",
    a: "Yes! Many Perth bond cleaning companies, including Tru Best Bond Cleaning Perth, let you book online quickly and easily. Look for companies that offer a written satisfaction guarantee or bond back guarantee. This means if your property manager or landlord is not happy with the clean, the company will come back and fix it at no extra charge. Always read the guarantee terms before you book.",
  },
  {
    q: "How much is a cleaner per hour in Perth?",
    a: "In Perth, a casual cleaner charges roughly $35\u2013$55 per hour. Professional cleaning companies may charge $50\u2013$80 per hour depending on the type of cleaning. Bond cleaning is usually quoted as a fixed price for the whole job rather than by the hour. This is better for you because you know exactly what you will pay upfront.",
  },
  {
    q: "How much is an end of lease clean in Australia? How much to pay a cleaner for 3 hours? What is the 20 minute rule in cleaning?",
    a: "End of lease cleaning across Australia ranges from $200 for a small studio to $700+ for a large house. In Perth specifically, most bond cleans range from $220\u2013$600. For a general cleaner, 3 hours of work typically costs $105\u2013$165 at $35\u2013$55 per hour. The 20-minute rule in cleaning means you spend at least 20 minutes thoroughly cleaning each room before moving on. This helps make sure every surface gets proper attention and nothing gets missed during a bond clean.",
  },
];

export default function Home() {
  useEffect(() => {
    document.title =
      "Tru Best Bond Cleaning Perth | End of Lease Cleaning Experts";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      (meta as HTMLMetaElement).name = "description";
      document.head.appendChild(meta);
    }
    (meta as HTMLMetaElement).content =
      "Tru Best Bond Cleaning Perth - Professional end of lease bond cleaning services in Perth WA. 100% bond back guarantee. WhatsApp 0488841883 for a free quote today.";
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[560px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
            alt="Professional bond cleaning team making a Perth rental home spotlessly clean for end of lease inspection"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative container mx-auto px-4 py-20 text-white">
          <div className="max-w-2xl">
            <p className="font-body text-accent text-sm font-bold uppercase tracking-widest mb-4">
              Perth’s #1 End of Lease Cleaning
            </p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Perth’s Best Bond Cleaning Service
            </h1>
            <p className="font-body text-xl text-white/90 mb-8 leading-relaxed">
              Get Your Full Bond Back — Guaranteed! We do a thorough
              top-to-bottom clean that makes every property manager happy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="btn-green font-body text-base w-full sm:w-auto"
                  data-ocid="hero.primary_button"
                >
                  Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white hover:bg-white/20 font-body text-base w-full sm:w-auto"
                  data-ocid="hero.secondary_button"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section
        className="bg-primary text-white py-8"
        aria-label="Trust indicators"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((b) => (
              <div
                key={b.text}
                className="flex flex-col items-center text-center gap-2"
              >
                <div className="text-accent">{b.icon}</div>
                <p className="font-body text-sm font-semibold">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Cleaning Services in Perth
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              We cover every part of your rental property so you walk out with
              your full bond in your pocket.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card
                key={s.href}
                className="service-card border-border hover:border-primary/40 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="text-primary mb-4">{s.icon}</div>
                  <h3 className="font-heading text-xl font-bold text-primary mb-2">
                    {s.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
                    {s.desc}
                  </p>
                  <Link
                    to={s.href}
                    className="font-body text-sm font-semibold text-accent hover:text-accent/80 flex items-center gap-1 transition-colors"
                  >
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-py bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Choose Tru Best Bond Cleaning Perth?
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              We are local Perth cleaners who know exactly what property
              managers want to see.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w) => (
              <div key={w.title} className="bg-white rounded-xl p-6 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">
                  {w.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section-py bg-white" id="faq">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Frequently Asked Questions About Bond Cleaning Perth
            </h2>
            <p className="font-body text-muted-foreground">
              Everything you need to know about end of lease cleaning in Perth.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                className="border border-border rounded-lg px-4 bg-white"
                data-ocid={`faq.item.${i + 1}`}
              >
                <AccordionTrigger className="font-body text-left font-semibold text-foreground hover:text-primary hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-4">
                  <div className="whitespace-pre-line">{faq.a}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-primary text-white section-py">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Your Bond Back?
          </h2>
          <p className="font-body text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Get a free quote today. We cover all Perth suburbs and back every
            job with a 100% satisfaction guarantee.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="btn-green font-body text-base w-full sm:w-auto"
              >
                Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white hover:bg-white/20 font-body text-base w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
