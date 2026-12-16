// ---------- listing status ----------

/** Value saved in listings.status when a listing is created. Match your existing status values. */
export const LISTING_STATUS_ON_CREATE = "active";

/** Statuses offered when editing. Existing statuses outside this list still work. */
export const LISTING_STATUSES = ["active", "reserved", "sold", "draft"] as const;
export const LISTING_STATUS_LABELS: Record<string, string> = {
  active: "Active",
  reserved: "Reserved",
  sold: "Sold",
  draft: "Draft",
};

/** A listing shows the "New" tag for this many days after it's created. */
export const NEW_LISTING_DAYS = 7;

// ---------- property options ----------

export const PROPERTY_TYPES = [
  "House and Lot",
  "Townhouse",
  "Condominium",
  "Apartment",
  "Lot",
  "Commercial",
] as const;

export const LISTING_TYPE_VALUES = ["sale", "rent", "pre_selling"] as const;
export type ListingTypeValue = (typeof LISTING_TYPE_VALUES)[number];

export const LISTING_TYPE_LABELS: Record<ListingTypeValue, string> = {
  sale: "For Sale",
  rent: "For Rent",
  pre_selling: "Pre-selling",
};

/** Suggested amenities for the dropdown. Agents can also type their own. */
export const AMENITIES = [
  "Garage",
  "Balcony",
  "Garden",
  "Swimming Pool",
  "Air Conditioning",
  "Security",
  "Maid's Room",
  "Clubhouse",
  "Playground",
] as const;

export const MAX_AMENITIES = 30;

// ---------- database tables ----------

/** The key/value table holding bedrooms, bathrooms, furnished and amenities. */
export const PROPERTY_SPEC_TABLE = "property_specifications";

/** Table with one row per listing photo. */
export const LISTING_IMAGES_TABLE = "images";

// ---------- photos ----------

/** Storage bucket and folder for listing photos. The bucket name must match exactly, including capitals. */
export const LISTING_IMAGES_BUCKET = "Palawan_Invest";
export const LISTING_IMAGES_FOLDER = "listings";

export const MAX_LISTING_IMAGES = 5;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
export const IMAGE_MAX_EDGE = 1920; // photos are shrunk to this in the browser before upload
export const LISTING_IMAGE_MAX_BYTES = 4 * 1024 * 1024; // Vercel limits request bodies to ~4.5 MB

// ---------- map ----------

/** Puerto Princesa. The map starts here until a pin is dropped. */
export const MAP_DEFAULT_CENTER: [number, number] = [9.7392, 118.7353];
export const MAP_DEFAULT_ZOOM = 12;

// ---------- page links ----------

/** URL names for the listing type pages: /dashboard/sale, /dashboard/rent, /dashboard/pre-selling */
export const LISTING_TYPE_SLUGS: Record<ListingTypeValue, string> = {
  sale: "sale",
  rent: "rent",
  pre_selling: "pre-selling",
};

export const listingTypeHref = (type: ListingTypeValue) => `/dashboard/${LISTING_TYPE_SLUGS[type]}`;

export function listingTypeFromSlug(slug: string): ListingTypeValue | null {
  return LISTING_TYPE_VALUES.find((v) => LISTING_TYPE_SLUGS[v] === slug) ?? null;
}

export const propertyHref = (id: string) => `/dashboard/property/${id}`;
export const propertyEditHref = (id: string) => `/dashboard/property/${id}/edit`;