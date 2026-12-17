import { NextResponse } from "next/server";
import { guardListing } from "@/lib/guards/guards";
import { listingUpdateSchema } from "@/schema/listingSchema";
import { deleteListing } from "@/services/listings/deleteListing";
import { updateListing } from "@/services/listings/updateListing";

type Ctx = { params: Promise<{ id: string }> };


export async function PATCH(req: Request, { params }: Ctx) {
  const access = await guardListing(params);
  if (!access.ok) return access.response;

  const parsed = listingUpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid request.",
        issues: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }

  const result = await updateListing(access.userId, access.listingId, parsed.data);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const access = await guardListing(params);
  if (!access.ok) return access.response;

  const result = await deleteListing(access.userId, access.listingId);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}