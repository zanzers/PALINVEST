import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { cancelScheduledJob } from "@/services/social/schedules";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const { id } = await params;
  const result = await cancelScheduledJob(user.id, id);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}