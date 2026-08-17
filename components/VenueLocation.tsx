import { getVenueMapsLinks } from "@/lib/maps";

interface VenueLocationProps {
  name: string;
  area: string;
  city: string;
  address: string;
  maps_url?: string;
}

function MapPinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M4.25 5.5a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 12.75 17h-8.5A2.25 2.25 0 0 1 2 14.75v-8.5A2.25 2.25 0 0 1 4.25 4h5a.75.75 0 0 1 0 1.5h-5Z"
        clipRule="evenodd"
      />
      <path
        fillRule="evenodd"
        d="M6.194 12.753a.75.75 0 0 0 1.06.053L16.5 4.31v2.409a.75.75 0 0 0 1.5 0v-4.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0 0 1.5h2.409l-9.137 8.472a.75.75 0 0 0 .053 1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M8.157 2.257a1.5 1.5 0 0 1 1.686 0l5.5 3.5A1.5 1.5 0 0 1 16 7.133V14a1.5 1.5 0 0 1-.757 1.3l-5.5 3.222a1.5 1.5 0 0 1-1.486 0l-5.5-3.222A1.5 1.5 0 0 1 2 14V7.133a1.5 1.5 0 0 1 .657-1.376l5.5-3.5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function VenueLocation({
  name,
  area,
  city,
  address,
  maps_url,
}: VenueLocationProps) {
  const { view, directions } = getVenueMapsLinks({ name, address, maps_url });

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 bg-gray-50 px-5 py-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
          <span className="text-brand-600">
            <MapPinIcon />
          </span>
          Venue Location
        </h2>
      </div>

      <div className="p-5">
        <p className="text-sm font-medium text-gray-500">
          {area}, {city}
        </p>
        <p className="mt-2 leading-relaxed text-gray-800">{address}</p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={view}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:border-gray-400 hover:bg-gray-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
              />
              <circle fill="#fff" cx="12" cy="9" r="2.5" />
            </svg>
            View on Google Maps
            <ExternalLinkIcon />
          </a>

          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700"
          >
            <DirectionsIcon />
            Get Directions
          </a>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Opens in Google Maps in a new tab
        </p>
      </div>
    </section>
  );
}

export function VenueLocationCompact({
  name,
  address,
  maps_url,
}: Pick<VenueLocationProps, "name" | "address" | "maps_url">) {
  const { view } = getVenueMapsLinks({ name, address, maps_url });

  return (
    <a
      href={view}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition hover:border-brand-200 hover:bg-brand-50"
    >
      <span className="text-brand-600">
        <MapPinIcon className="h-4 w-4" />
      </span>
      <span className="flex-1 font-medium text-gray-700">View venue on Google Maps</span>
      <ExternalLinkIcon />
    </a>
  );
}
