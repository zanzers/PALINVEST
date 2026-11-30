import { NextResponse } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { listPublishJobs } from "@/services/social/publish";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  return NextResponse.json({ ok: true, jobs: await listPublishJobs(user.id) });
}