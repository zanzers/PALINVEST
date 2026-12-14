"use client";

import { cn } from "@/lib/utils";
import type { SectionProps } from "@/types/ListingTypes";
import { Field, Section, inputClass } from "./FormSection";
import { AmenityPicker } from "./AmenityPicker";


export function SpecificationSection({ draft, set, errors, disabled }: SectionProps) {
  return (
    <Section title="Property specification">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Bedrooms" error={errors.bedrooms}>
          <input
            className={inputClass(errors.bedrooms)}
            inputMode="numeric"
            value={draft.bedrooms}
            disabled={disabled}
            placeholder="3"
            onChange={(e) => set("bedrooms", e.target.value)}
          />
        </Field>

        <Field label="Lot area (sqm)" error={errors.lotArea}>
          <input
            className={inputClass(errors.lotArea)}
            inputMode="decimal"
            value={draft.lotArea}
            disabled={disabled}
            placeholder="150"
            onChange={(e) => set("lotArea", e.target.value)}
          />
        </Field>

        <Field label="Bathrooms" error={errors.bathrooms}>
          <input
            className={inputClass(errors.bathrooms)}
            inputMode="numeric"
            value={draft.bathrooms}
            disabled={disabled}
            placeholder="2"
            onChange={(e) => set("bathrooms", e.target.value)}
          />
        </Field>

        <Field label="Floor area (sqm)" error={errors.floorArea}>
          <input
            className={inputClass(errors.floorArea)}
            inputMode="decimal"
            value={draft.floorArea}
            disabled={disabled}
            placeholder="120"
            onChange={(e) => set("floorArea", e.target.value)}
          />
        </Field>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-medium text-muted-foreground">Furnished</p>
        <div role="radiogroup" aria-label="Furnished" className="inline-flex rounded-lg bg-muted p-1">
          {[true, false].map((value) => (
            <button
              key={String(value)}
              type="button"
              role="radio"
              aria-checked={draft.furnished === value}
              disabled={disabled}
              onClick={() => set("furnished", value)}
              className={cn(
                "rounded-md px-4 py-1.5 text-sm font-medium transition-colors disabled:opacity-60",
                draft.furnished === value
                  ? "bg-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {value ? "Yes" : "No"}
            </button>
          ))}
        </div>
      </div>

      <AmenityPicker
        value={draft.amenities}
        onChange={(next) => set("amenities", next)}
        disabled={disabled}
        error={errors.amenities}
      />
    </Section>
  );
}