"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { NAGPUR_AREAS, OCCASIONS, VENUE_TYPES } from "@/types";

export default function VenueFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/venues?${params.toString()}`);
  }

  return (
    <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-4">
      <h2 className="font-semibold text-gray-900">Filters</h2>

      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Area</label>
        <select
          value={searchParams.get("area") ?? ""}
          onChange={(e) => updateFilter("area", e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All areas</option>
          {NAGPUR_AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Occasion</label>
        <select
          value={searchParams.get("occasion") ?? ""}
          onChange={(e) => updateFilter("occasion", e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">Any occasion</option>
          {OCCASIONS.map((occ) => (
            <option key={occ} value={occ}>
              {occ.charAt(0).toUpperCase() + occ.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Venue type</label>
        <select
          value={searchParams.get("type") ?? ""}
          onChange={(e) => updateFilter("type", e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All types</option>
          {VENUE_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Min capacity</label>
        <select
          value={searchParams.get("minCapacity") ?? ""}
          onChange={(e) => updateFilter("minCapacity", e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">Any size</option>
          <option value="50">50+ guests</option>
          <option value="100">100+ guests</option>
          <option value="200">200+ guests</option>
          <option value="500">500+ guests</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">Max budget</label>
        <select
          value={searchParams.get("maxPrice") ?? ""}
          onChange={(e) => updateFilter("maxPrice", e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">Any budget</option>
          <option value="50000">Under ₹50K</option>
          <option value="100000">Under ₹1L</option>
          <option value="200000">Under ₹2L</option>
          <option value="500000">Under ₹5L</option>
        </select>
      </div>

      {searchParams.toString() && (
        <button
          onClick={() => router.push("/venues")}
          className="w-full text-sm text-brand-600 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
