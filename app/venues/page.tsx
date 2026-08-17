import { Suspense } from "react";
import VenueCard from "@/components/VenueCard";
import VenueFilters from "@/components/VenueFilters";
import { getVenues } from "@/lib/venues";
import type { VenueFilters as Filters, VenueType } from "@/types";

export const metadata = {
  title: "Browse Venues in Nagpur",
  description:
    "Browse banquet halls, lawns, and party venues in Nagpur. Filter by area, occasion, capacity, and budget.",
};

export const revalidate = 60;

interface PageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export default async function VenuesPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const filters: Filters = {
    area: params.area,
    occasion: params.occasion,
    minCapacity: params.minCapacity ? Number(params.minCapacity) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    type: params.type as VenueType | undefined,
    search: params.search,
  };

  const venues = await getVenues(filters);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Venues in Nagpur</h1>
        <p className="mt-2 text-gray-600">
          {venues.length} venue{venues.length !== 1 ? "s" : ""} found
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-gray-200" />}>
            <VenueFilters />
          </Suspense>
        </aside>

        <div className="lg:col-span-3">
          {venues.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
              <p className="text-lg font-medium text-gray-700">No venues found</p>
              <p className="mt-2 text-sm text-gray-500">
                Try adjusting your filters to see more results.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {venues.map((venue) => (
                <VenueCard key={venue.id} venue={venue} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
