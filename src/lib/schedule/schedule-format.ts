import { DAYS, SCHEDULE_TIME_ZONE, SCHEDULE_UTC_OFFSET_MIN, WINDOWS } from "@/config/publishing";


export function describeDays(days: number[]){

    if(days.length === 7) return "Daily";
    return [...days]
    .sort((a, b) => a - b)
    .map((d) => DAYS.find((x) => x.value === d)?.label ?? "")
    .filter(Boolean)
    .join(",");
}

export function describeWindows(windows: number[]) {
  return [...windows]
    .sort((a, b) => a - b)
    .map((w) => {
      const x = WINDOWS.find((i) => i.start === w);
      return x ? `${x.label} ${x.period}` : "";
    })
    .filter(Boolean)
    .join(", ");
}


export function formatManila(iso: string) {
  return new Date(iso).toLocaleString("en-PH", {
    timeZone: SCHEDULE_TIME_ZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}


export function todayInManila() {
  return new Date(Date.now() + SCHEDULE_UTC_OFFSET_MIN * 60_000).toISOString().slice(0, 10);
}


export function isTodayInManila(iso: string) {
  const day = new Date(new Date(iso).getTime() + SCHEDULE_UTC_OFFSET_MIN * 60_000)
    .toISOString()
    .slice(0, 10);
  return day === todayInManila();
}

export function formatTimeManila(iso: string) {
  return new Date(iso).toLocaleTimeString("en-PH", {
    timeZone: SCHEDULE_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  });
}