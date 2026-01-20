import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { AwardCard, AwardCardSkeleton } from "@/components/organisms/AwardCard";
import { Badge } from "@/components/atoms/Badge";
import { getProjects } from "@/app/actions/projects";
import type { Project } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Decouvrez tous les projets soumis au HELMo Entrepreneurship Award",
};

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

async function ProjectsGrid() {
  let projects = await getProjects();

  // Use demo projects if no projects from Supabase
  if (projects.length === 0) {
    projects = demoProjects;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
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
        />
      ))}
    </div>
  );
}

function ProjectsGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <AwardCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default function AwardsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-hero py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Badge variant="award" size="lg" className="mb-4">
                Edition 2026
              </Badge>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Tous les projets
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Decouvrez les projets innovants soumis par les etudiants et
                alumni de HELMo. Votez pour vos favoris !
              </p>
            </div>

            {/* Category Filters */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Badge variant="default" size="lg" className="cursor-pointer">
                Tous
              </Badge>
              <Badge variant="student" size="lg" className="cursor-pointer">
                Etudiants
              </Badge>
              <Badge variant="alumni" size="lg" className="cursor-pointer">
                Alumni
              </Badge>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16" aria-labelledby="projects-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="projects-heading" className="sr-only">
              Liste des projets
            </h2>
            <Suspense fallback={<ProjectsGridSkeleton />}>
              <ProjectsGrid />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
