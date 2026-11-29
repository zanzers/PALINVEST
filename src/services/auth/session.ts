import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { SessionUser } from "@/types/session";



export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
    
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();

    if(!data.user) return null;

    const [profileRes, roleRes] = await Promise.all([
        supabase
            .from("users")
            .select("full_name, avatar_url")
            .eq("id", data.user.id)
            .maybeSingle(),
        supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", data.user.id)
            .limit(1)
            .maybeSingle(),
    ]);

    return {
        id: data.user.id,
        email: data.user.email ?? "",
        fullName: profileRes.data?.full_name ?? null,
        avatarUrl: profileRes.data?.avatar_url ?? null,
        role: roleRes.data?.role ?? null,
    };
});

export async function signOutUser(){
    const supabase = await createClient();
    await supabase.auth.signOut();
}