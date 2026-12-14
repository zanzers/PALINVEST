import "server-only";
import { LISTING_IMAGES_BUCKET, LISTING_IMAGES_TABLE } from "@/config/listingOptions";
import { MAX_POST_IMAGES } from "@/config/publishing";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ListingOption } from "@/types/GlobalTypes";

export async function listMyListings(userId: string): Promise<ListingOption[]> {
  const admin = createAdminClient();

  const { data: listings, error } = await admin
    .from("listings")
    .select("id, title, status, description")
    .eq("created_by", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  if (!listings || listings.length === 0) return [];

  const { data: images, error: imagesError } = await admin
    .from(LISTING_IMAGES_TABLE)
    .select("listing_id, file_path, position")
    .in("listing_id", listings.map((l) => l.id))
    .order("position", { ascending: true });

  // missing photos shouldn't take the whole page down
  if (imagesError) console.error("list listing images failed:", imagesError.message);

  const bucket = admin.storage.from(LISTING_IMAGES_BUCKET);
  const urlsByListing = new Map<string, string[]>();

  for (const image of images ?? []) {
    const urls = urlsByListing.get(image.listing_id) ?? [];
    if (urls.length >= MAX_POST_IMAGES) continue;

    // older rows may already hold a full URL
    const url = image.file_path.startsWith("http")
      ? image.file_path
      : bucket.getPublicUrl(image.file_path).data.publicUrl;

    urls.push(url);
    urlsByListing.set(image.listing_id, urls);
  }

  return listings.map((l) => ({
    id: l.id,
    code: null, // no longer used. It stays in the type so existing code keeps compiling
    title: l.title,
    status: l.status,
    description: l.description,
    imageUrls: urlsByListing.get(l.id) ?? [],
  }));
}