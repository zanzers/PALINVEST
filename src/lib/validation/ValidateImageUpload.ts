import "server-only";
import { IMAGE_EXTENSIONS, LISTING_IMAGE_MAX_BYTES, LISTING_IMAGES_TABLE, MAX_LISTING_IMAGES } from "@/config/listingOptions";
import { createAdminClient } from "@/lib/supabase/admin";
import { fail, guardListing, type Failure } from "@/lib/guards/guards";

type ImageUpload = { ok: true; listingId: string; file: File; extension: string; position: number;};



function matchesType(b: Uint8Array, type: string) {
  if (type === "image/jpeg") return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (type === "image/png") return b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
  if (type === "image/webp") {
    return (
      b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
      b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
    );
  }
  return false;
}


export async function validateImageUpload( req: Request, params: Promise<{ id: string }>): Promise<ImageUpload | Failure> {


    const access = await guardListing(params);
    if (!access.ok) return access;


    const form = await req.formData().catch(() => null);
    const file = form?.get("file");

    if (!(file instanceof File)) return fail("No image received.", 400);
    if (!IMAGE_EXTENSIONS[file.type]) return fail("Use a JPG, PNG or WebP image.", 400);
    if (file.size > LISTING_IMAGE_MAX_BYTES) return fail("Image must be under 4 MB.", 400);

    const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    if (!matchesType(head, file.type)) return fail("That file isn't a valid image.", 400);


    const { count } = await createAdminClient()
        .from(LISTING_IMAGES_TABLE)
        .select("id", { count: "exact", head: true })
        .eq("listing_id", access.listingId);

    if ((count ?? 0) >= MAX_LISTING_IMAGES) {
        return fail(`Up to ${MAX_LISTING_IMAGES} photos per listing.`, 400);
    }

    const {data: taken} = await createAdminClient().from(LISTING_IMAGES_TABLE).select("position").eq("listing_id", access.listingId);

    const used = taken ?? [];
    if(used.length >= MAX_LISTING_IMAGES){
      return fail(`Up to ${MAX_LISTING_IMAGES} photos per listing`, 400);
    } 

    return {
        ok: true,
        listingId: access.listingId,
        file,
        extension: IMAGE_EXTENSIONS[file.type],
        position: count ?? 0,
    };
}