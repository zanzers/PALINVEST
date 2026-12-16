"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/listings/ListingCard";
import { LISTING_TYPE_LABELS, LISTING_TYPE_VALUES, listingTypeHref } from "@/config/listingOptions";
import { applyFilters, countActiveFilters, EMPTY_FILTERS, type ListingFilters } from "@/lib/listing/filter";
import { groupByListingType } from "@/lib/listing/group";
import type { ListingCardData } from "@/types/ListingTypes";
import { ROUTES } from "@/types/config/dashboard-nav";
import { ListingSearchBar } from "./ListingSearchBar";
import { ListingSection } from "./ListingSection";

const EMPTY_TEXT = {
  sale: "No listings for sale yet.",
  rent: "No rental listings yet.",
  pre_selling: "No pre-selling listings yet.",
} as const;

type Props = {
  listings: ListingCardData[];
  mode: "home" | "type";
};

export function ListingBrowser({ listings, mode }: Props) {
  const [filters, setFilters] = useState<ListingFilters>(EMPTY_FILTERS);

  const filtering = filters.query.trim() !== "" || countActiveFilters(filters) > 0;
  const results = useMemo(() => applyFilters(listings, filters), [listings, filters]);
  const groups = useMemo(() => groupByListingType(listings), [listings]);

  const showGrid = mode === "type" || filtering;

  return (
    <div className="space-y-8">
      <ListingSearchBar filters={filters} onChange={setFilters} />

      {showGrid ? (
        <section>
          {filtering && (
            <div className="flex items-center justify-between gap-3 border-b border-gray-200 pb-3">
              
              <h2 className="text-lg font-semibold">
                Results{" "} <span className="text-sm font-normal text-muted-foreground">({results.length})</span>
              </h2>

              <Button variant="ghost" size="sm" onClick={() => setFilters(EMPTY_FILTERS)} className="rounded-sm border bg-[var(--sunset)] px-3 text-xs font-medium text-black hover:bg-[var(--sunset)]/20">
                Clear all
              </Button>
            </div>
          )}

          {results.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              {filtering ? (
                "No listings match your search."
              ) : (
                <>
                  Nothing here yet.{" "}
                  <Link href={ROUTES.createListing} className="font-medium text-foreground hover:underline">
                    Create a listing
                  </Link>
                </>
              )}
            </p>
          ) : (
            <div className={filtering ? "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
              {results.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {LISTING_TYPE_VALUES.map((type) => (
            <ListingSection
              key={type}
              id={type}
              title={LISTING_TYPE_LABELS[type]}
              listings={groups[type]}
              href={listingTypeHref(type)}
              emptyText={EMPTY_TEXT[type]}
            />
          ))}

          {groups.other.length > 0 && <ListingSection id="other" title="No listing type" listings={groups.other} />}
        </>
      )}
    </div>
  );
}