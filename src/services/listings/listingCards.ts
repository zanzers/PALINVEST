import "server-only";
import { LISTING_IMAGES_BUCKET, LISTING_IMAGES_TABLE} from "@/config/listingOptions";
import { createAdminClient } from "@/lib/supabase/admin";
import { newSince, type ListingCardData } from "@/types/ListingTypes";



export async function listListingCards(userId: string): Promise<ListingCardData[]> {

    const admin = createAdminClient();

    const { data: listings, error } = await admin.from("listings").select("id, title, status, created_at").eq("created_by", userId).order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    if (!listings || listings.length === 0) return [];

    const ids = listings.map((l) => l.id);

    const [detailsRes, imagesRes] = await Promise.all([
        admin.from("property_details").select("id, listing_id, listing_type, unit_type, price").in("listing_id", ids),
        admin
        .from(LISTING_IMAGES_TABLE)
        .select("listing_id, file_path, position")
        .in("listing_id", ids)
        .order("position", { ascending: true }),
    ]);


    if (detailsRes.error) console.error("list card details failed:", detailsRes.error.message);
    if (imagesRes.error) console.error("list card images failed:", imagesRes.error.message);

    const details = detailsRes.data ?? [];

    const locationsRes = details.length === 0 ? null
        : await admin.from("locations").select("property_details_id, address").in("property_details_id", details.map((d) => d.id));
    
    
    if (locationsRes?.error) console.error("list card locations failed:", locationsRes.error.message);

    const detailsByListing = new Map<string, typeof details>();

    for (const row of details) {
        detailsByListing.set(row.listing_id, [...(detailsByListing.get(row.listing_id) ?? []), row]);
    }

    const addressByDetails = new Map<string, string>();
    for (const row of locationsRes?.data ?? []) {
        if (row.address) addressByDetails.set(row.property_details_id, row.address);
    }

    const bucket = admin.storage.from(LISTING_IMAGES_BUCKET);
    const coverByListing = new Map<string, string>();
    for (const image of imagesRes.data ?? []) {
        if (coverByListing.has(image.listing_id)) continue; // images arrive in position order, so the first is the cover
        coverByListing.set(
        image.listing_id,
        image.file_path.startsWith("http") ? image.file_path : bucket.getPublicUrl(image.file_path).data.publicUrl,
        );
    }


    return listings.map((l) => {
        const rows = detailsByListing.get(l.id) ?? [];
        const prices = rows.map((r) => Number(r.price)).filter((p) => Number.isFinite(p));
        const first = rows[0];

        return {
        id: l.id,
        title: l.title,
        status: l.status,
        createdAt: l.created_at,
        isNew: new Date(l.created_at).getTime() >= newSince,
        listingType: first?.listing_type ?? null,
        propertyType: first?.unit_type ?? null,
        price: prices.length > 0 ? Math.min(...prices) : null,
        priceFrom: rows.length > 1,
        address: first ? (addressByDetails.get(first.id) ?? null) : null,
        coverUrl: coverByListing.get(l.id) ?? null,
        };
    });
}