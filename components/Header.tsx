import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-brand-700">
          VenueBook <span className="text-gray-500 font-normal">Nagpur</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/venues" className="text-gray-600 hover:text-brand-600">
            Browse Venues
          </Link>
          <Link
            href="/venues"
            className="rounded-lg bg-brand-600 px-4 py-2 text-white hover:bg-brand-700"
          >
            Find a Venue
          </Link>
        </nav>
      </div>
    </header>
  );
}
