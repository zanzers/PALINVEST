import { ListingFilters, SortKey } from "@/lib/listing/filter";


export type SearchProps = {
  filters: ListingFilters;
  onChange: (next: ListingFilters) => void;
};

export const CATEGORY_OPTIONS = [
  { label: "All Categories", value: "all" },
  { label: "For Sale", value: "sale" },
  { label: "For Rent", value: "rent" },
  { label: "Pre Selling", value: "pre_selling" },
] as const;

export const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "published", label: "Published" },
  { value: "active", label: "Active" },
  { value: "sold", label: "Sold" },
] as const;

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest Listing" },
  { value: "oldest", label: "Older Listing" },
  { value: "price_desc", label: "Price: High - Low" },
  { value: "price_asc", label: "Price: Low - High" },
];