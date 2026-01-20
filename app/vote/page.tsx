"use client";

import * as React from "react";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Badge } from "@/components/atoms/Badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/molecules/Card";
import { Sparkles, Trophy, ArrowRight, Check } from "lucide-react";

export default function VotePage() {
  const [step, setStep] = React.useState<"login" | "voting" | "success">("login");
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = React.useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Le prenom est requis";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Le nom est requis";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!formData.email.includes("@") || !formData.email.includes("helmo")) {
      newErrors.email = "Utilisez votre email HELMo (@student.helmo.be ou @helmo.be)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setStep("success");
  };

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-gradient-hero">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
          {step === "login" && (
            <Card className="shadow-xl">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Trophy className="h-8 w-8 text-primary" aria-hidden="true" />
                </div>
                <CardTitle as="h2" className="text-2xl">
                  Recuperez vos Helmoney
                </CardTitle>
                <CardDescription className="text-base">
                  Connectez-vous avec votre compte HELMo pour recevoir{" "}
                  <strong className="text-primary">10 000 Helmoney</strong> et
                  commencer a voter pour vos projets preferes.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Prenom"
                      placeholder="Ex: Marie"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      errorMessage={errors.firstName}
                      isRequired
                    />
                    <Input
                      label="Nom"
                      placeholder="Ex: Dupont"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      errorMessage={errors.lastName}
                      isRequired
                    />
                  </div>

                  <Input
                    label="Email HELMo"
                    type="email"
                    placeholder="prenom.nom@student.helmo.be"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    errorMessage={errors.email}
                    helperText="Utilisez votre adresse email HELMo officielle"
                    isRequired
                  />

                  <Button
                    type="submit"
                    variant="award"
                    size="xl"
                    fullWidth
                    isLoading={isLoading}
                    loadingText="Verification..."
                    rightIcon={<ArrowRight className="h-5 w-5" />}
                  >
                    Recuperer mes 10 000 Helmoney
                  </Button>
                </form>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                  En continuant, vous acceptez les conditions d&apos;utilisation et la
                  politique de confidentialite du HELMo Entrepreneurship Award.
                </p>
              </CardContent>
            </Card>
          )}

          {step === "success" && (
            <Card className="shadow-xl">
              <CardContent className="py-12 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--success)]/10">
                  <Check
                    className="h-10 w-10 text-[var(--success)]"
                    aria-hidden="true"
                  />
                </div>

                <h1 className="font-display text-3xl font-bold">
                  Felicitations, {formData.firstName} !
                </h1>

                <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
                  Vous avez recu vos{" "}
                  <strong className="text-primary">10 000 Helmoney</strong>.
                  Utilisez-les pour voter pour vos projets preferes !
                </p>

                <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-4 rounded-xl bg-muted p-4">
                  <Sparkles
                    className="h-8 w-8 text-award-gold"
                    aria-hidden="true"
                  />
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">Votre solde</p>
                    <p className="text-2xl font-bold text-primary">
                      10 000 <span className="text-sm">Helmoney</span>
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button
                    variant="award"
                    size="lg"
                    rightIcon={<ArrowRight className="h-5 w-5" />}
                    onClick={() => (window.location.href = "/awards")}
                  >
                    Voir les projets
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setStep("login")}
                  >
                    Retour
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Info cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: "1",
                title: "Inscrivez-vous",
                description: "Avec votre email HELMo",
              },
              {
                icon: "2",
                title: "Recevez",
                description: "10 000 Helmoney",
              },
              {
                icon: "3",
                title: "Votez",
                description: "Pour vos favoris",
              },
            ].map((item) => (
              <div key={item.icon} className="text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {item.icon}
                </div>
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
