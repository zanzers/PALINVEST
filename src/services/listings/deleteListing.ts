import "server-only";
import { LISTING_IMAGES_BUCKET, LISTING_IMAGES_TABLE } from "@/config/listingOptions";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Done } from "@/types/GlobalTypes";

export async function deleteListing(userId: string, listingId: string): Promise<Done> {
  const admin = createAdminClient();

  const { data: listing } = await admin
    .from("listings")
    .select("id")
    .eq("id", listingId)
    .eq("created_by", userId)
    .maybeSingle();
  if (!listing) return { ok: false, error: "Listing not found." };

  // remember the photo files, they're removed once the listing is gone
  const { data: images } = await admin.from(LISTING_IMAGES_TABLE).select("file_path").eq("listing_id", listingId);

  // stop anything that would still post this listing
  await admin.from("publish_jobs").delete().eq("listing_id", listingId).eq("status", "scheduled");
  await admin.from("publish_schedules").delete().eq("listing_id", listingId);

  const { error } = await admin.from("listings").delete().eq("id", listingId).eq("created_by", userId);
  if (error) {
    console.error("deleteListing failed:", error.message);
    return {
      ok: false,
      error:
        error.code === "23503"
          ? "This listing still has post history attached, so it can't be deleted yet."
          : "Could not delete the listing.",
    };
  }

  const paths = (images ?? []).map((i) => i.file_path).filter((p) => !p.startsWith("http"));
  if (paths.length > 0) await admin.storage.from(LISTING_IMAGES_BUCKET).remove(paths);

  return { ok: true };
}