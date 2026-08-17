import Link from "next/link";
import VenueImage from "@/components/VenueImage";
import type { Venue } from "@/types";
import { formatPrice, formatVenueType } from "@/types";

interface VenueCardProps {
  venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
  return (
    <Link
      href={`/venues/${venue.slug}`}
      className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <VenueImage
          src={venue.images[0]}
          alt={venue.name}
          className="object-cover transition group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-700">
          {formatVenueType(venue.type)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 group-hover:text-brand-600">
          {venue.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500">{venue.area}, Nagpur</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-gray-600">
            {venue.capacity_min}–{venue.capacity_max} guests
          </span>
          <span className="font-medium text-brand-700">
            {formatPrice(venue.price_min)} – {formatPrice(venue.price_max)}
          </span>
        </div>
        <p className="mt-3 text-sm font-medium text-brand-600">
          View details &rarr;
        </p>
      </div>
    </Link>
  );
}
