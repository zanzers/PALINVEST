import { NextResponse } from "next/server";
import { z } from "zod";
import { LISTING_IMAGES_BUCKET, LISTING_IMAGES_TABLE } from "@/config/listingOptions";
import { fail, guardListing } from "@/lib/guards/guards";
import { createAdminClient } from "@/lib/supabase/admin";
import { renumberImages } from "@/services/listings/imageListing";

type Ctx = { params: Promise<{ id: string; imageId: string }> };

/** Signed in, owns the listing, and the photo belongs to it. */
async function loadImage(params: Ctx["params"]) {
  const access = await guardListing(params);
  if (!access.ok) return access;

  const { imageId } = await params;
  if (!z.string().uuid().safeParse(imageId).success) return fail("Invalid photo.", 400);

  const { data: image } = await createAdminClient()
    .from(LISTING_IMAGES_TABLE)
    .select("id, file_path")
    .eq("id", imageId)
    .eq("listing_id", access.listingId)
    .maybeSingle();
  if (!image) return fail("Photo not found.", 404);

  return { ok: true as const, listingId: access.listingId, image };
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const loaded = await loadImage(params);
  if (!loaded.ok) return loaded.response;

  const admin = createAdminClient();

  const { error } = await admin.from(LISTING_IMAGES_TABLE).delete().eq("id", loaded.image.id);
  if (error) {
    console.error("delete listing image failed:", error.message);
    return NextResponse.json({ ok: false, error: "Could not remove the photo." }, { status: 500 });
  }

  if (!loaded.image.file_path.startsWith("http")) {
    await admin.storage.from(LISTING_IMAGES_BUCKET).remove([loaded.image.file_path]);
  }
  await renumberImages(loaded.listingId);

  return NextResponse.json({ ok: true });
}

/** Makes this photo the cover. */
export async function PATCH(_req: Request, { params }: Ctx) {
  const loaded = await loadImage(params);
  if (!loaded.ok) return loaded.response;

  await renumberImages(loaded.listingId, loaded.image.id);
  return NextResponse.json({ ok: true });
}