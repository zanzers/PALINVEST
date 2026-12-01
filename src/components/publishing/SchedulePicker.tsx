"use client";

import { DAYS, MAX_POSTS_PER_WINDOW, WINDOWS } from "@/config/publishing";
import { todayInManila } from "@/lib/schedule/schedule-format";
import { cn } from "@/lib/utils";
import { fieldClass, type SchedulePickerValue } from "@/types/GlobalTypes";

export type ScheduleRule = SchedulePickerValue;

export const EMPTY_RULE: ScheduleRule = {
  days: [],
  windows: [],
  postsPerWindow: 1,
  endsOn: null,
};

export const chip = (active: boolean) =>
  cn(
    "rounded-md border px-3 py-1.5 text-sm transition-colors disabled:opacity-50",
    active
      ? "border-(--electric) bg-(--electric)/10 font-medium"
      : "border-input text-muted-foreground hover:bg-muted",
  );

type Props = {
  value: ScheduleRule;
  onChange: (v: ScheduleRule) => void;
  disabled?: boolean;
};

const toggle = (list: number[], n: number) =>
  list.includes(n) ? list.filter((x) => x !== n) : [...list, n];

export function SchedulePicker({ value, onChange, disabled }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium">Days</p>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((d) => (
            <button
              key={d.value}
              type="button"
              disabled={disabled}
              className={chip(value.days.includes(d.value))}
              onClick={() => onChange({ ...value, days: toggle(value.days, d.value) })}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Time windows</p>
        <div className="flex flex-wrap gap-2">
          {WINDOWS.map((w) => (
            <button
              key={w.start}
              type="button"
              disabled={disabled}
              className={chip(value.windows.includes(w.start))}
              onClick={() => onChange({ ...value, windows: toggle(value.windows, w.start) })}
            >
              {w.label} {w.period}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm font-medium">
          Posts per window
          <select
            disabled={disabled}
            className={cn(fieldClass, "h-9")}
            value={value.postsPerWindow}
            onChange={(e) => onChange({ ...value, postsPerWindow: Number(e.target.value) })}
          >
            {Array.from({ length: MAX_POSTS_PER_WINDOW }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 text-sm font-medium">
          Ends on (optional)
          <input
            type="date"
            disabled={disabled}
            min={todayInManila()}
            className={cn(fieldClass, "h-9")}
            value={value.endsOn ?? ""}
            onChange={(e) => onChange({ ...value, endsOn: e.target.value || null })}
          />
        </label>
      </div>
    </div>
  );
}