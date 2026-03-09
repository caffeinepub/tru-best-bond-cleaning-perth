import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { useEffect } from "react";

const WA_URL = "https://wa.me/61488841883";

const suburbs = [
  "Perth CBD",
  "Fremantle",
  "Subiaco",
  "Cottesloe",
  "Claremont",
  "Nedlands",
  "Floreat",
  "Wembley",
  "Victoria Park",
  "South Perth",
  "Como",
  "Applecross",
  "Mount Pleasant",
  "Canning Vale",
  "Joondalup",
  "Osborne Park",
  "Inglewood",
  "Morley",
  "Midland",
  "Rockingham",
];

const values = [
  {
    icon: <Award className="h-8 w-8" />,
    title: "Honest",
    desc: "We give you a clear written quote upfront. No hidden fees, no nasty surprises on invoice day.",
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Thorough",
    desc: "We clean every corner, every shelf, every skirting board. Nothing gets missed because everything matters.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Reliable",
    desc: "We show up on time, do the job properly, and back it with our bond back guarantee. Simple as that.",
  },
];

const differentiators = [
  "REIWA cleaning checklist followed on every job",
  "Professional-grade equipment and products",
  "Bond back guarantee \u2014 we fix it free if needed",
  "Insured and experienced team",
  "Transparent written quotes \u2014 no hidden costs",
  "Flexible booking around your move-out date",
  "Before and after photos provided",
  "All Perth suburbs covered, 7 days a week",
];

export default function About() {
  useEffect(() => {
    document.title =
      "About Tru Best Bond Cleaning Perth | Local Perth Cleaners";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      (meta as HTMLMetaElement).name = "description";
      document.head.appendChild(meta);
    }
    (meta as HTMLMetaElement).content =
      "Learn about Tru Best Bond Cleaning Perth. Local Perth bond cleaners trusted by 500+ tenants. Honest, thorough, reliable end of lease cleaning with a 100% bond back guarantee.";
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            About Tru Best Bond Cleaning Perth
          </h1>
          <p className="font-body text-lg text-white/80 max-w-2xl">
            We are a local Perth cleaning team dedicated to helping tenants get
            their full bond back \u2014 every single time.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-py">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 font-body text-foreground leading-relaxed">
              <h2 className="font-heading text-3xl font-bold text-primary">
                Our Story
              </h2>
              <p>
                Tru Best Bond Cleaning Perth started with one simple goal: make
                moving out less stressful for Perth renters. We saw too many
                good tenants lose their hard-earned bond money because the clean
                was not up to scratch. We decided to do something about it.
              </p>
              <p>
                Today, we have helped over 500 Perth tenants get their full bond
                back. We cover every suburb from the CBD to the hills, from
                Joondalup in the north to Rockingham in the south. Our team
                knows exactly what property managers and landlords want to see
                \u2014 because we have done thousands of these cleans.
              </p>
              <p>
                We follow the Real Estate Institute of WA (REIWA) cleaning
                checklist on every single job. We bring all our own
                professional-grade equipment and products. You do not need to
                lift a finger. Just hand us the keys and focus on your move.
              </p>
              <p>
                Every job comes with our bond back guarantee. If your property
                manager is not happy, we come back and fix it for free. We stand
                behind our work 100%.
              </p>
            </div>
            <div className="bg-secondary rounded-2xl p-8 space-y-4">
              <div className="text-center">
                <p className="font-heading text-6xl font-bold text-primary">
                  500+
                </p>
                <p className="font-body text-muted-foreground">
                  Happy Perth Tenants
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white rounded-xl p-4">
                  <p className="font-heading text-3xl font-bold text-primary">
                    100%
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    Bond Back Guarantee
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <p className="font-heading text-3xl font-bold text-primary">
                    All
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    Perth Suburbs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-py bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-10">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-xl p-8 text-center shadow-xs"
              >
                <div className="text-primary flex justify-center mb-4">
                  {v.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {v.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="section-py">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-bold text-primary mb-3">
              We Cover All Perth Suburbs
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              No matter where you are in Perth, we can come to you. Here are
              just some of the areas we service:
            </p>
          </div>
          <div className="flex flex-wrap gap-2 justify-center max-w-3xl mx-auto">
            {suburbs.map((suburb) => (
              <span
                key={suburb}
                className="flex items-center gap-1.5 bg-secondary text-primary font-body text-sm px-3 py-1.5 rounded-full"
              >
                <MapPin className="h-3.5 w-3.5" />
                {suburb}
              </span>
            ))}
            <span className="font-body text-sm text-muted-foreground italic px-3 py-1.5">
              ...and many more!
            </span>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="section-py bg-secondary">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-primary mb-8 text-center">
            What Makes Us Different
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {differentiators.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-white rounded-lg px-4 py-3"
              >
                <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                <p className="font-body text-sm text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white section-py">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Ready to Book Your Bond Clean?
          </h2>
          <p className="font-body text-white/80 mb-8 max-w-xl mx-auto">
            Join 500+ happy Perth tenants who got their full bond back with Tru
            Best Bond Cleaning Perth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="btn-green font-body">
                Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white text-white hover:bg-white/20 font-body"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
