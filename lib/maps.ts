interface MapsLinkInput {
  name: string;
  address: string;
  maps_url?: string;
}

export function getVenueMapsLinks(venue: MapsLinkInput) {
  const query = encodeURIComponent(`${venue.name}, ${venue.address}`);
  const destination = encodeURIComponent(venue.address);

  return {
    view:
      venue.maps_url ??
      `https://www.google.com/maps/search/?api=1&query=${query}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
  };
}
