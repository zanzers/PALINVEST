import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { LATE_GRACE_MINUTES } from "@/config/publishing";
import { publishToPage } from "./facebook";
import { planJobs } from "./schedule-plan";
import { getAccountAuthById } from "./accounts";

const MIN = 60_000;


export async function generateUpcomingJobs(scheduleId?: string): Promise<void> {
  const admin = createAdminClient();

  const base = admin
    .from("publish_schedules")
    .select("id, account_id, listing_id, caption, image_urls, days, windows, posts_per_window, ends_on")
    .eq("active", true);
  const { data, error } = await (scheduleId ? base.eq("id", scheduleId) : base);
  if (error) throw new Error(error.message);

  for (const s of data ?? []) {
    const planned = planJobs({
      days: s.days,
      windows: s.windows,
      postsPerWindow: s.posts_per_window,
      endsOn: s.ends_on,
    });
    if (planned.length === 0) continue;

    const rows = planned.map((p) => ({
      schedule_id: s.id,
      account_id: s.account_id,
      listing_id: s.listing_id,
      caption: s.caption,
      image_urls: s.image_urls,
      status: "scheduled",
      scheduled_at: p.scheduledAt.toISOString(),
      window_start: p.windowStart.toISOString(),
      slot_index: p.slotIndex,
    }));


    const { error: insertError } = await admin
      .from("publish_jobs")
      .upsert(rows, { onConflict: "schedule_id,window_start,slot_index", ignoreDuplicates: true });
    if (insertError) console.error("generate jobs failed:", insertError.message);
  }
}

async function markFailed(jobId: string, message: string) {
  await createAdminClient()
    .from("publish_jobs")
    .update({ status: "failed", error: message })
    .eq("id", jobId);
}


export async function runDueJobs(limit = 5) {
  const admin = createAdminClient();
  const now = Date.now();


  await admin
    .from("publish_jobs")
    .update({ status: "failed", error: "Skipped: it was too late to post inside its time window." })
    .eq("status", "scheduled")
    .lt("scheduled_at", new Date(now - LATE_GRACE_MINUTES * MIN).toISOString());


  await admin
    .from("publish_jobs")
    .update({ status: "failed", error: "Interrupted while publishing. Check your Page before retrying." })
    .eq("status", "publishing")
    .lt("claimed_at", new Date(now - 15 * MIN).toISOString());


  const { data: due } = await admin
    .from("publish_jobs")
    .select("id")
    .eq("status", "scheduled")
    .lte("scheduled_at", new Date(now).toISOString())
    .order("scheduled_at", { ascending: true })
    .limit(limit);

  const ids = (due ?? []).map((j) => j.id);
  if (ids.length === 0) return { claimed: 0, published: 0, failed: 0 };

  const { data: claimed } = await admin
    .from("publish_jobs")
    .update({ status: "publishing", claimed_at: new Date().toISOString() })
    .in("id", ids)
    .eq("status", "scheduled")
    .select("id, account_id, caption, image_urls");

  let published = 0;
  let failed = 0;

  for (const job of claimed ?? []) {
    const auth = await getAccountAuthById(job.account_id);
    if (!auth) {
      await markFailed(job.id, "Page disconnected or needs reconnecting.");
      failed++;
      continue;
    }

    const result = await publishToPage(auth, {
      message: job.caption,
      imageUrls: job.image_urls ?? [],
    });

    if (!result.ok) {
      await markFailed(job.id, result.error);
      failed++;
      continue;
    }

    await admin
      .from("publish_jobs")
      .update({
        status: "published",
        external_post_id: result.postId,
        published_at: new Date().toISOString(),
      })
      .eq("id", job.id);
    published++;
  }

  return { claimed: (claimed ?? []).length, published, failed };
}