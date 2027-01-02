import { createClient } from "@supabase/supabase-js";
import "server-only";



export function createCatalogClient(){

    return createClient(
        process.env.SUPABASE_URL!,
        process.env.SUPABASE_ANON_KEY!,
        {
            auth: {
                persistSession: false,
            },
        },
    );
}