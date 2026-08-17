"use client";

import { useRouter } from "next/navigation";
import { NAGPUR_AREAS, OCCASIONS } from "@/types";

interface SearchBarProps {
  defaultArea?: string;
  defaultOccasion?: string;
  defaultCapacity?: string;
}

export default function SearchBar({
  defaultArea = "",
  defaultOccasion = "",
  defaultCapacity = "",
}: SearchBarProps) {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams();

    const area = form.get("area") as string;
    const occasion = form.get("occasion") as string;
    const capacity = form.get("capacity") as string;

    if (area) params.set("area", area);
    if (occasion) params.set("occasion", occasion);
    if (capacity) params.set("minCapacity", capacity);

    router.push(`/venues?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-xl bg-white p-4 shadow-lg sm:grid-cols-4"
    >
      <div>
        <label htmlFor="area" className="mb-1 block text-xs font-medium text-gray-600">
          Area
        </label>
        <select
          id="area"
          name="area"
          defaultValue={defaultArea}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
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
        <label htmlFor="occasion" className="mb-1 block text-xs font-medium text-gray-600">
          Occasion
        </label>
        <select
          id="occasion"
          name="occasion"
          defaultValue={defaultOccasion}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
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
        <label htmlFor="capacity" className="mb-1 block text-xs font-medium text-gray-600">
          Min capacity
        </label>
        <select
          id="capacity"
          name="capacity"
          defaultValue={defaultCapacity}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
        >
          <option value="">Any size</option>
          <option value="50">50+ guests</option>
          <option value="100">100+ guests</option>
          <option value="200">200+ guests</option>
          <option value="500">500+ guests</option>
        </select>
      </div>
      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Search Venues
        </button>
      </div>
    </form>
  );
}
