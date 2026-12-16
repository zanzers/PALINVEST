import type { FieldErrors, ListingDetail, ListingDraft } from "@/types/ListingTypes";


const toNumber = (value: string): number | null => {
  const clean = value.replace(/,/g, "").trim();
  if (clean === "") return null;
  const n = Number(clean);
  return Number.isFinite(n) ? n : NaN;
};


export function listingPayload(draft: ListingDraft) {
  return {
    propertyType: draft.propertyType,
    listingType: draft.listingType,
    title: draft.title,
    price: toNumber(draft.price),
    status: draft.status,
    description: draft.description,
    bedrooms: toNumber(draft.bedrooms),
    bathrooms: toNumber(draft.bathrooms),
    lotArea: toNumber(draft.lotArea),
    floorArea: toNumber(draft.floorArea),
    furnished: draft.furnished,
    amenities: draft.amenities,
    address: draft.address,
    latitude: draft.latitude,
    longitude: draft.longitude,
  };
}


export function applyPatch(draft: ListingDraft, patch: Partial<ListingDraft>): ListingDraft {
  const found = Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined)) as Partial<ListingDraft>;

  return {
    ...draft,
    ...found,
    amenities: found.amenities ? Array.from(new Set([...draft.amenities, ...found.amenities])) : draft.amenities,
  };
}

const WRONG_TYPE: Partial<Record<keyof ListingDraft, string>> = {
  price: "Enter the price.",
  bedrooms: "Enter a whole number.",
  bathrooms: "Enter a whole number.",
  lotArea: "Enter a valid number.",
  floorArea: "Enter a valid number.",
  status: "Choose a status.",
};

type Issue = { path: PropertyKey[]; code: string; message: string };


export function toFieldErrors(issues: Issue[]): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues) {
    const key = issue.path[0] as keyof ListingDraft | undefined;
    if (!key || errors[key]) continue;
    errors[key] = issue.code === "invalid_type" ? (WRONG_TYPE[key] ?? "Invalid value.") : issue.message;
  }
  return errors;
}

export function formatPeso(value: string): string | null {
  const n = toNumber(value);
  if (n === null || !Number.isFinite(n) || n <= 0) return null;
  return new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(n);
}


export function detailsToDraft(d: ListingDetail): ListingDraft {

  const text = (n: number | null) => (n === null ? "" : String(n));
  
  return {
    propertyType: d.propertyType ?? "",
    listingType: d.listingType ?? "sale",
    status: d.status ?? "active",
    title: d.title,
    price: text(d.price),
    description: d.description ?? "",
    bedrooms: text(d.bedrooms),
    bathrooms: text(d.bathrooms),
    lotArea: text(d.lotArea),
    floorArea: text(d.floorArea),
    furnished: d.furnished,
    amenities: d.amenities,
    address: d.address ?? "",
    latitude: d.latitude,
    longitude: d.longitude,
  }; 
  
}