import { SCHEDULE_HORIZON_DAYS, SCHEDULE_UTC_OFFSET_MIN, WINDOW_HOURS } from "@/config/publishing";


const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

export type PlannedJob = { windowStart: Date; scheduledAt: Date; slotIndex: number };

type Rule = { days: number[]; windows: number[]; postsPerWindow: number; endsOn: string | null };

export function planJobs(rule: Rule, nowMs = Date.now()): PlannedJob[] {
  const offsetMs = SCHEDULE_UTC_OFFSET_MIN * MIN;

  const localNow = new Date(nowMs + offsetMs);
  const localMidnightToday = Date.UTC(
    localNow.getUTCFullYear(),
    localNow.getUTCMonth(),
    localNow.getUTCDate(),
  );

  const out: PlannedJob[] = [];

  for (let i = 0; i <= SCHEDULE_HORIZON_DAYS; i++) {
    const localDay = new Date(localMidnightToday + i * DAY);
    if (rule.endsOn && localDay.toISOString().slice(0, 10) > rule.endsOn) break;
    if (!rule.days.includes(localDay.getUTCDay())) continue;

    for (const hour of rule.windows) {
      const windowStartMs = localDay.getTime() + hour * HOUR - offsetMs; 
      const partMs = (WINDOW_HOURS * HOUR) / rule.postsPerWindow;

      for (let slot = 0; slot < rule.postsPerWindow; slot++) {
       
        const at = windowStartMs + slot * partMs + Math.floor(Math.random() * partMs);
        if (at < nowMs + 2 * MIN) continue; 
        out.push({
          windowStart: new Date(windowStartMs),
          scheduledAt: new Date(at),
          slotIndex: slot,
        });
      }
    }
  }
  return out;
}