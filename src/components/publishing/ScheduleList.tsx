"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SchedulePicker } from "./SchedulePicker";
import { deleteScheduleRequest, updateScheduleRequest } from "@/lib/api/social";
import { describeDays, describeWindows } from "@/lib/schedule/schedule-format";
import { cn } from "@/lib/utils";
import { fieldClass, type SchedulePickerValue, type ScheduleSummary } from "@/types/GlobalTypes";
import { useConfirm } from "../ui/useConfirm";

export function SchedulesList({ schedules }: { schedules: ScheduleSummary[] }) {

  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [rule, setRule] = useState<SchedulePickerValue>({ days: [], windows: [], postsPerWindow: 1, endsOn: null });
  const [busy, setBusy] = useState(false);
  const { confirm, confirmDialog } = useConfirm();

  

  function startEdit(s: ScheduleSummary) {
    setEditingId(s.id);
    setCaption(s.caption);
    setRule({ days: s.days, windows: s.windows, postsPerWindow: s.postsPerWindow, endsOn: s.endsOn });
  }

  async function save(id: string) {
    setBusy(true);
    try {
      const res = await updateScheduleRequest(id, { caption, ...rule });
      if (!res.ok) return toast.error(res.error);
      toast.success("Schedule updated.");
      setEditingId(null);
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    const sure = await confirm({
      title: "Delete this schedule?",
      description: "Its queued posts are removed too. Posts already published stay on Facebook.",
      confirmLabel: "Delete schedule",
      destructive: true,
    });
    if (!sure) return;

    try {
      const res = await deleteScheduleRequest(id);
      if (!res.ok) return toast.error(res.error);
      toast.success("Schedule deleted.");
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  const canSave = rule.days.length > 0 && rule.windows.length > 0 && caption.trim().length > 0 && !busy;

  return (
    <section className="rounded-xl border bg-card p-5">
      <h2 className="text-lg font-semibold">
        Saved schedules <span className="text-sm font-normal text-muted-foreground">({schedules.length})</span>
      </h2>

      {schedules.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No other schedules.</p>
      ) : (
        <div className="mt-4 space-y-3">
          {schedules.map((s) => (
            <div key={s.id} className="rounded-lg border p-4">
              {editingId === s.id ? (
                <div className="space-y-4">
                  <p className="font-medium">{s.listingTitle ?? "Untitled listing"}</p>
                  <textarea
                    className={cn(fieldClass, "min-h-28 py-2.5")}
                    value={caption}
                    maxLength={5000}
                    onChange={(e) => setCaption(e.target.value)}
                    disabled={busy}
                  />
                  <SchedulePicker value={rule} onChange={setRule} disabled={busy} />
                  <div className="flex gap-2">
                    <Button onClick={() => save(s.id)} disabled={!canSave}>Save changes</Button>
                    <Button variant="outline" onClick={() => setEditingId(null)} disabled={busy}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{s.listingTitle ?? "Untitled listing"}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.accountName} · {describeDays(s.days)} · {describeWindows(s.windows)} · {s.postsPerWindow}/window
                      {s.endsOn ? ` · until ${s.endsOn}` : ""}
                      {!s.active ? " · Paused" : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button size="icon" variant="ghost" onClick={() => startEdit(s)} disabled={busy} aria-label="Edit">
                      <Pencil />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => remove(s.id)} disabled={busy} aria-label="Delete">
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      { confirmDialog }
    </section>
  );
}