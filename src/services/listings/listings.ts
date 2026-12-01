import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { ListingOption } from "@/types/GlobalTypes";
import { MAX_POST_IMAGES } from "@/config/publishing";

export async function listMyListings(userId: string): Promise<ListingOption[]>{

    const { data, error } = await createAdminClient()
        .from("listings")
        .select("id, code, title, status, description, listing_images(url, position)")
        .eq("created_by", userId)
        .order("created_at", { ascending: false });
    
    if(error) throw new Error(error.message);


    return (data ?? []).map((l) => ({
        id: l.id,
        code: l.code,
        title: l.title,
        status: l.status,
        description: l.description,
        imageUrls: [...(l.listing_images ?? [])]
        .sort((a: { position: number }, b: { position: number }) => a.position - b.position)
        .slice(0, MAX_POST_IMAGES)
        .map((i: { url: string }) => i.url),
    }));
}