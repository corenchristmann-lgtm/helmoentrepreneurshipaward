import { createServerClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default async function TestSupabasePage() {
  const configured = isSupabaseConfigured();

  if (!configured) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-md">
          <h1 className="mb-4 text-xl font-bold text-red-500">
            ❌ Supabase Non Configuré
          </h1>
          <div className="rounded-lg bg-red-50 p-4 dark:bg-red-950">
            <p className="mb-2 font-medium">Variables manquantes :</p>
            <ul className="list-inside list-disc space-y-1 text-sm">
              <li>NEXT_PUBLIC_SUPABASE_URL</li>
              <li>NEXT_PUBLIC_SUPABASE_ANON_KEY</li>
            </ul>
          </div>
          <div className="mt-6 rounded-lg bg-muted p-4">
            <p className="text-sm font-medium">Comment corriger :</p>
            <ol className="mt-2 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
              <li>Va sur Netlify Dashboard</li>
              <li>Site settings → Environment variables</li>
              <li>Ajoute les 2 variables Supabase</li>
              <li>Redéploie le site</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  const supabase = createServerClient();

  if (!supabase) {
    return (
      <div className="min-h-screen bg-background p-6">
        <h1 className="mb-4 text-xl font-bold text-red-500">
          ❌ Client Supabase Non Disponible
        </h1>
      </div>
    );
  }

  try {
    // Test la connexion
    const { data: projects, error } = await supabase
      .from("projects")
      .select("*")
      .limit(5);

    if (error) {
      return (
        <div className="min-h-screen bg-background p-6">
          <div className="mx-auto max-w-md">
            <h1 className="mb-4 text-xl font-bold text-red-500">
              ❌ Erreur Supabase
            </h1>
            <pre className="overflow-auto rounded-lg bg-red-50 p-4 text-xs dark:bg-red-950">
              {JSON.stringify(error, null, 2)}
            </pre>
            <div className="mt-6 rounded-lg bg-muted p-4">
              <p className="text-sm font-medium">Erreurs courantes :</p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
                <li>Table &quot;projects&quot; n&apos;existe pas</li>
                <li>RLS (Row Level Security) bloque l&apos;accès</li>
                <li>Mauvaise clé API</li>
              </ul>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-md">
          <h1 className="mb-4 text-xl font-bold text-green-500">
            ✅ Supabase Connecté !
          </h1>
          <p className="mb-4 text-muted-foreground">
            Projets trouvés : {projects?.length || 0}
          </p>
          {projects && projects.length > 0 ? (
            <pre className="overflow-auto rounded-lg bg-green-50 p-4 text-xs dark:bg-green-950">
              {JSON.stringify(projects, null, 2)}
            </pre>
          ) : (
            <div className="rounded-lg bg-yellow-50 p-4 dark:bg-yellow-950">
              <p className="font-medium text-yellow-800 dark:text-yellow-200">
                Aucun projet dans la base de données
              </p>
              <p className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                La connexion fonctionne mais la table est vide.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (err) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-md">
          <h1 className="mb-4 text-xl font-bold text-red-500">
            ❌ Exception
          </h1>
          <pre className="overflow-auto rounded-lg bg-red-50 p-4 text-xs dark:bg-red-950">
            {err instanceof Error ? err.message : "Unknown error"}
          </pre>
        </div>
      </div>
    );
  }
}
