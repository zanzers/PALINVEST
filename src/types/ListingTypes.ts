export const FAILED: Result = { ok: false, error: "Could not save the listing." } as const ;

export const SPEC_TABLE = "property_specifications";

export type ListingsProps = {
  value: string[];
  onChange: (next: string[]) => void;
  disabled?: boolean;
  error?: string;
};

export type ImageProps = {
  items: PickedImage[];
  onChange: (next: PickedImage[]) => void;
  disabled?: boolean;
};


export type MapProps = {
  latitude: number | null;
  longitude: number | null;
  onChange: (latitude: number, longitude: number) => void;
  onAddressSelect: (address: string) => void;
};




export type ListingDraft = {
  propertyType: string;
  listingType: string;
  title: string;
  price: string;
  description: string;
  bedrooms: string;
  bathrooms: string;
  lotArea: string;
  floorArea: string;
  furnished: boolean;
  amenities: string[];
  address: string;
  latitude: number | null;
  longitude: number | null;
};

export const EMPTY_DRAFT: ListingDraft = {
  propertyType: "",
  listingType: "sale",
  title: "",
  price: "",
  description: "",
  bedrooms: "",
  bathrooms: "",
  lotArea: "",
  floorArea: "",
  furnished: false,
  amenities: [],
  address: "",
  latitude: null,
  longitude: null,
};

export type SetField = <K extends keyof ListingDraft>(key: K, value: ListingDraft[K]) => void;

export type FieldErrors = Partial<Record<keyof ListingDraft, string>>;

export type SectionProps = {
  draft: ListingDraft;
  set: SetField;
  errors: FieldErrors;
  disabled?: boolean;
};


export type Result = { ok: true; id: string } | { ok: false; error: string };
export type PickedImage = { id: string; file: File; url: string };

