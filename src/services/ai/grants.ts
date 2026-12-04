import "server-only";
import { createClient } from "@/lib/supabase/server";
import { AiGrant, Done } from "@/types/AITypes";



export async function listAiGrants(): Promise<AiGrant[]>{
    const supabase = await createClient();
    const { data, error } = await supabase.auth.oauth.listGrants();

    if(error){
         console.error("list grants failed:", error.message)
         return [];
    };

    return (data ?? []).map((grant) => ({
        id: grant.client.id,
        clientId: grant.client.id,
        clientName: grant.client.name,
        connectedAt: grant.granted_at,
    }));
}


export async function revokeAiGrant(clientId: string): Promise<Done>{

    const supabase = await createClient();
    const { error } = await supabase.auth.oauth.revokeGrant({clientId});

    if(error) { 
        console.error("revoke grant failed:", error.message);
        return { ok: false, error: "Could not disconnect this app."};

    }
    return { ok: true };
}