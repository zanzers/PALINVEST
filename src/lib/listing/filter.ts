import { type ListingTypeValue } from "@/config/listingOptions";
import type { ListingCardData } from "@/types/ListingTypes";

export type SortKey = 
  | "newest"
  | "oldest"
  | "price_asc"
  | "price_desc"

export type ListingStatusFilter = 
  | "all"
  | "published"
  | "active"
  | "sold"

export type ListingFilters = {
  query: string;
  listingType: ListingTypeValue | "all";
  status: ListingStatusFilter;
  propertyType: string; 
  minPrice: string;
  maxPrice: string;
  sort: SortKey;
};


export const EMPTY_FILTERS: ListingFilters = {
  query: "",
  listingType: "all",
  status: "all",
  propertyType: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
};

/** Filters other than the search text, for the badge on the filter button. */
export function countActiveFilters(f: ListingFilters): number {
  return [
    f.listingType !== "all",
    f.status !== "all",
    f.propertyType !== "",
    f.minPrice.trim() !== "",
    f.maxPrice.trim() !== "",
    f.sort !== "newest",
  ].filter(Boolean).length;
}

/** "4,500,000", "4.5m" and "500k" all work. Anything else is ignored. */
function parsePrice(value: string): number | null {
  const m = value
    .replace(/[,₱\s]/g, "")
    .toLowerCase()
    .match(/^(\d+(?:\.\d+)?)([mk])?$/);
  if (!m) return null;
  return Number(m[1]) * (m[2] === "m" ? 1_000_000 : m[2] === "k" ? 1_000 : 1);
}

const byPrice = (direction: 1 | -1) => (a: ListingCardData, b: ListingCardData) => {
  // listings without a price always go last
  if (a.price === null && b.price === null) return 0;
  if (a.price === null) return 1;
  if (b.price === null) return -1;
  return (a.price - b.price) * direction;
};

export function applyFilters(listings: ListingCardData[], f: ListingFilters): ListingCardData[] {
  const query = f.query.trim().toLowerCase();
  const min = parsePrice(f.minPrice);
  const max = parsePrice(f.maxPrice);

  const result = listings.filter((l) => {
    if (query && !`${l.title} ${l.address ?? ""} ${l.propertyType ?? ""}`.toLowerCase().includes(query)) return false;
    if (f.listingType !== "all" && l.listingType !== f.listingType) return false;
    if (f.propertyType && l.propertyType !== f.propertyType) return false;
    if (min !== null && (l.price === null || l.price < min)) return false;
    if (max !== null && (l.price === null || l.price > max)) return false;
    return true;
  });

  // "newest" keeps the order the server sent
  if (f.sort === "price_asc") result.sort(byPrice(1));
  if (f.sort === "price_desc") result.sort(byPrice(-1));

  return result;
}