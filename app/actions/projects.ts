"use server";

import { createServerClient } from "@/lib/supabase/client";
import type { Project, NewProject, NewVote } from "@/lib/supabase/types";

export async function getProjects(): Promise<Project[]> {
  const supabase = createServerClient();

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
  const supabase = createServerClient();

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
  const supabase = createServerClient();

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
  const supabase = createServerClient();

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
  const supabase = createServerClient();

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
  const supabase = createServerClient();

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
