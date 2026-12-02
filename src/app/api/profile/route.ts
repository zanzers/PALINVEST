import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { updateProfile } from "@/services/profile/profile";
import { profileSchema } from "@/schema/profileSchema";

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const parsed = profileSchema.safeParse(await req.json().catch(() => null));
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

  const result = await updateProfile(user.id, parsed.data);
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}