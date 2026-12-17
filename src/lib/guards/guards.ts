import { z } from "zod";
import "server-only";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/services/auth/session";

export type Failure = { ok: false; response: NextResponse };

export const fail = (error: string, status: number): Failure => ({
  ok: false,
  response: NextResponse.json({ ok: false, error }, { status }),
});

type ListingAccess = { ok: true; userId: string; listingId: string };


export async function guardListing(params: Promise<{ id: string }>): Promise<ListingAccess | Failure> {
  
  const user = await getCurrentUser();
  if (!user) {
    console.warn("guardListing: no signed-in user");
    return fail("Unauthorized.", 401);
  }

  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) {
    console.warn("guardListing: invalid listing id:", id);
    return fail("Invalid listing.", 400);
  }

  const { data, error } = await createAdminClient()
    .from("listings")
    .select("id")
    .eq("id", id)
    .eq("created_by", user.id)
    .maybeSingle();

  if (error) console.error("guardListing: query failed:", error.message);

  // 404 for "not yours" too, so nobody can tell which ids exist
  if (!data) {
    console.warn(`guardListing: listing ${id} not found for user ${user.id}`);
    return fail("Listing not found.", 404);
  }

  return { ok: true, userId: user.id, listingId: id };
}