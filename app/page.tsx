import Link from "next/link";
import { Header } from "@/components/organisms/Header";
import { HeroSection } from "@/components/organisms/HeroSection";
import { Footer } from "@/components/organisms/Footer";
import { Button } from "@/components/atoms/Button";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />

        {/* Featured Projects Section - Mobile optimized */}
        <section
          className="bg-muted/30 px-4 py-10"
          aria-labelledby="featured-heading"
        >
          <div className="text-center">
            <h2
              id="featured-heading"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Projets en vedette
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
              Decouvrez les projets les plus populaires
            </p>
          </div>

          {/* Projects preview - Mobile grid */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] animate-pulse rounded-lg bg-muted"
                aria-hidden="true"
              />
            ))}
          </div>

          <div className="mt-6 text-center">
            <Button variant="outline" size="lg" fullWidth asChild>
              <Link href="/awards">
                Voir tous les projets
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* How it works section - Mobile optimized */}
        <section
          className="px-4 py-10"
          aria-labelledby="how-it-works-heading"
        >
          <div className="text-center">
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Comment ca marche ?
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
              Participez en 3 etapes simples
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {[
              {
                step: "1",
                title: "Inscrivez-vous",
                description:
                  "Utilisez votre email HELMo pour recevoir vos 10 000 Helmoney.",
              },
              {
                step: "2",
                title: "Decouvrez",
                description:
                  "Parcourez les projets des etudiants et alumni.",
              },
              {
                step: "3",
                title: "Votez !",
                description:
                  "Repartissez vos Helmoney entre vos projets favoris.",
              },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8">
            <Button variant="award" size="lg" fullWidth asChild>
              <Link href="/vote">
                Commencer maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
