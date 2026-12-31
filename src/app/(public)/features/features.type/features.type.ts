import { House, KeyRound, Building2 } from "lucide-react";



export type CatalogLayout_Props = { children: React.ReactNode;}
export type CatalogHeader_Props = Record<string, never>;

export type CatalogPage_Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    purpose?: string;
    q?: string;
    location?: string;
    budget?: string;
  }>;
};



export type CatalogHero_Props = {
  agentName: string;
  agentImage?: string | null;
};

export type Property = {
  id: string;
  title: string;
  type: string;
  price: number;
  floorArea: number | null;
  city: string | null;
  imageUrl: string | null;
  isFeatured: boolean;
  specifications: {
    specification: string;
    value: string;
  }[];
};

export type Property_Props = {
  properties: Property[];
};



export const CATEGORIES = [
  {
    label: "Buy",
    value: "sale",
    icon: House,
  },
  {
    label: "Rent",
    value: "rent",
    icon: KeyRound,
  },
  {
    label: "Pre-selling",
    value: "preselling",
    icon: Building2,
  },
] as const;