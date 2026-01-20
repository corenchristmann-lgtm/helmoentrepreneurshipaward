"use server";

import { createServerClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Project, NewProject, NewVote } from "@/lib/supabase/types";

export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    console.warn("Supabase non configuré - retourne données demo");
    return [];
  }

  const supabase = createServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("votes_count", { ascending: false });

  if (error) {
    console.error("Error fetching projects:", error);
    return [];
  }

  return data || [];
}

export async function getProjectById(id: string): Promise<Project | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = createServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching project:", error);
    return null;
  }

  return data;
}

export async function getProjectsByCategory(
  category: "student" | "alumni"
): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = createServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("category", category)
    .order("votes_count", { ascending: false });

  if (error) {
    console.error("Error fetching projects by category:", error);
    return [];
  }

  return data || [];
}

export async function submitProject(project: NewProject): Promise<{
  success: boolean;
  error?: string;
  project?: Project;
}> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase non configuré" };
  }

  const supabase = createServerClient();
  if (!supabase) return { success: false, error: "Client Supabase non disponible" };

  const { data, error } = await supabase
    .from("projects")
    .insert(project as never)
    .select()
    .single();

  if (error) {
    console.error("Error submitting project:", error);
    return { success: false, error: error.message };
  }

  return { success: true, project: data as Project };
}

export async function voteForProject(vote: NewVote): Promise<{
  success: boolean;
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase non configuré" };
  }

  const supabase = createServerClient();
  if (!supabase) return { success: false, error: "Client Supabase non disponible" };

  // Insert vote
  const { error: voteError } = await supabase.from("votes").insert(vote as never);

  if (voteError) {
    console.error("Error voting:", voteError);
    return { success: false, error: voteError.message };
  }

  // Update project vote count (increment manually)
  // Note: In production, use a database function for atomic increment
  const { data: projectData } = await supabase
    .from("projects")
    .select("votes_count")
    .eq("id", vote.project_id)
    .single();

  if (projectData) {
    const currentCount = (projectData as { votes_count: number }).votes_count || 0;
    await supabase
      .from("projects")
      .update({ votes_count: currentCount + vote.amount } as never)
      .eq("id", vote.project_id);
  }

  return { success: true };
}

export async function getUserVotes(email: string): Promise<string[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = createServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("votes")
    .select("project_id")
    .eq("voter_email", email);

  if (error) {
    console.error("Error fetching user votes:", error);
    return [];
  }

  return (data as { project_id: string }[] | null)?.map((v) => v.project_id) || [];
}

// Get statistics
export async function getStats(): Promise<{
  projectCount: number;
  voterCount: number;
  totalHelmoney: number;
}> {
  if (!isSupabaseConfigured()) {
    return { projectCount: 0, voterCount: 0, totalHelmoney: 0 };
  }

  const supabase = createServerClient();
  if (!supabase) return { projectCount: 0, voterCount: 0, totalHelmoney: 0 };

  const [projectResult, voteResult] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("votes").select("amount"),
  ]);

  const projectCount = projectResult.count || 0;
  const votes = voteResult.data as { amount: number }[] | null;
  const totalHelmoney = votes?.reduce((sum, v) => sum + (v.amount || 0), 0) || 0;
  const voterCount = votes?.length || 0;

  return { projectCount, voterCount, totalHelmoney };
}
