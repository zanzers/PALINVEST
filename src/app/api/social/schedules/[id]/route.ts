import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { deleteSchedule, updateSchedule } from "@/services/social/schedules";
import { scheduleEditSchema } from "@/schema/publishSchema";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const parsed = scheduleEditSchema.safeParse(await req.json().catch(() => null));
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

  const { id } = await params;
  const result = await updateSchedule(user.id, id, parsed.data);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const result = await deleteSchedule(user.id, id);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}