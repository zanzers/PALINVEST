import { NextResponse } from "next/server";
import { LISTING_IMAGES_BUCKET, LISTING_IMAGES_FOLDER, LISTING_IMAGES_TABLE } from "@/config/listingOptions";
import { createAdminClient } from "@/lib/supabase/admin";
import { validateImageUpload } from "@/lib/validation/ValidateImageUpload";



export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const checked = await validateImageUpload(req, params);
  if (!checked.ok) return checked.response;

  const { listingId, file, extension, position } = checked;
  const admin = createAdminClient();
  const bucket = admin.storage.from(LISTING_IMAGES_BUCKET);
  const path = `${LISTING_IMAGES_FOLDER}/${listingId}/${crypto.randomUUID()}.${extension}`;

  // 1. the file goes into the bucket
  const { error: uploadError } = await bucket.upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (uploadError) {
    console.error("listing image upload failed:", uploadError.message);
    return NextResponse.json({ ok: false, error: "Upload failed." }, { status: 500 });
  }

  // 2. the photo's row goes into the table
  const { error: rowError } = await admin
    .from(LISTING_IMAGES_TABLE)
    .insert({ listing_id: listingId, file_path: path, position });
  if (rowError) {
    console.error("listing image row failed:", rowError.message);
    await bucket.remove([path]);
    return NextResponse.json({ ok: false, error: "Could not save the image." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}