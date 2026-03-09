import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { useEffect } from "react";

const WA_URL = "https://wa.me/61488841883";

interface PriceItem {
  label: string;
  price: string;
}

interface ServiceTemplateProps {
  metaTitle: string;
  metaDesc: string;
  heading: string;
  subheading: string;
  image: string;
  imageAlt: string;
  description: React.ReactNode;
  included: string[];
  priceItems: PriceItem[];
}

export default function ServiceTemplate({
  metaTitle,
  metaDesc,
  heading,
  subheading,
  image,
  imageAlt,
  description,
  included,
  priceItems,
}: ServiceTemplateProps) {
  useEffect(() => {
    document.title = metaTitle;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      (meta as HTMLMetaElement).name = "description";
      document.head.appendChild(meta);
    }
    (meta as HTMLMetaElement).content = metaDesc;
  }, [metaTitle, metaDesc]);

  return (
    <article>
      {/* Hero banner */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            {heading}
          </h1>
          <p className="font-body text-lg text-white/80 max-w-2xl">
            {subheading}
          </p>
        </div>
      </section>

      <section className="section-py">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div className="rounded-xl overflow-hidden shadow-card">
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-80 object-cover"
                loading="lazy"
              />
            </div>

            {/* Description */}
            <div className="font-body text-foreground leading-relaxed space-y-4">
              {description}
            </div>
          </div>
        </div>
      </section>

      {/* What's included + pricing */}
      <section className="bg-secondary section-py">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Included */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">
                What's Included
              </h2>
              <ul className="space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">
                Price Guide
              </h2>
              <div className="space-y-3">
                {priceItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between bg-white rounded-lg px-4 py-3 shadow-xs"
                  >
                    <span className="font-body text-sm font-semibold text-foreground">
                      {item.label}
                    </span>
                    <span className="font-body text-sm font-bold text-primary">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-body text-xs text-muted-foreground mt-3">
                * Prices are a guide. Contact us for an exact quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
            Ready to Book?
          </h2>
          <p className="font-body text-muted-foreground mb-8 max-w-xl mx-auto">
            Get a free quote today. We cover all Perth suburbs and back every
            job with a satisfaction guarantee.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 font-body"
              >
                Book This Service <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="btn-green font-body">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
