import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ImageRow,  ListingRow } from "../features/queries_type/queries_types";
import { createCatalogClient } from "./queries.client";
import { Property } from "../features/features.type/features.type";






function transformListings( data: ListingRow[], supabase: SupabaseClient ): Property[] {

  const bucket = process.env.SUPABASE_PROPERTY_BUCKET;

  if (!bucket) throw new Error("Missing SUPABASE_PROPERTY_BUCKET environment variable");
  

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
        
    console.log("========== PROPERTY TRANSFORM ==========");

    console.log("Listing ID:", listing.id);
    console.log("Property ID:", unit.id);

    console.log("Raw location:", unit.locations);
    console.log("Resolved location:", location);

    console.log("Latitude:", location?.latitude);
    console.log("Longitude:", location?.longitude);
    console.log("City:", location?.city);

    console.log("========================================");
    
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

        latitude: location?.latitude != null ? Number(location.latitude) : null,
        longitude: location?.longitude != null ? Number(location.longitude) : null,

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

  const supabase = createCatalogClient();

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
          address,
          latitude,
          longitude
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

  const supabase = createCatalogClient();
  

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
          address,
          latitude,
          longitude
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