import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { ListingOption } from "@/types/GlobalTypes";

export async function listMyListings(userId: string): Promise<ListingOption[]>{

    const { data, error } = await createAdminClient()
        .from("listings")
        .select("id,code,title,status,description")
        .eq("created_by", userId)
        .order("created_at", { ascending: false });
    
    if(error) throw new Error(error.message);

    return data ?? [];
}