import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

function hasValidSupabaseConfig(value?: string) {
  return Boolean(value && value.trim() && !value.includes("YOUR_") && !value.includes("changeme") && !value.includes("replace"));
}

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || !hasValidSupabaseConfig(url) || !hasValidSupabaseConfig(key)) {
    return null;
  }

  const safeUrl = url.trim();
  const safeKey = key.trim();

  if (!client) {
    client = createClient(safeUrl, safeKey);
  }

  return client;
}

export const supabase = getSupabaseClient();