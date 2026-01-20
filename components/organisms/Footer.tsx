import Link from "next/link";
import { Trophy, Heart } from "lucide-react";

const footerLinks = {
  navigation: [
    { href: "/", label: "Accueil" },
    { href: "/awards", label: "Projets" },
    { href: "/submit", label: "Soumettre" },
    { href: "/vote", label: "Voter" },
  ],
  legal: [
    { href: "/privacy", label: "Confidentialite" },
    { href: "/terms", label: "Conditions" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold"
              aria-label="HELMo Entrepreneurship Award - Accueil"
            >
              <Trophy className="h-6 w-6 text-primary" aria-hidden="true" />
              <span>
                <span className="text-gradient-helmo">HELMo</span>
                <span className="text-muted-foreground"> Award</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              Celebrons l&apos;entrepreneuriat et l&apos;innovation au sein de
              la communaute HELMo.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h2>
            <nav aria-label="Navigation du pied de page" className="mt-4">
              <ul className="space-y-2">
                {footerLinks.navigation.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Legal
            </h2>
            <nav aria-label="Liens legaux" className="mt-4">
              <ul className="space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-border pt-8">
          <p className="flex flex-wrap items-center justify-center gap-1 text-center text-sm text-muted-foreground">
            <span>&copy; {currentYear} HELMo Entrepreneurship Award.</span>
            <span>Fait avec</span>
            <Heart
              className="h-4 w-4 fill-destructive text-destructive"
              aria-label="amour"
            />
            <span>par les etudiants de HELMo.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
