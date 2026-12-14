import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { flagLabel } from "@/lib/bot-check";

// Server-only Supabase client using the service-role key. The waitlist table has
// RLS on with no policies, so this is the only key that can read or write it —
// never import this from a client component, and never expose the key with a
// NEXT_PUBLIC_ prefix.
//
// Edge-runtime-safe: @supabase/supabase-js is pure fetch-based HTTP, no Node
// built-ins, so it works under the next-on-pages edge invariant.

let client: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    // Fail loudly. Silently dropping a signup is worse than a 500 we can see.
    throw new Error(
      "Supabase is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  client = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

// ilike treats % and _ as wildcards and a backslash as the escape, so "a_b@x.com" would also
// match "axb@x.com". Escaping them makes the lookup an exact, case-insensitive match (older
// rows may not be lower-cased, so a plain eq could miss them). PostgREST also reads * as %;
// the route's zod email check refuses * (and %) before this runs. Security audit 2026-12-12.
export function exactLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function isEmailInWaitlist(email: string): Promise<boolean> {
  const { data, error } = await getSupabaseAdmin()
    .from("waitlist")
    .select("id")
    .ilike("email", exactLikePattern(email))
    .limit(1);

  if (error) throw new Error(`Waitlist lookup failed: ${error.message}`);
  return (data ?? []).length > 0;
}

// `flags` come from the bot check (src/lib/bot-check.ts). The table has no flag
// column, so a flagged signup says so in `source`, e.g.
// "website (flagged: random-letters name)". A clean signup keeps "website".
export async function addToWaitlist(
  email: string,
  name?: string,
  flags: string[] = []
): Promise<void> {
  const { error } = await getSupabaseAdmin().from("waitlist").insert({
    email,
    name: name || null,
    source: flags.length ? `website (${flagLabel(flags)})` : "website",
  });

  if (error) throw new Error(`Failed to store waitlist signup: ${error.message}`);
}