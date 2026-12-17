"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cancelJobRequest } from "@/lib/api/social";
import { statusStyle, type PublishJobSummary, type UpcomingJob } from "@/types/GlobalTypes";
import { formatManila } from "@/lib/schedule/schedule-format";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { useConfirm } from "../ui/useConfirm";


type Props = { upcoming: UpcomingJob[]; jobs: PublishJobSummary[] };



export function PostQueue({ upcoming, jobs }: Props) {

  const router = useRouter();
  const [cancelling, setCancelling] = useState<string | null>(null);
  const done = jobs.filter((j) => j.status === "published" || j.status === "failed");
  const { confirm, confirmDialog } = useConfirm();

  async function cancel(id: string) {
    const sure = await confirm({
      title: "Cancel this queued post?",
      description: "The schedule keeps running for its other slots.",
      confirmLabel: "Cancel post",
      cancelLabel: "Keep it",
      destructive: true,
    });
    if (!sure) return;
    
    try {
      const res = await cancelJobRequest(id);
      if (!res.ok) return toast.error(res.error);
      toast.success("Post cancelled.");
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setCancelling(null);

    }


  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-xl border bg-card p-5">
        <h2 className="text-lg font-semibold">
          In queue today <span className="text-sm font-normal text-muted-foreground">({upcoming.length})</span>
        </h2>

        {upcoming.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">Nothing queued for today.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {upcoming.map((u) => (
              <li key={u.id} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {u.accountName} · {formatManila(u.scheduledAt)}
                  </p>
                  <p className="truncate font-medium">{u.listingTitle ?? "Untitled listing"}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => cancel(u.id)}
                  disabled={cancelling === u.id}
                >
                  Cancel
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border bg-card p-5">
        <h2 className="text-lg font-semibold">
          Done <span className="text-sm font-normal text-muted-foreground">({done.length})</span>
        </h2>

        {done.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">No posts yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {done.map((j) => (
              <li key={j.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    {j.accountName} · {formatManila(j.publishedAt ?? j.createdAt)}
                  </p>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", statusStyle[j.status])}>
                    {j.status}
                  </span>
                </div>
                <p className="truncate font-medium">{j.listingTitle ?? "Untitled listing"}</p>
                {j.error && <p className="mt-1 text-xs text-red-700">{j.error}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      {confirmDialog}
    </div>
  );

}
