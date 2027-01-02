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



export type AgentProfile = {
  id: string;
  full_name: string;
  avatar_url: string | null;
  banner_url?: string | null;
  headline?: string | null;
  phone?: string | null;
  bio?: string | null;
  socials: {
    platform: string;
    value: string;
  }[] | null;
  video_url: string | null;
}

export type CatalogAgent_Props = {
  agent: AgentProfile;
}

export type CatalogHero_Props = {
  agentName: string;
  agentImage?: string | null;
};


export type Property = {
  id: string;
  listingId: string;
  title: string;
  description: string;

  type: string;
  unitType: string;

  price: number;
  floorArea: number | null;

  city: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;

  imageUrl: string | null;
  coverUrl: string | null;

  images: {
    id: string;
    url: string;
  }[],
  
  specifications: {
    specification: string;
    value: string;
  }[];

  isFeatured: boolean;
  createdAt: string | null;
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