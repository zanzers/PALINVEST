import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateUpcomingJobs } from "./runner";
import { Done, EditSchedule, NewSchedule, ScheduleSummary, UpcomingJob } from "@/types/GlobalTypes";




const one = <T>(v: T | T[] | null | undefined): T | undefined => (Array.isArray(v) ? v[0] : (v ?? undefined));
const unique = (list: number[]) => [...new Set(list)].sort((a, b) => a - b);

export async function createSchedule( userId: string, input: NewSchedule): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  
    const admin = createAdminClient();

    const [{ data: listing }, { data: account }] = await Promise.all([
        admin.from("listings").select("id").eq("id", input.listingId).eq("created_by", userId).maybeSingle(),
        admin
        .from("social_accounts")
        .select("id")
        .eq("id", input.accountId)
        .eq("user_id", userId)
        .eq("status", "active")
        .maybeSingle(),
    ]);
    if (!listing) return { ok: false, error: "Listing not found." };
    if (!account) return { ok: false, error: "Account not found or needs reconnecting." };

    const { data, error } = await admin
        .from("publish_schedules")
        .insert({
        account_id: input.accountId,
        listing_id: input.listingId,
        caption: input.caption,
        image_urls: input.imageUrls,
        days: unique(input.days),
        windows: unique(input.windows),
        posts_per_window: input.postsPerWindow,
        ends_on: input.endsOn,
        })
        .select("id")
        .single();

    if (error || !data) {
        console.error("schedule insert failed:", error?.message);
        return { ok: false, error: "Could not save the schedule." };
    }

    await generateUpcomingJobs(data.id);
    return { ok: true, id: data.id };
}

export async function listSchedules(userId: string): Promise<ScheduleSummary[]> {
  const { data, error } = await createAdminClient()
    .from("publish_schedules")
    .select(
      "id, caption, image_urls, days, windows, posts_per_window, ends_on, active, listings(title), social_accounts!inner(user_id, name)",
    )
    .eq("social_accounts.user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []).map((s) => ({
    id: s.id,
    listingTitle: one(s.listings)?.title ?? null,
    accountName: one(s.social_accounts)?.name ?? null,
    caption: s.caption,
    imageCount: (s.image_urls ?? []).length,
    days: s.days,
    windows: s.windows,
    postsPerWindow: s.posts_per_window,
    endsOn: s.ends_on,
    active: s.active,
  }));
}

export async function listUpcomingJobs(userId: string): Promise<UpcomingJob[]> {
  const { data, error } = await createAdminClient()
    .from("publish_jobs")
    .select("id, schedule_id, caption, image_urls, scheduled_at, listings(title), social_accounts!inner(user_id, name)")
    .eq("status", "scheduled")
    .eq("social_accounts.user_id", userId)
    .order("scheduled_at", { ascending: true })
    .limit(30);

  if (error) throw new Error(error.message);

  return (data ?? []).map((j) => ({
    id: j.id,
    scheduleId: j.schedule_id,
    caption: j.caption,
    scheduledAt: j.scheduled_at,
    imageCount: (j.image_urls ?? []).length,
    listingTitle: one(j.listings)?.title ?? null,
    accountName: one(j.social_accounts)?.name ?? null,
  }));
}

async function ownsSchedule(userId: string, scheduleId: string) {
  const { data } = await createAdminClient()
    .from("publish_schedules")
    .select("id, social_accounts!inner(user_id)")
    .eq("id", scheduleId)
    .eq("social_accounts.user_id", userId)
    .maybeSingle();
  return !!data;
}

export async function setScheduleActive(userId: string, scheduleId: string, active: boolean): Promise<Done> {
  if (!(await ownsSchedule(userId, scheduleId))) return { ok: false, error: "Schedule not found." };

  const admin = createAdminClient();
  const { error } = await admin.from("publish_schedules").update({ active }).eq("id", scheduleId);
  if (error) return { ok: false, error: "Could not update the schedule." };

  if (active) {
    await generateUpcomingJobs(scheduleId);
  } else {
    // pausing removes the queued posts, resuming generates them again
    await admin.from("publish_jobs").delete().eq("schedule_id", scheduleId).eq("status", "scheduled");
  }
  return { ok: true };
}

export async function deleteSchedule(userId: string, scheduleId: string): Promise<Done> {
  if (!(await ownsSchedule(userId, scheduleId))) return { ok: false, error: "Schedule not found." };

  const admin = createAdminClient();
  await admin.from("publish_jobs").delete().eq("schedule_id", scheduleId).eq("status", "scheduled");
  const { error } = await admin.from("publish_schedules").delete().eq("id", scheduleId);
  if (error) return { ok: false, error: "Could not delete the schedule." };
  return { ok: true };
}

/** Cancels a single queued post. Its slot stays taken, so it is not regenerated. */
export async function cancelScheduledJob(userId: string, jobId: string): Promise<Done> {
  const admin = createAdminClient();

  const { data } = await admin
    .from("publish_jobs")
    .select("id, social_accounts!inner(user_id)")
    .eq("id", jobId)
    .eq("status", "scheduled")
    .eq("social_accounts.user_id", userId)
    .maybeSingle();
  if (!data) return { ok: false, error: "Post not found or already published." };

  const { error } = await admin
    .from("publish_jobs")
    .update({ status: "cancelled" })
    .eq("id", jobId)
    .eq("status", "scheduled");
  if (error) return { ok: false, error: "Could not cancel the post." };
  return { ok: true };
}





export async function updateSchedule(userId: string, scheduleId: string, input: EditSchedule): Promise<Done> {
  if (!(await ownsSchedule(userId, scheduleId))) return { ok: false, error: "Schedule not found." };

  const admin = createAdminClient();
  const { error } = await admin
    .from("publish_schedules")
    .update({
      caption: input.caption,
      days: unique(input.days),
      windows: unique(input.windows),
      posts_per_window: input.postsPerWindow,
      ends_on: input.endsOn,
    })
    .eq("id", scheduleId);
  if (error) return { ok: false, error: "Could not update the schedule." };

  // queued posts were built from the old rules, so rebuild them
  await admin.from("publish_jobs").delete().eq("schedule_id", scheduleId).eq("status", "scheduled");
  await generateUpcomingJobs(scheduleId);
  return { ok: true };
}