export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          title: string;
          description: string;
          image_url: string | null;
          category: "student" | "alumni";
          author_name: string;
          author_email: string;
          author_avatar: string | null;
          votes_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          image_url?: string | null;
          category: "student" | "alumni";
          author_name: string;
          author_email: string;
          author_avatar?: string | null;
          votes_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          image_url?: string | null;
          category?: "student" | "alumni";
          author_name?: string;
          author_email?: string;
          author_avatar?: string | null;
          votes_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      votes: {
        Row: {
          id: string;
          project_id: string;
          voter_email: string;
          voter_name: string;
          amount: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          voter_email: string;
          voter_name: string;
          amount: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          voter_email?: string;
          voter_name?: string;
          amount?: number;
          created_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          helmoney_balance: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          helmoney_balance?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          helmoney_balance?: number;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      category: "student" | "alumni";
    };
  };
}

// Type helpers
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Vote = Database["public"]["Tables"]["votes"]["Row"];
export type User = Database["public"]["Tables"]["users"]["Row"];

export type NewProject = Database["public"]["Tables"]["projects"]["Insert"];
export type NewVote = Database["public"]["Tables"]["votes"]["Insert"];
export type NewUser = Database["public"]["Tables"]["users"]["Insert"];
