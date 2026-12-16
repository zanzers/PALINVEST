import "server-only";
import { LISTING_IMAGES_BUCKET, LISTING_IMAGES_TABLE } from "@/config/listingOptions";
import { fromSpecRows } from "@/lib/listing/specification";
import { createAdminClient } from "@/lib/supabase/admin";
import { SPEC_TABLE, type ListingDetail } from "@/types/ListingTypes";

const toNumber = (value: unknown): number | null => { if (value === null || value === undefined) return null; const n = Number(value); return Number.isFinite(n) ? n : null };


export async function getListingDetail(userId: string, listingId: string): Promise<ListingDetail | null> {
  const admin = createAdminClient();

  const { data: listing } = await admin
    .from("listings")
    .select("id, title, description, status, created_at")
    .eq("id", listingId)
    .eq("created_by", userId)
    .maybeSingle();
  if (!listing) return null;

  const [detailsRes, imagesRes] = await Promise.all([
    admin
      .from("property_details")
      .select("id, unit_type, listing_type, price, floor_area, lot_area")
      .eq("listing_id", listingId)
      .limit(1),
    admin
      .from(LISTING_IMAGES_TABLE)
      .select("id, file_path, position")
      .eq("listing_id", listingId)
      .order("position", { ascending: true }),
  ]);

  const details = detailsRes.data?.[0] ?? null;

  const [locationRes, specRes] = details
    ? await Promise.all([
        admin
          .from("locations")
          .select("address, latitude, longitude")
          .eq("property_details_id", details.id)
          .limit(1),
        admin.from(SPEC_TABLE).select("specification, value").eq("property_details_id", details.id),
      ])
    : [null, null];

  const location = locationRes?.data?.[0] ?? null;
  const specs = fromSpecRows(specRes?.data ?? []);
  const bucket = admin.storage.from(LISTING_IMAGES_BUCKET);

  return {
    id: listing.id,
    title: listing.title,
    description: listing.description,
    status: listing.status,
    createdAt: listing.created_at,
    propertyType: details?.unit_type ?? null,
    listingType: details?.listing_type ?? null,
    price: toNumber(details?.price),
    lotArea: toNumber(details?.lot_area),
    floorArea: toNumber(details?.floor_area),
    bedrooms: specs.bedrooms,
    bathrooms: specs.bathrooms,
    furnished: specs.furnished,
    amenities: specs.amenities,
    address: location?.address ?? null,
    latitude: toNumber(location?.latitude),
    longitude: toNumber(location?.longitude),
    images: (imagesRes.data ?? []).map((image) => ({
      id: image.id,
      url: image.file_path.startsWith("http")
        ? image.file_path
        : bucket.getPublicUrl(image.file_path).data.publicUrl,
    })),
  };
}