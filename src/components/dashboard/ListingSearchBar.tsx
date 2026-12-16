"use client";

import { Search, X } from "lucide-react";
import type { ListingFilters, SortKey } from "@/lib/listing/filter";
import { CATEGORY_OPTIONS, SearchProps, SORT_OPTIONS, STATUS_OPTIONS } from "@/types/searchTypes";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";

export function ListingSearchBar({ filters, onChange }: SearchProps) {

  const update = (patch: Partial<ListingFilters>) => onChange({ ...filters, ...patch });

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">

      {/* Search */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-md border border-border bg-card px-3.5 shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-primary/20"
      >
        <Search className="size-4 shrink-0 text-muted-foreground" />

        <input
          type="text"
          inputMode="search"
          autoComplete="off"
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
          placeholder="Search by title, location or type..."
          aria-label="Search listings"
          className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />

        {filters.query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => update({ query: "" })}
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        )}
      </form>

      {/* Category */}
      <Select
        value={filters.listingType}
        onValueChange={(value) =>
          update({
            listingType: value as ListingFilters["listingType"],
          })
        }
      >
        <SelectTrigger className="h-10 w-full rounded-md border-border bg-card px-3 text-sm shadow-sm lg:w-38.75">
          <SelectValue>
            {CATEGORY_OPTIONS.find((option) => option.value === filters.listingType)?.label ?? "All categories"}  
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="rounded-md">
          {CATEGORY_OPTIONS.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="cursor-pointer"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Status */}
      <Select
        value={filters.status}
        onValueChange={(value) =>
          update({
            status: value as ListingFilters["status"],
          })
        }
      >
        <SelectTrigger className="h-10 w-full rounded-md border-border bg-card px-3 text-sm shadow-sm lg:w-36.25">
          <SelectValue>
            {STATUS_OPTIONS.find((option) => option.value === filters.status)?.label ?? "All statuses"} 
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="rounded-md">
          {STATUS_OPTIONS.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="cursor-pointer"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Sorting */}
      <Select
        value={filters.sort}
        onValueChange={(value) =>
          update({ sort: value as SortKey })
        }
      >
        <SelectTrigger className="h-10 w-full rounded-md border-border bg-card px-3 text-sm shadow-sm lg:w-43.75">
          <SelectValue>
            {SORT_OPTIONS.find((option) => option.value === filters.sort)?.label ?? "Newest listing"} 
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="rounded-md">
          {SORT_OPTIONS.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="cursor-pointer"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

    </div>
  );
}