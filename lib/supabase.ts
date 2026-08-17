import { createClient, SupabaseClient } from "@supabase/supabase-js";

let supabase: SupabaseClient | null = null;
let unavailableUntil = 0;

const FETCH_TIMEOUT_MS = 2000;
const COOLDOWN_MS = 60_000;

function fetchWithTimeout(
  url: RequestInfo | URL,
  options: RequestInit = {}
): Promise<Response> {
  return fetch(url, {
    ...options,
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
}

export function markSupabaseUnavailable(): void {
  unavailableUntil = Date.now() + COOLDOWN_MS;
}

export function isSupabaseInCooldown(): boolean {
  return Date.now() < unavailableUntil;
}

export function getSupabase(): SupabaseClient | null {
  if (isSupabaseInCooldown()) {
    return null;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key || url.includes("your_supabase")) {
    return null;
  }

  if (process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true") {
    return null;
  }

  if (!supabase) {
    supabase = createClient(url, key, {
      global: { fetch: fetchWithTimeout },
    });
  }

  return supabase;
}

export function isSupabaseConfigured(): boolean {
  return getSupabase() !== null;
}
