import { NextResponse } from "next/server";
import { generateUpcomingJobs, runDueJobs } from "@/services/social/runner";

export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  await generateUpcomingJobs();         
  const stats = await runDueJobs();
  return NextResponse.json({ ok: true, ...stats });
}