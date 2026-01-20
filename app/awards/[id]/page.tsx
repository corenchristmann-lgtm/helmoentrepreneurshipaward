"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Heart, Share2, Trophy, User } from "lucide-react";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";

// Demo project data (fallback when Supabase not connected)
const demoProjects = [
  {
    id: "1",
    title: "EcoTrack - Application de suivi carbone",
    description:
      "Une application mobile qui permet aux utilisateurs de suivre et reduire leur empreinte carbone au quotidien grace a des conseils personnalises. L'application utilise l'IA pour analyser les habitudes de consommation et proposer des alternatives ecologiques adaptees a chaque profil.",
    image_url: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800",
    category: "student" as const,
    author_name: "Marie Dupont",
    author_email: "marie@student.helmo.be",
    author_avatar: null,
    votes_count: 245,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "StudyBuddy - Plateforme d'entraide",
    description:
      "Connectez-vous avec d'autres etudiants pour des sessions d'etude collaboratives et du tutorat par les pairs. Une solution innovante pour ameliorer la reussite academique.",
    image_url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    category: "student" as const,
    author_name: "Lucas Martin",
    author_email: "lucas@student.helmo.be",
    author_avatar: null,
    votes_count: 189,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "TechMentor - Coaching startup",
    description:
      "Service de mentorat pour jeunes entrepreneurs tech, avec un reseau d'alumni HELMo experimentes prets a partager leur experience.",
    image_url: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800",
    category: "alumni" as const,
    author_name: "Sophie Leroy",
    author_email: "sophie@alumni.helmo.be",
    author_avatar: null,
    votes_count: 312,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [isVoting, setIsVoting] = React.useState(false);
  const [voteAmount, setVoteAmount] = React.useState(100);

  // Find project by ID (demo mode)
  const project = demoProjects.find((p) => p.id === params.id);

  if (!project) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background px-4 py-8">
          <div className="mx-auto max-w-lg text-center">
            <h1 className="text-2xl font-bold">Projet non trouve</h1>
            <p className="mt-2 text-muted-foreground">
              Ce projet n&apos;existe pas ou a ete supprime.
            </p>
            <Button
              variant="primary"
              className="mt-6"
              onClick={() => router.push("/awards")}
            >
              Voir tous les projets
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleVote = async () => {
    setIsVoting(true);
    // Simulate vote
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsVoting(false);
    alert(`Vote de ${voteAmount} Helmoney enregistre !`);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pb-24">
        {/* Back button */}
        <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
          <div className="px-4 py-3">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              onClick={() => router.back()}
            >
              Retour
            </Button>
          </div>
        </div>

        {/* Project Image */}
        {project.image_url && (
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={project.image_url}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="px-4 py-6">
          {/* Category badge */}
          <Badge
            variant={project.category === "student" ? "student" : "alumni"}
            size="sm"
          >
            {project.category === "student" ? "Etudiant" : "Alumni"}
          </Badge>

          {/* Title */}
          <h1 className="mt-3 font-display text-2xl font-bold">
            {project.title}
          </h1>

          {/* Author */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <User className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">{project.author_name}</p>
              <p className="text-sm text-muted-foreground">Porteur de projet</p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <span className="font-bold">{project.votes_count}</span>
              <span className="text-muted-foreground">votes</span>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h2 className="font-display text-lg font-semibold">Description</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Vote section */}
          <div className="mt-8 rounded-xl bg-muted/50 p-4">
            <h3 className="font-semibold">Voter pour ce projet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Choisissez le montant de Helmoney a attribuer
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[100, 500, 1000, 2000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setVoteAmount(amount)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    voteAmount === amount
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-foreground hover:bg-muted"
                  }`}
                >
                  {amount.toLocaleString()}
                </button>
              ))}
            </div>

            <Button
              variant="award"
              size="lg"
              fullWidth
              className="mt-4"
              isLoading={isVoting}
              loadingText="Vote en cours..."
              leftIcon={<Heart className="h-5 w-5" />}
              onClick={handleVote}
            >
              Voter {voteAmount.toLocaleString()} Helmoney
            </Button>
          </div>

          {/* Share button */}
          <Button
            variant="outline"
            fullWidth
            className="mt-4"
            leftIcon={<Share2 className="h-4 w-4" />}
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: project.title,
                  text: `Decouvrez ce projet sur HELMo Award: ${project.title}`,
                  url: window.location.href,
                });
              }
            }}
          >
            Partager ce projet
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
