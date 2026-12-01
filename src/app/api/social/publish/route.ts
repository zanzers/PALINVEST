import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { publishListing } from "@/services/social/publish";
import { publishSchema } from "@/schema/publishSchema";



export async function POST(req: Request) {

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { ok: false, error: "Body must be valid JSON (check the Content-Type header)." },
      { status: 400 },
    );
  }

  const parsed = publishSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request.",
        issues: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }

  const result = await publishListing({
    userId: user.id, ...parsed.data,
    imageUrls: []
  });
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}