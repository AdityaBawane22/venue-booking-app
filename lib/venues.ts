import { cache } from "react";
import { getSupabase, markSupabaseUnavailable } from "@/lib/supabase";
import { MOCK_VENUES } from "@/lib/mock-venues";
import type { Venue, VenueFilters } from "@/types";

function applyFilters(venues: Venue[], filters: VenueFilters): Venue[] {
  return venues.filter((venue) => {
    if (!venue.is_active) return false;
    if (filters.area && venue.area !== filters.area) return false;
    if (filters.occasion && !venue.occasions.includes(filters.occasion))
      return false;
    if (filters.minCapacity && venue.capacity_max < filters.minCapacity)
      return false;
    if (filters.maxPrice && venue.price_min > filters.maxPrice) return false;
    if (filters.type && venue.type !== filters.type) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const haystack = `${venue.name} ${venue.area} ${venue.description}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function isNetworkError(error: unknown): boolean {
  const msg =
    error && typeof error === "object" && "message" in error
      ? String(error.message)
      : String(error);
  return (
    msg.includes("fetch failed") ||
    msg.includes("ENOTFOUND") ||
    msg.includes("timeout") ||
    msg.includes("aborted")
  );
}

export const getVenues = cache(async (filters: VenueFilters = {}): Promise<Venue[]> => {
  const supabase = getSupabase();

  if (!supabase) {
    return applyFilters(MOCK_VENUES, filters);
  }

  let query = supabase.from("venues").select("*").eq("is_active", true);

  if (filters.area) query = query.eq("area", filters.area);
  if (filters.occasion) query = query.contains("occasions", [filters.occasion]);
  if (filters.minCapacity) query = query.gte("capacity_max", filters.minCapacity);
  if (filters.maxPrice) query = query.lte("price_min", filters.maxPrice);
  if (filters.type) query = query.eq("type", filters.type);

  const { data, error } = await query.order("name");

  if (error || !data) {
    console.error("Supabase getVenues error:", error);
    if (isNetworkError(error)) markSupabaseUnavailable();
    return applyFilters(MOCK_VENUES, filters);
  }

  let venues = data as Venue[];
  if (filters.search) {
    venues = applyFilters(venues, { search: filters.search });
  }

  return venues;
});

export const getVenueBySlug = cache(async (slug: string): Promise<Venue | null> => {
  const supabase = getSupabase();

  if (!supabase) {
    return MOCK_VENUES.find((v) => v.slug === slug && v.is_active) ?? null;
  }

  const { data, error } = await supabase
    .from("venues")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !data) {
    console.error("Supabase getVenueBySlug error:", error);
    if (isNetworkError(error)) markSupabaseUnavailable();
    return MOCK_VENUES.find((v) => v.slug === slug && v.is_active) ?? null;
  }

  return data as Venue;
});

export async function getFeaturedVenues(limit = 6): Promise<Venue[]> {
  const venues = await getVenues({});
  return venues.slice(0, limit);
}

export async function saveCallbackRequest(
  request: Omit<
    import("@/types").CallbackRequest,
    "id" | "status" | "created_at" | "venue_id"
  > & { venue_slug: string }
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabase();

  if (!supabase) {
    console.log("Callback request (mock mode):", request);
    return { success: true };
  }

  if (!request.venue_slug) {
    return { success: false, error: "Venue slug is required" };
  }

  const { data: venueBySlug, error: slugError } = await supabase
    .from("venues")
    .select("id")
    .eq("slug", request.venue_slug)
    .eq("is_active", true)
    .single();

  if (slugError || !venueBySlug) {
    if (isNetworkError(slugError)) markSupabaseUnavailable();
    if (isNetworkError(slugError)) {
      return {
        success: false,
        error:
          "Unable to connect to the database. Please check your internet and try again.",
      };
    }
    return { success: false, error: "Venue not found" };
  }

  const { error } = await supabase.from("callback_requests").insert({
    venue_id: venueBySlug.id,
    customer_name: request.customer_name,
    customer_phone: request.customer_phone,
    preferred_date: request.preferred_date,
    occasion: request.occasion,
    message: request.message ?? null,
    status: "new",
  });

  if (error) {
    console.error("Supabase callback error:", error);
    if (isNetworkError(error)) markSupabaseUnavailable();
    if (isNetworkError(error)) {
      return {
        success: false,
        error:
          "Unable to connect to the database. Please check your internet and try again.",
      };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}
