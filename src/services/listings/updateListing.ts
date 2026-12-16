import "server-only";
import { toSpecRows } from "@/lib/listing/specification";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ListingUpdateInput } from "@/schema/listingSchema";
import type { Done } from "@/types/GlobalTypes";
import { SPEC_TABLE } from "@/types/ListingTypes";

export async function updateListing(userId: string, listingId: string, input: ListingUpdateInput): Promise<Done> {
  const admin = createAdminClient();

  const fail = (step: string, message?: string): Done => {
    console.error(`updateListing failed at "${step}":`, message);
    return { ok: false, error: "Could not save your changes." };
  };

  // the owner check and the update are the same query
  const { data: listing, error: listingError } = await admin
    .from("listings")
    .update({ title: input.title, description: input.description, status: input.status })
    .eq("id", listingId)
    .eq("created_by", userId)
    .select("id")
    .maybeSingle();
  if (listingError) return fail("listing", listingError.message);
  if (!listing) return { ok: false, error: "Listing not found." };

  // details
  const detailValues = {
    unit_type: input.propertyType,
    listing_type: input.listingType,
    price: input.price,
    floor_area: input.floorArea,
    lot_area: input.lotArea,
  };

  const { data: existing } = await admin
    .from("property_details")
    .select("id")
    .eq("listing_id", listingId)
    .limit(1)
    .maybeSingle();

  let detailsId: string;
  if (existing) {
    const { error } = await admin.from("property_details").update(detailValues).eq("id", existing.id);
    if (error) return fail("details", error.message);
    detailsId = existing.id;
  } else {
    const { data, error } = await admin
      .from("property_details")
      .insert({ listing_id: listingId, ...detailValues })
      .select("id")
      .single();
    if (error || !data) return fail("details insert", error?.message);
    detailsId = data.id;
  }

  // location
  const locationValues = { address: input.address, latitude: input.latitude, longitude: input.longitude };

  const { data: updatedLocation, error: locationError } = await admin
    .from("locations")
    .update(locationValues)
    .eq("property_details_id", detailsId)
    .select("id");
  if (locationError) return fail("location", locationError.message);

  if (!updatedLocation || updatedLocation.length === 0) {
    const { error } = await admin.from("locations").insert({ property_details_id: detailsId, ...locationValues });
    if (error) return fail("location insert", error.message);
  }

  // specifications: replace the rows, and put the old ones back if the new ones fail
  const { data: oldSpecs } = await admin
    .from(SPEC_TABLE)
    .select("specification, value")
    .eq("property_details_id", detailsId);

  const { error: clearError } = await admin.from(SPEC_TABLE).delete().eq("property_details_id", detailsId);
  if (clearError) return fail("specification clear", clearError.message);

  const { error: specError } = await admin
    .from(SPEC_TABLE)
    .insert(toSpecRows(input).map((row) => ({ property_details_id: detailsId, ...row })));

  if (specError) {
    if (oldSpecs && oldSpecs.length > 0) {
      await admin
        .from(SPEC_TABLE)
        .insert(oldSpecs.map((row) => ({ property_details_id: detailsId, ...row })));
    }
    return fail("specification", specError.message);
  }

  return { ok: true };
}