import { NEW_LISTING_DAYS } from "@/config/listingOptions";


const DAY_MS = 86_400_000;
export const FAILED: Result = { ok: false, error: "Could not save the listing." } as const ;
export const SPEC_TABLE = "property_specifications";
export const newSince = Date.now() - NEW_LISTING_DAYS * DAY_MS;
export type SetField = <K extends keyof ListingDraft>(key: K, value: ListingDraft[K]) => void;
export type FieldErrors = Partial<Record<keyof ListingDraft, string>>;
export type Result = { ok: true; id: string } | { ok: false; error: string };
export type PickedImage = { id: string; file: File; url: string };


export type PageParamsType = {
  params: Promise<{ type: string}>
};

export type CreatedType = {
  id: string;
  failed: PickedImage[]
};

export type EditProps = {
  edit? : {
    listingId: string;
    initial: ListingDraft
  }
};


export type ListingSectionProps = {
  id: string;
  title: string;
  href?: string;
  listings: ListingCardData[];
  emptyText?: string;
};



export type ListingCardData = {
    id: string;
    title: string;
    status: string | null;
    createdAt: string;
    isNew: boolean;
    listingType: string | null;
    price: number | null;
    priceFrom: boolean; 
    address: string | null;
    propertyType: string | null;
    coverUrl: string | null;
}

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
  status: string;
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
  status: "Active",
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

export type SectionProps = {
  draft: ListingDraft;
  set: SetField;
  errors: FieldErrors;
  disabled?: boolean;
};



export type ListingDetail = {
  id: string;
  title: string;
  description: string | null;
  status: string | null;
  createdAt: string;
  propertyType: string | null;
  listingType: string | null;
  price: number | null;
  lotArea: number | null;
  floorArea: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  furnished: boolean;
  amenities: string[];
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  images: { id: string; url: string }[];
};