import "server-only";
import { LISTING_STATUS_ON_CREATE } from "@/config/listingOptions";
import { toSpecRows } from "@/lib/listing/specification";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ListingInput } from "@/schema/listingSchema";
import { FAILED, Result, SPEC_TABLE } from "@/types/ListingTypes";



export async function createListing(userId: string, input: ListingInput): Promise<Result> {
    const admin = createAdminClient();

    const created: { table: string; id: string }[] = [];



    const listing = await insertRows("listing", "listings", [
        {
        title: input.title,
        description: input.description,
        status: LISTING_STATUS_ON_CREATE,
        created_by: userId,
        },
    ]);
    if (!listing) return FAILED;
    const listingId = listing[0];

    
    const details = await insertRows("details", "property_details", [
        {
        listing_id: listingId,
        unit_type: input.propertyType,
        listing_type: input.listingType,
        price: input.price,
        floor_area: input.floorArea,
        lot_area: input.lotArea,
        },
    ]);
    if (!details) return FAILED;
    const detailsId = details[0];

    const location = await insertRows("location", "locations", [
        {
        property_details_id: detailsId,
        address: input.address,
        latitude: input.latitude,
        longitude: input.longitude,
        },
    ]);
    if (!location) return FAILED;

    const specs = await insertRows(
        "specification",
        SPEC_TABLE,
        toSpecRows(input).map((row) => ({ property_details_id: detailsId, ...row })),
    );
    if (!specs) return FAILED;

    return { ok: true, id: listingId };



    async function insertRows( step: string, table: string, rows: Record<string, unknown>[]): Promise<string[] | null> {
        const { data, error } = await admin.from(table).insert(rows).select("id");

        if (error || !data) {
        console.error(`createListing failed at "${step}":`, error?.message);
        // children are removed before the rows they point at
        for (const row of [...created].reverse()) {
            await admin.from(row.table).delete().eq("id", row.id);
        }
        return null;
        }

        for (const row of data) created.push({ table, id: row.id });
        return data.map((row) => row.id as string);
  }
}


