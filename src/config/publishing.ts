export const MAX_POST_IMAGES = 5;
export const MAX_IMAGE_MB = 5;
export const MAX_IMAGE_BYTES = MAX_IMAGE_MB * 1024 * 1024;



// ---- scheduling ----

export const SCHEDULE_TIME_ZONE = "Asia/Manila";
export const SCHEDULE_UTC_OFFSET_MIN = 8 * 60;  
export const SCHEDULE_HORIZON_DAYS = 7;         
export const WINDOW_HOURS = 3;
export const MAX_POSTS_PER_WINDOW = 3;
export const LATE_GRACE_MINUTES = 60;          

export const DAYS = [
  { value: 0, label: "Su" },
  { value: 1, label: "Mo" },
  { value: 2, label: "Tu" },
  { value: 3, label: "We" },
  { value: 4, label: "Th" },
  { value: 5, label: "Fr" },
  { value: 6, label: "Sa" },
] as const;

export const WINDOWS = [
  { start: 0, label: "12–2", period: "AM" },
  { start: 3, label: "3–5", period: "AM" },
  { start: 6, label: "6–8", period: "AM" },
  { start: 9, label: "9–11", period: "AM" },
  { start: 12, label: "12–2", period: "PM" },
  { start: 15, label: "3–5", period: "PM" },
  { start: 18, label: "6–8", period: "PM" },
  { start: 21, label: "9–11", period: "PM" },
] as const;

export const WINDOW_STARTS: number[] = WINDOWS.map((w) => w.start);