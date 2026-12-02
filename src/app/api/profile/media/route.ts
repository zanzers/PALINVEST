import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

const MAX_BYTES = 4 * 1024 * 1024; 
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const kind = form?.get("kind");

  if (!(file instanceof File) || (kind !== "avatar" && kind !== "cover")) {
    return NextResponse.json({ ok: false, error: "Invalid upload." }, { status: 400 });
  }
  if (!TYPES[file.type]) {
    return NextResponse.json({ ok: false, error: "Use a JPG, PNG or WebP image." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ ok: false, error: "Image must be under 4 MB." }, { status: 400 });
  }

  const admin = createAdminClient();
  const path = `${user.id}/${kind}-${Date.now()}.${TYPES[file.type]}`;

  const { error } = await admin.storage.from("profile-media").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) {
    console.error("profile upload failed:", error.message);
    return NextResponse.json({ ok: false, error: "Upload failed." }, { status: 500 });
  }

  const url = admin.storage.from("profile-media").getPublicUrl(path).data.publicUrl;
  const column = kind === "avatar" ? "avatar_url" : "banner_url";
  await admin.from("users").update({ [column]: url }).eq("id", user.id);

  return NextResponse.json({ ok: true, url });
}