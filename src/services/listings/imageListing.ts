import "server-only";
import { LISTING_IMAGES_TABLE } from "@/config/listingOptions";
import { createAdminClient } from "@/lib/supabase/admin";


export async function renumberImages(listingId: string, firstId?: string) {
  const admin = createAdminClient();

  const { data } = await admin
    .from(LISTING_IMAGES_TABLE)
    .select("id, position")
    .eq("listing_id", listingId)
    .order("position", { ascending: true });

  const rows = data ?? [];
  const ordered = firstId
    ? [...rows.filter((r) => r.id === firstId), ...rows.filter((r) => r.id !== firstId)]
    : rows;

  await Promise.all(
    ordered.map((row, index) =>
      row.position === index ? null : admin.from(LISTING_IMAGES_TABLE).update({ position: index }).eq("id", row.id),
    ),
  );
}