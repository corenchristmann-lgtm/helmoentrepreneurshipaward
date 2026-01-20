"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { AwardCard, AwardCardSkeleton } from "@/components/organisms/AwardCard";
import { Badge } from "@/components/atoms/Badge";
import type { Project } from "@/lib/supabase/types";

// Demo projects for when Supabase is not configured
const demoProjects: Project[] = [
  {
    id: "1",
    title: "EcoTrack - Application de suivi carbone",
    description:
      "Une application mobile qui permet aux utilisateurs de suivre et reduire leur empreinte carbone au quotidien grace a des conseils personnalises.",
    image_url: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800",
    category: "student",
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
      "Connectez-vous avec d'autres etudiants pour des sessions d'etude collaboratives et du tutorat par les pairs.",
    image_url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    category: "student",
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
      "Service de mentorat pour jeunes entrepreneurs tech, avec un reseau d'alumni HELMo experimentes.",
    image_url: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800",
    category: "alumni",
    author_name: "Sophie Leroy",
    author_email: "sophie@alumni.helmo.be",
    author_avatar: null,
    votes_count: 312,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "HealthHub - Gestion medicale",
    description:
      "Solution de gestion des rendez-vous medicaux et du suivi de sante pour les patients et professionnels.",
    image_url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
    category: "alumni",
    author_name: "Thomas Bernard",
    author_email: "thomas@alumni.helmo.be",
    author_avatar: null,
    votes_count: 156,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "5",
    title: "FoodShare - Anti-gaspillage",
    description:
      "Application de partage de nourriture entre voisins pour lutter contre le gaspillage alimentaire.",
    image_url: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800",
    category: "student",
    author_name: "Emma Petit",
    author_email: "emma@student.helmo.be",
    author_avatar: null,
    votes_count: 278,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "6",
    title: "CodeCraft - Apprentissage ludique",
    description:
      "Plateforme gamifiee pour apprendre la programmation de maniere interactive et amusante.",
    image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
    category: "student",
    author_name: "Antoine Dubois",
    author_email: "antoine@student.helmo.be",
    author_avatar: null,
    votes_count: 201,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

type CategoryFilter = "all" | "student" | "alumni";

export default function AwardsPage() {
  const router = useRouter();
  const [filter, setFilter] = React.useState<CategoryFilter>("all");
  const [votedProjects, setVotedProjects] = React.useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = React.useState(true);
  const [projects, setProjects] = React.useState<Project[]>([]);

  // Load projects (demo mode for now)
  React.useEffect(() => {
    setIsLoading(true);
    // Simulate loading - in production this would fetch from Supabase
    setTimeout(() => {
      setProjects(demoProjects);
      setIsLoading(false);
    }, 500);
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    return project.category === filter;
  });

  const handleVote = (projectId: string) => {
    // Navigate to vote page with project context
    router.push(`/vote?project=${projectId}`);
  };

  const handleViewDetails = (projectId: string) => {
    router.push(`/awards/${projectId}`);
  };

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen">
        {/* Hero Section - Mobile optimized */}
        <section className="bg-gradient-hero px-4 py-8">
          <div className="text-center">
            <Badge variant="award" size="lg" className="mb-3">
              Edition 2026
            </Badge>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Tous les projets
            </h1>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Decouvrez les projets innovants et votez pour vos favoris !
            </p>
          </div>

          {/* Category Filters */}
          <div className="mt-6 flex justify-center gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilter("student")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === "student"
                  ? "bg-emerald-500 text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              Etudiants
            </button>
            <button
              onClick={() => setFilter("alumni")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === "alumni"
                  ? "bg-blue-500 text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              Alumni
            </button>
          </div>
        </section>

        {/* Projects Grid - Mobile optimized */}
        <section className="px-4 py-6" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="sr-only">
            Liste des projets
          </h2>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <AwardCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">Aucun projet trouve</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <AwardCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  imageUrl={project.image_url || undefined}
                  category={project.category}
                  authorName={project.author_name}
                  authorAvatar={project.author_avatar || undefined}
                  votesCount={project.votes_count}
                  isVoted={votedProjects.has(project.id)}
                  onVote={handleVote}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
