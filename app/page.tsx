import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import VenueCard from "@/components/VenueCard";
import { getFeaturedVenues } from "@/lib/venues";

export const revalidate = 60;

export default async function HomePage() {
  const featuredVenues = await getFeaturedVenues(6);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 to-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            Book banquet halls, lawns &amp; party venues in Nagpur
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-brand-100">
            Find the perfect venue for weddings, birthdays, and corporate events.
            Browse venues, compare options, and call to book instantly.
          </p>
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured venues */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Venues</h2>
            <p className="mt-1 text-gray-600">
              Popular banquet halls and lawns in Nagpur
            </p>
          </div>
          <Link
            href="/venues"
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredVenues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            How it works
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Browse venues",
                desc: "Filter by area, occasion, and capacity to find venues in Nagpur.",
              },
              {
                step: "2",
                title: "View details",
                desc: "See photos, amenities, pricing, and capacity for each venue.",
              },
              {
                step: "3",
                title: "Call to book",
                desc: "Tap 'Call now' to speak directly with the venue owner.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">
                  {item.step}
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
