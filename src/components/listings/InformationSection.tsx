"use client";

import {
  LISTING_STATUSES,
  LISTING_STATUS_LABELS,
  LISTING_TYPE_LABELS,
  LISTING_TYPE_VALUES,
  PROPERTY_TYPES,
} from "@/config/listingOptions";
import { formatPeso } from "@/lib/listing/draft";
import type { PickedImage, SectionProps } from "@/types/ListingTypes";
import { Field, Section, inputClass, textareaClass } from "./FormSection";
import { ImagePicker } from "./ImagePicker";

type Props = SectionProps & {
  /** Create form only. On the edit page photos are managed separately. */
  images?: PickedImage[];
  onImagesChange?: (next: PickedImage[]) => void;
  /** Edit form only. */
  showStatus?: boolean;
};

const labelFor = (status: string) =>
  LISTING_STATUS_LABELS[status] ?? status.charAt(0).toUpperCase() + status.slice(1);

export function InformationSection({ draft, set, errors, disabled, images, onImagesChange, showStatus }: Props) {
  const priceLabel = draft.listingType === "rent" ? "Monthly rent (PHP)" : "Price (PHP)";

  // keep a status the listing already has, even if it isn't in the standard list
  const statusOptions = Array.from(new Set<string>([draft.status, ...LISTING_STATUSES]));

  return (
    <Section title="Property information">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Property type" error={errors.propertyType}>
          <select
            className={inputClass(errors.propertyType)}
            value={draft.propertyType}
            disabled={disabled}
            onChange={(e) => set("propertyType", e.target.value)}
          >
            <option value="">Select a type…</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Listing type" error={errors.listingType}>
          <select
            className={inputClass(errors.listingType)}
            value={draft.listingType}
            disabled={disabled}
            onChange={(e) => set("listingType", e.target.value)}
          >
            {LISTING_TYPE_VALUES.map((v) => (
              <option key={v} value={v}>
                {LISTING_TYPE_LABELS[v]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {showStatus && (
        <Field label="Status" error={errors.status}>
          <select
            className={inputClass(errors.status)}
            value={draft.status}
            disabled={disabled}
            onChange={(e) => set("status", e.target.value)}
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {labelFor(s)}
              </option>
            ))}
          </select>
        </Field>
      )}

      <Field label="Title" error={errors.title}>
        <input
          className={inputClass(errors.title)}
          value={draft.title}
          maxLength={150}
          disabled={disabled}
          placeholder="Modern 2-Storey House in Sicsican"
          onChange={(e) => set("title", e.target.value)}
        />
      </Field>

      <Field label={priceLabel} error={errors.price} hint={formatPeso(draft.price) ?? undefined}>
        <input
          className={inputClass(errors.price)}
          inputMode="decimal"
          value={draft.price}
          disabled={disabled}
          placeholder="4500000"
          onChange={(e) => set("price", e.target.value)}
        />
      </Field>

      <Field label="Description (optional)" error={errors.description} hint={`${draft.description.length}/5000`}>
        <textarea
          className={textareaClass(errors.description)}
          value={draft.description}
          maxLength={5000}
          disabled={disabled}
          onChange={(e) => set("description", e.target.value)}
        />
      </Field>

      {images && onImagesChange && <ImagePicker items={images} onChange={onImagesChange} disabled={disabled} />}
    </Section>
  );
}