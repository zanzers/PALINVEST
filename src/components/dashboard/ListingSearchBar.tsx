"use client";

import { useEffect, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LISTING_TYPE_LABELS,
  LISTING_TYPE_VALUES,
  PROPERTY_TYPES,
} from "@/config/listingOptions";
import { countActiveFilters, EMPTY_FILTERS, type ListingFilters, type SortKey } from "@/lib/listing/filter";
import { cn } from "@/lib/utils";
import { fieldClass } from "@/types/GlobalTypes";

type Props = {
  filters: ListingFilters;
  onChange: (next: ListingFilters) => void;
  showTypeFilter: boolean;
};

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

const chip = (active: boolean) =>
  cn(
    "rounded-full border px-3 py-1.5 text-xs transition-colors",
    active
      ? "border-(--electric) bg-(--electric)/10 font-medium text-foreground"
      : "border-input text-muted-foreground hover:bg-muted",
  );

export function ListingSearchBar({ filters, onChange, showTypeFilter }: Props) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  const activeCount = countActiveFilters(filters);
  const update = (patch: Partial<ListingFilters>) => onChange({ ...filters, ...patch });

  // close the panel on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative">
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex h-12 items-center gap-2 rounded-full border bg-card pl-4 pr-1.5 shadow-sm focus-within:ring-2 focus-within:ring-ring/40"
      >
        <Search className="size-4 shrink-0 text-muted-foreground" />

        <input
          type="text"
          inputMode="search"
          autoComplete="off"
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
          placeholder="Search by title, location or type…"
          aria-label="Search listings"
          className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />

        {filters.query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => update({ query: "" })}
            className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}

        <button
          type="button"
          aria-label="Filters"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-muted/60 transition-colors hover:bg-muted"
        >
          <SlidersHorizontal className="size-4" />
          {activeCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
              {activeCount}
            </span>
          )}
        </button>
      </form>

      {open && (
        <div
          role="dialog"
          aria-label="Filters"
          className="absolute right-0 z-20 mt-2 w-[min(22rem,calc(100vw-2rem))] space-y-4 rounded-2xl border bg-card p-4 shadow-lg"
        >
          {showTypeFilter && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Listing type</p>
              <div className="flex flex-wrap gap-2">
                {(["all", ...LISTING_TYPE_VALUES] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filters.listingType === value}
                    className={chip(filters.listingType === value)}
                    onClick={() => update({ listingType: value })}
                  >
                    {value === "all" ? "All" : LISTING_TYPE_LABELS[value]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
            Property type
            <select
              className={cn(fieldClass, "h-10 text-foreground")}
              value={filters.propertyType}
              onChange={(e) => update({ propertyType: e.target.value })}
            >
              <option value="">Any type</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">Price (PHP)</p>
            <div className="flex items-center gap-2">
              <input
                className={cn(fieldClass, "h-10 text-foreground")}
                inputMode="decimal"
                placeholder="Min"
                aria-label="Minimum price"
                value={filters.minPrice}
                onChange={(e) => update({ minPrice: e.target.value })}
              />
              <span className="text-muted-foreground">–</span>
              <input
                className={cn(fieldClass, "h-10 text-foreground")}
                inputMode="decimal"
                placeholder="Max"
                aria-label="Maximum price"
                value={filters.maxPrice}
                onChange={(e) => update({ maxPrice: e.target.value })}
              />
            </div>
            <p className="text-[11px] text-muted-foreground">You can type 5m or 500k.</p>
          </div>

          <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
            Sort by
            <select
              className={cn(fieldClass, "h-10 text-foreground")}
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value as SortKey })}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center justify-between pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={activeCount === 0}
              onClick={() => onChange({ ...EMPTY_FILTERS, query: filters.query })}
            >
              Reset filters
            </Button>
            <Button type="button" size="sm" onClick={() => setOpen(false)}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}