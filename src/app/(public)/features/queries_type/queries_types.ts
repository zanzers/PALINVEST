import { Property } from "../features.type/features.type";

type SpecificationRow = {
  specification: string;
  value: string;
};

type PropertyDetailRow = {
  id: string;
  listing_type: string;
  unit_type: string;
  price: number;
  floor_area: number | null;
  lot_area: number | null;
  locations: LocationRow | LocationRow[] | null;
  property_specifications: SpecificationRow[] | null;
};

export type ImageRow = {
  id: string;
  file_path: string;
  position: number;
};

export type LocationRow = {
  city: string | null;
  address: string;
  latitude: number | string;
  longitude: number | string;
};


export type ListingRow = {
  id: string;
  title: string;
  description: string;
  status: string;
  is_featured: boolean;
  created_at: string | null;
  property_details: PropertyDetailRow[] | null;
  images: ImageRow[] | null;
};


export type CatalogNearbyProps = {
  properties: Property[];
  excludeIds?: string[];
};

export type Coordinates = {
  latitude: number;
  longitude: number;
};