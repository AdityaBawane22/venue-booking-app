import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold text-brand-700">VenueBook Nagpur</h3>
            <p className="mt-2 text-sm text-gray-600">
              Discover and book banquet halls, lawns, and party venues in Nagpur
              for weddings, birthdays, and corporate events.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Contact</h4>
            <p className="mt-2 text-sm text-gray-600">
              Nagpur, Maharashtra, India
            </p>
            <p className="text-sm text-gray-600">
              Email:{" "}
              <a
                href="mailto:hello@venuebook.in"
                className="text-brand-600 hover:underline"
              >
                hello@venuebook.in
              </a>
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} VenueBook Nagpur. Phase 1 — Call to
          book.
        </div>
      </div>
    </footer>
  );
}
