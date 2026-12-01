import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { createSchedule } from "@/services/social/schedules";
import { createScheduleSchema } from "@/schema/publishSchema";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = createScheduleSchema.safeParse(body);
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

  const result = await createSchedule(user.id, parsed.data);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}