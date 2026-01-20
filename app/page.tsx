import { Header } from "@/components/organisms/Header";
import { HeroSection } from "@/components/organisms/HeroSection";
import { Footer } from "@/components/organisms/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />

        {/* Featured Projects Section - Placeholder */}
        <section
          className="bg-muted/30 py-16 sm:py-24"
          aria-labelledby="featured-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2
                id="featured-heading"
                className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Projets en vedette
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Decouvrez les projets les plus populaires de cette edition
              </p>
            </div>

            {/* Projects grid placeholder */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/3] animate-pulse rounded-xl bg-muted"
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="/awards"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Voir tous les projets
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* How it works section */}
        <section
          className="py-16 sm:py-24"
          aria-labelledby="how-it-works-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2
                id="how-it-works-heading"
                className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Comment ca marche ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Participez en 3 etapes simples
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Inscrivez-vous",
                  description:
                    "Creez votre compte avec votre email HELMo pour recevoir vos 10 000 Helmoney.",
                },
                {
                  step: "2",
                  title: "Decouvrez les projets",
                  description:
                    "Parcourez les projets soumis par les etudiants et alumni de HELMo.",
                },
                {
                  step: "3",
                  title: "Votez !",
                  description:
                    "Repartissez vos Helmoney entre vos projets favoris pour les soutenir.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
