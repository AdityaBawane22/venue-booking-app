import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoGallery from "@/components/PhotoGallery";
import CallButton from "@/components/CallButton";
import CallbackForm from "@/components/CallbackForm";
import VenueLocation, { VenueLocationCompact } from "@/components/VenueLocation";
import { getVenueBySlug } from "@/lib/venues";
import { formatPrice, formatVenueType } from "@/types";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const venue = await getVenueBySlug(slug);
  if (!venue) return { title: "Venue Not Found" };

  return {
    title: `${venue.name} — ${venue.area}, Nagpur`,
    description: venue.description,
  };
}

export default async function VenueDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const venue = await getVenueBySlug(slug);

  if (!venue) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/venues"
        className="mb-6 inline-block text-sm text-brand-600 hover:underline"
      >
        &larr; Back to venues
      </Link>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <PhotoGallery images={venue.images} name={venue.name} />

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">
                {formatVenueType(venue.type)}
              </span>
              <span className="text-sm text-gray-500">{venue.area}, Nagpur</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-gray-900">{venue.name}</h1>
            <p className="mt-2 text-gray-600">{venue.description}</p>
          </div>

          {/* Details grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs font-medium uppercase text-gray-500">Capacity</p>
              <p className="mt-1 text-lg font-semibold">
                {venue.capacity_min} – {venue.capacity_max} guests
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs font-medium uppercase text-gray-500">Price range</p>
              <p className="mt-1 text-lg font-semibold">
                {formatPrice(venue.price_min)} – {formatPrice(venue.price_max)} / event
              </p>
            </div>
          </div>

          {/* Amenities */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900">Amenities</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {venue.amenities.map((a) => (
                <span
                  key={a}
                  className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>

          {/* Occasions */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900">Suitable for</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {venue.occasions.map((o) => (
                <span
                  key={o}
                  className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700"
                >
                  {o.charAt(0).toUpperCase() + o.slice(1)}
                </span>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="mt-8">
            <VenueLocation
              name={venue.name}
              area={venue.area}
              city={venue.city}
              address={venue.address}
              maps_url={venue.maps_url}
            />
          </div>
        </div>

        {/* Sidebar — CTA + Callback */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-600">
                Ready to book? Call the venue directly to check availability and pricing.
              </p>
              <CallButton phone={venue.phone} className="mt-4 w-full" />
              <p className="mt-3 text-center text-xs text-gray-400">
                {venue.phone}
              </p>
              <div className="mt-4">
                <VenueLocationCompact
                  name={venue.name}
                  address={venue.address}
                  maps_url={venue.maps_url}
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">
                Request a callback
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Can&apos;t call right now? Leave your details and we&apos;ll get back to you.
              </p>
              <div className="mt-4">
                <CallbackForm
                  venueId={venue.id}
                  venueSlug={venue.slug}
                  venueName={venue.name}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
