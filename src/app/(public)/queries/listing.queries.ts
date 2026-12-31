import "server-only";
import { createClient } from "@supabase/supabase-js";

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

  const bucket = process.env.SUPABASE_PROPERTY_BUCKET;

  if (!bucket) {
    throw new Error("SUPABASE_PROPERTY_BUCKET is not configured.");
  }

  return data.flatMap((listing) => {
    const sortedImages = [...(listing.images ?? [])].sort(
      (a, b) => a.position - b.position,
    );

    const images = sortedImages.map((image) => ({
      id: image.id,
      url: supabase.storage
        .from(bucket)
        .getPublicUrl(image.file_path.replace(/^\/+/, "")).data.publicUrl,
    }));

    return listing.property_details.map((unit) => {
      const location = [unit.locations].flat()[0];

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

        imageUrl: images[0]?.url ?? null,
        coverUrl: images[0]?.url ?? null,
        images,

        isFeatured: listing.is_featured,
      };
    });
  });
}