import Link from "next/link";
import { Youtube, Linkedin, Instagram, Phone, MapPin, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const quickLinks = [
  { href: "/csr", label: "For CSR Teams" },
  { href: "/restaurants", label: "For Restaurants" },
  { href: "/about", label: "About Trust" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    name: "YouTube",
    href: "https://youtube.com/@bhamashatrust",
    icon: Youtube,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/bhamashatrust",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/bhamashatrust",
    icon: Instagram,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Trust Details */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Bhamasha Trust</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Turning surplus food into life. We rescue, donate, and transform
              food waste into meaningful impact.
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[var(--bhamasha-primary)] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  403, 4th Floor, 'Samruddhi', Opp. Old High Court, B/H Navdeep Bldg., Navrangpura, Ahmedabad-380014
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[var(--bhamasha-primary)] flex-shrink-0" />
                <a 
                  href="tel:+917202033384" 
                  className="text-xs text-muted-foreground hover:text-[var(--bhamasha-primary)] transition-colors"
                >
                  +91 72020 33384
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-[var(--bhamasha-primary)] flex-shrink-0" />
                <a 
                  href="https://wa.me/917202033384" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-[var(--bhamasha-primary)] transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Registered under the Indian Trusts Act, 1882
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[var(--bhamasha-primary)] transition-colors"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* CSR Compliance */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">
              CSR Compliance
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Bhamasha Trust provides transparent reporting, impact dashboards,
              and documentation to help companies fulfill their CSR obligations
              under Section 135 of the Companies Act, 2013.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} Bhamasha Trust. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground text-center md:text-right">
              Tagline: <span className="font-medium">Turning surplus food into life!</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

