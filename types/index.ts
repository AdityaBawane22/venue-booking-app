export type VenueType = "banquet_hall" | "lawn" | "party_hall";

export type CallbackStatus = "new" | "contacted" | "closed";

export interface Venue {
  id: string;
  name: string;
  slug: string;
  type: VenueType;
  city: string;
  area: string;
  address: string;
  phone: string;
  maps_url?: string;
  capacity_min: number;
  capacity_max: number;
  price_min: number;
  price_max: number;
  description: string;
  images: string[];
  amenities: string[];
  occasions: string[];
  is_active: boolean;
  created_at: string;
}

export interface CallbackRequest {
  id?: string;
  venue_id: string;
  customer_name: string;
  customer_phone: string;
  preferred_date: string;
  occasion: string;
  message?: string;
  status?: CallbackStatus;
  created_at?: string;
}

export interface VenueFilters {
  area?: string;
  occasion?: string;
  minCapacity?: number;
  maxPrice?: number;
  type?: VenueType;
  search?: string;
}

export const VENUE_TYPES: { value: VenueType; label: string }[] = [
  { value: "banquet_hall", label: "Banquet Hall" },
  { value: "lawn", label: "Lawn" },
  { value: "party_hall", label: "Party Hall" },
];

export const OCCASIONS = [
  "wedding",
  "birthday",
  "corporate",
  "engagement",
  "reception",
  "anniversary",
] as const;

export const NAGPUR_AREAS = [
  "Civil Lines",
  "Dharampeth",
  "Wardhaman Nagar",
  "Besa",
  "Umred Road",
  "Wadi",
  "Kamptee Road",
  "Sadar",
] as const;

export function formatPrice(amount: number): string {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  return `₹${(amount / 1000).toFixed(0)}K`;
}

export function formatVenueType(type: VenueType): string {
  return VENUE_TYPES.find((t) => t.value === type)?.label ?? type;
}
