"use client";

import * as React from "react";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/molecules/Card";
import { Sparkles, Trophy, ArrowRight, Check, ArrowLeft, Loader2 } from "lucide-react";

function VoteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectId = searchParams.get("project");

  const [step, setStep] = React.useState<"login" | "success">("login");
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
    } else if (!formData.email.includes("@") || !formData.email.toLowerCase().includes("helmo")) {
      newErrors.email = "Utilisez votre email HELMo (@student.helmo.be ou @helmo.be)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call - In production, this would register the user and check their Helmoney balance
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setStep("success");
  };

  const handleGoToProjects = () => {
    if (projectId) {
      router.push(`/awards/${projectId}`);
    } else {
      router.push("/awards");
    }
  };

  return (
    <div className="px-4 py-8">
      {step === "login" && (
        <Card className="mx-auto max-w-md shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Trophy className="h-7 w-7 text-primary" aria-hidden="true" />
            </div>
            <CardTitle as="h2" className="text-xl">
              Recuperez vos Helmoney
            </CardTitle>
            <CardDescription className="text-sm">
              Connectez-vous pour recevoir{" "}
              <strong className="text-primary">10 000 Helmoney</strong> et
              voter pour vos projets preferes.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Prenom"
                  placeholder="Marie"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  errorMessage={errors.firstName}
                  isRequired
                />
                <Input
                  label="Nom"
                  placeholder="Dupont"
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
                helperText="Utilisez votre email HELMo officiel"
                isRequired
              />

              <Button
                type="submit"
                variant="award"
                size="lg"
                fullWidth
                isLoading={isLoading}
                loadingText="Verification..."
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Recuperer mes Helmoney
              </Button>
            </form>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              En continuant, vous acceptez les conditions du HELMo Award.
            </p>
          </CardContent>
        </Card>
      )}

      {step === "success" && (
        <Card className="mx-auto max-w-md shadow-xl">
          <CardContent className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <Check
                className="h-8 w-8 text-green-600 dark:text-green-400"
                aria-hidden="true"
              />
            </div>

            <h1 className="font-display text-2xl font-bold">
              Felicitations, {formData.firstName} !
            </h1>

            <p className="mx-auto mt-3 max-w-xs text-sm text-muted-foreground">
              Vous avez recu vos{" "}
              <strong className="text-primary">10 000 Helmoney</strong>.
              Votez maintenant !
            </p>

            <div className="mx-auto mt-6 flex items-center justify-center gap-3 rounded-xl bg-muted p-4">
              <Sparkles
                className="h-6 w-6 text-award-gold"
                aria-hidden="true"
              />
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Votre solde</p>
                <p className="text-xl font-bold text-primary">
                  10 000 <span className="text-xs">Helmoney</span>
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Button
                variant="award"
                size="lg"
                fullWidth
                rightIcon={<ArrowRight className="h-5 w-5" />}
                onClick={handleGoToProjects}
              >
                {projectId ? "Retour au projet" : "Voir les projets"}
              </Button>
              <Button
                variant="outline"
                size="lg"
                fullWidth
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => setStep("login")}
              >
                Modifier mes infos
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Steps indicator - Mobile optimized */}
      <div className="mt-8 flex justify-center gap-4">
        {[
          { num: "1", label: "Inscription" },
          { num: "2", label: "10K Helmoney" },
          { num: "3", label: "Votez !" },
        ].map((item, index) => (
          <div key={item.num} className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                (step === "login" && index === 0) ||
                (step === "success" && index <= 1)
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {item.num}
            </div>
            <span className="mt-1 text-xs text-muted-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VoteFormLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-8">
      <div className="text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-2 text-sm text-muted-foreground">Chargement...</p>
      </div>
    </div>
  );
}

export default function VotePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-gradient-hero">
        <Suspense fallback={<VoteFormLoading />}>
          <VoteForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
