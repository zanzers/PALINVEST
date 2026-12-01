import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getCurrentUser } from "@/services/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { MAX_IMAGE_BYTES, MAX_IMAGE_MB } from "@/config/publishing";

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png" };

export async function POST(req: Request) {

    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No file received." }, { status: 400 });
    }

    const ext = EXT[file.type];
    if (!ext) return NextResponse.json({ ok: false, error: "Use a JPG or PNG image." }, { status: 400 });
    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ ok: false, error: `Image must be under ${MAX_IMAGE_MB} MB.` }, { status: 400 });
    }  

    const path = `${user.id}/${randomUUID()}.${ext}`;
    const admin = createAdminClient();

    const { error } = await admin.storage
      .from("post-images")
      .upload(path, await file.arrayBuffer(), { contentType: file.type });
    if (error) {
      console.error("image upload failed:", error.message);
      return NextResponse.json({ ok: false, error: "Upload failed. Please try again." }, { status: 500 });
    }

    const { data } = admin.storage.from("post-images").getPublicUrl(path);
    return NextResponse.json({ ok: true, url: data.publicUrl });
 
}