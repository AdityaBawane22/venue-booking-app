import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-gray-600">Page not found</p>
      <Link
        href="/"
        className="mt-6 inline-block text-brand-600 hover:underline"
      >
        Go back home
      </Link>
    </div>
  );
}
