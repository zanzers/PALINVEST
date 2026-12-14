import type { ListingInput } from "@/schema/listingSchema";
import type { Done } from "@/types/GlobalTypes";

export async function createListingRequest( input: ListingInput ): Promise<{ ok: true; id: string } | { ok: false; error: string }> {

    const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
    });
    return res.json();
}

export async function uploadListingImage(listingId: string, file: File): Promise<Done> {
    const body = new FormData();
    body.append("file", file);

    const res = await fetch(`/api/listings/${listingId}/images`, { method: "POST", body });
    return res.json();
}