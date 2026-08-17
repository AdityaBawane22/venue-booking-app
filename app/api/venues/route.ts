import { NextRequest, NextResponse } from "next/server";
import { getVenues, getVenueBySlug } from "@/lib/venues";
import type { VenueType } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const slug = searchParams.get("slug");

  if (slug) {
    const venue = await getVenueBySlug(slug);
    if (!venue) {
      return NextResponse.json({ error: "Venue not found" }, { status: 404 });
    }
    return NextResponse.json(venue);
  }

  const filters = {
    area: searchParams.get("area") ?? undefined,
    occasion: searchParams.get("occasion") ?? undefined,
    minCapacity: searchParams.get("minCapacity")
      ? Number(searchParams.get("minCapacity"))
      : undefined,
    maxPrice: searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : undefined,
    type: (searchParams.get("type") as VenueType) ?? undefined,
    search: searchParams.get("search") ?? undefined,
  };

  const venues = await getVenues(filters);
  return NextResponse.json(venues);
}
