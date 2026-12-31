import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

type ImageRow = {
  id: string;
  file_path: string;
  position: number;
};

type LocationRow = {
  city: string | null;
  address: string;
};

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

type ListingRow = {
  id: string;
  title: string;
  description: string;
  status: string;
  is_featured: boolean;
  created_at: string | null;
  property_details: PropertyDetailRow[] | null;
  images: ImageRow[] | null;
};

function transformListings(
  data: ListingRow[],
  supabase: SupabaseClient,
) {
  const bucket = process.env.SUPABASE_PROPERTY_BUCKET;

  if (!bucket) {
    throw new Error("Missing SUPABASE_PROPERTY_BUCKET environment variable");
  }

  return data.flatMap((listing) => {
    const sortedImages = [...(listing.images ?? [])].sort(
      (a: ImageRow, b: ImageRow) => a.position - b.position,
    );

    const imageList = sortedImages.map((image) => ({
      id: image.id,
      url: supabase.storage
        .from(bucket)
        .getPublicUrl(image.file_path.replace(/^\/+/, "")).data.publicUrl,
    }));

    return (listing.property_details ?? []).map((unit) => {
      const location = Array.isArray(unit.locations)
        ? unit.locations[0]
        : unit.locations;

      return {
        id: unit.id,
        listingId: listing.id,

        title: listing.title,
        description: listing.description,

        type: unit.listing_type,
        unitType: unit.unit_type,

        price: unit.price,
        floorArea: unit.floor_area,
        lotArea: unit.lot_area,

        city: location?.city?.trim() || null,
        address: location?.address || null,

        specifications: unit.property_specifications ?? [],

        imageUrl: imageList[0]?.url ?? null,
        coverUrl: imageList[0]?.url ?? null,
        images: imageList,

        isFeatured: listing.is_featured,
        createdAt: listing.created_at,
      };
    });
  });
}

export async function getAgentListings(agentId: string) {
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
      },
    },
  );

  const { data, error } = await supabase
    .from("listings")
    .select(`
      id,
      title,
      description,
      status,
      is_featured,
      created_at,
      property_details (
        id,
        listing_type,
        unit_type,
        price,
        floor_area,
        lot_area,
        locations (
          city,
          address
        ),
        property_specifications (
          specification,
          value
        )
      ),
      images (
        id,
        file_path,
        position
      )
    `)
    .eq("created_by", agentId)
    .eq("status", "active");

  if (error) {
    throw new Error(`Failed to fetch agent listings: ${error.message}`);
  }

  return transformListings((data ?? []) as ListingRow[], supabase);
}

export async function getLatestAgentListings(agentId: string) {
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
      },
    },
  );

  const { data, error } = await supabase
    .from("listings")
    .select(`
      id,
      title,
      description,
      status,
      is_featured,
      created_at,
      property_details (
        id,
        listing_type,
        unit_type,
        price,
        floor_area,
        lot_area,
        locations (
          city,
          address
        ),
        property_specifications (
          specification,
          value
        )
      ),
      images (
        id,
        file_path,
        position
      )
    `)
    .eq("created_by", agentId)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(8);

  if (error) {
    throw new Error(`Failed to fetch latest listings: ${error.message}`);
  }

  return transformListings((data ?? []) as ListingRow[], supabase);
}