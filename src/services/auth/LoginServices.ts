import { LoginResult } from "@/types/session";
import { loginSchema } from "@/components/auth/imports";
import { createClient } from "@/lib/supabase/server";




export async function loginWithPassword( input: unknown, remember: boolean): Promise<LoginResult> {

    const parsed = loginSchema.safeParse(input);

    if(!parsed.success) return { ok: false, error: "Please enter a valid email and password."};

    const supabase = await createClient({ persist: remember });

    const { data, error } = await supabase.auth.signInWithPassword({ email: parsed.data.email, password: parsed.data.password });
    if(error || !data.user) return { ok: false, error: "Incorrect email or password."};


    const [profileRes, roleRes ] = await Promise.all([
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
        ok: true,
        user: {
        id: data.user.id,
        email: data.user.email ?? parsed.data.email,
        fullName: profileRes.data?.full_name ?? null,
        avatarUrl: profileRes.data?.avatar_url ?? null,
        role: roleRes.data?.role ?? null,
        },
    };

}