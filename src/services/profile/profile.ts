import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Done, ProfileData, ProfileUpdate } from "@/types/GlobalTypes";
import { SocialLink } from "@/config/socialConfig";

export async function getProfile(userId: string, email: string): Promise<ProfileData> {
  const { data } = await createAdminClient()
    .from("users")
    .select("full_name, headline, phone, bio, avatar_url, banner_url, socials")
    .eq("id", userId)
    .maybeSingle();

  return {
    id: userId,
    email,
    fullName: data?.full_name ?? "",
    headline: data?.headline ?? null,
    phone: data?.phone ?? null,
    bio: data?.bio ?? null,
    avatarUrl: data?.avatar_url ?? null,
    bannerUrl: data?.banner_url ?? null,
    socials: Array.isArray(data?.socials) ? (data.socials as SocialLink[]) : [],
  };
}


export async function updateProfile(userId: string, input: ProfileUpdate): Promise<Done> {
  const { error } = await createAdminClient()
    .from("users")
    .update({
      full_name: input.fullName,
      headline: input.headline,
      phone: input.phone,
      bio: input.bio,
      socials: input.socials,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    console.error("profile update failed:", error.message);
    return { ok: false, error: "Could not save your profile." };
  }
  return { ok: true };
}