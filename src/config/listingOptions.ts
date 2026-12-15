export const LISTING_STATUS_ON_CREATE = "active";
export const NEW_LISTING_DAYS = 7;
export const MAX_AMENITIES = 10;

export const MAX_LISTING_IMAGES = 5;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const IMAGE_MAX_EDGE = 1920;
export const LISTING_IMAGE_MAX_BYTES = 4 * 1024 * 1024;


export const LISTING_IMAGES_BUCKET = "Palawan_Invest";
export const LISTING_IMAGES_FOLDER = "listings";
export const LISTING_IMAGES_TABLE = "images";

export const MAP_DEFAULT_CENTER: [number, number] = [9.7392, 118.7353];
export const MAP_DEFAULT_ZOOM = 12;


export type ListingTypeValue = (typeof LISTING_TYPE_VALUES )[number];

export const listingTypeHref = (type: ListingTypeValue) =>`/dashboard/${LISTING_TYPE_SLUGS[type]}`; 

export const LISTING_TYPE_SLUGS: Record<ListingTypeValue, string> = {
  sale: "sale",
  rent: "rent",
  pre_selling: "pre-selling",
};

export const IMAGE_EXTENSIONS: Record<string, string> = { 
    "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" 
} as const;


export const PROPERTY_TYPES = [
    "House and Lot",
    "TownHouse",
    "Condominuim",
    "Apartment",
    "Lot",
    "Commercial",
] as const;


export const LISTING_TYPE_VALUES = [
    "sale",
    "rent",
    "pre_selling"
] as const;


export const LISTING_TYPE_LABELS: Record<ListingTypeValue, string> = {
    sale: "For Sale",
    rent: "For Rent",
    pre_selling: "Pre-selling"
}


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





export function listingTypeFromSlug(slug: string): ListingTypeValue | null {
  return LISTING_TYPE_VALUES.find((v) => LISTING_TYPE_SLUGS[v] === slug) ?? null;
}