import { Button } from "@/components/ui/button";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";

const WA_URL = "https://wa.me/61488841883";
const WA_PHONE = "0488 841 883";

const services = [
  { label: "Bond Cleaning", href: "/services/bond-cleaning" as const },
  {
    label: "Carpet Steam Cleaning",
    href: "/services/carpet-cleaning" as const,
  },
  { label: "Oven Cleaning", href: "/services/oven-cleaning" as const },
  { label: "Wall Washing", href: "/services/wall-washing" as const },
  { label: "Window Cleaning", href: "/services/window-cleaning" as const },
  { label: "Bathroom & Kitchen", href: "/services/bathroom-kitchen" as const },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path: string) => pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3"
            data-ocid="nav.home_link"
          >
            <img
              src="/assets/generated/logo-transparent.dim_300x100.png"
              alt="Tru Best Bond Cleaning Perth logo"
              className="h-10 w-auto object-contain"
            />
            <span className="hidden sm:block font-heading text-lg font-bold text-primary leading-tight">
              Tru Best Bond Cleaning
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            <Link
              to="/"
              className={`font-body text-sm font-semibold transition-colors ${
                isActive("/")
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
              data-ocid="nav.home_link"
            >
              Home
            </Link>

            {/* Services dropdown */}
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-1 font-body text-sm font-semibold text-foreground hover:text-primary transition-colors"
                onClick={() => setServicesOpen(!servicesOpen)}
                onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
                data-ocid="nav.services_link"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services <ChevronDown className="h-4 w-4" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-border z-50 py-1">
                  {services.map((s) => (
                    <Link
                      key={s.href}
                      to={s.href}
                      className="block px-4 py-2.5 text-sm font-body text-foreground hover:bg-secondary hover:text-primary transition-colors"
                      onClick={() => setServicesOpen(false)}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`font-body text-sm font-semibold transition-colors ${
                isActive("/about")
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
              data-ocid="nav.about_link"
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`font-body text-sm font-semibold transition-colors ${
                isActive("/contact")
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
              data-ocid="nav.contact_link"
            >
              Contact
            </Link>
          </nav>

          {/* Book Now CTA */}
          <div className="flex items-center gap-3">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <Button
                className="btn-green hidden md:flex items-center gap-2"
                data-ocid="nav.book_button"
              >
                <MessageCircle className="h-4 w-4" />
                Book Now
              </Button>
            </a>
            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-border px-4 py-4 space-y-2">
            <Link
              to="/"
              className="block py-2 font-body text-sm font-semibold text-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            <div className="py-2">
              <p className="font-body text-sm font-semibold text-muted-foreground mb-1">
                Services
              </p>
              {services.map((s) => (
                <Link
                  key={s.href}
                  to={s.href}
                  className="block pl-4 py-1.5 text-sm font-body text-foreground hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {s.label}
                </Link>
              ))}
            </div>
            <Link
              to="/about"
              className="block py-2 font-body text-sm font-semibold text-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block py-2 font-body text-sm font-semibold text-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                className="btn-green w-full mt-2"
                data-ocid="nav.book_button"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Book Now on WhatsApp
              </Button>
            </a>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <img
                src="/assets/generated/logo-transparent.dim_300x100.png"
                alt="Tru Best Bond Cleaning Perth footer logo"
                className="h-12 w-auto object-contain mb-3 brightness-0 invert"
              />
              <p className="font-body text-sm text-white/80 leading-relaxed">
                Perth’s trusted bond cleaning experts. We help tenants get their
                full bond back with professional end of lease cleaning.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="font-heading text-lg font-bold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 font-body text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/bond-cleaning"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Bond Cleaning
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/carpet-cleaning"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Carpet Cleaning
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/oven-cleaning"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Oven Cleaning
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-heading text-lg font-bold mb-4">
                Contact Us
              </h3>
              <div className="space-y-3 font-body text-sm">
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 flex-shrink-0" />
                  WhatsApp: {WA_PHONE}
                </a>
                <p className="text-white/60 text-xs italic">
                  Email not displayed for privacy
                </p>
                <p className="text-white/80">All Perth Suburbs, WA</p>
                <p className="text-white/80">Mon–Sun: 7am – 7pm</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-white/60 text-center">
              &copy; {new Date().getFullYear()} Tru Best Bond Cleaning Perth.
              All rights reserved.
            </p>
            <p className="font-body text-sm text-white/60 text-center">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 whatsapp-btn text-white rounded-full p-4 shadow-lg hover:scale-110 transition-transform flex items-center gap-2"
        aria-label="Chat on WhatsApp"
        data-ocid="whatsapp.floating_button"
      >
        <svg
          className="h-6 w-6"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="hidden sm:inline font-body text-sm font-semibold">
          Chat Now
        </span>
      </a>
    </div>
  );
}
