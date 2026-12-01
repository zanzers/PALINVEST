"use client";

import { useRouter } from "next/navigation";
import { PublishForm } from "./PublishForm";
import { PublishingProps } from "@/types/GlobalTypes";
import { ConnectedAccounts } from "../ui/publishingUI/ConnectedAccounts";
import { SchedulesList } from "./ScheduleList";
import { PostQueue } from "./PostQueue";
import { isTodayInManila } from "@/lib/schedule/schedule-format";


export function PublishingClient({ accounts, listings, jobs, schedules, upcoming }: PublishingProps) {

    const router = useRouter();
    function refreshData() { router.refresh(); }


    const todayQueue = upcoming.filter((u) => isTodayInManila(u.scheduledAt));
    const queuedIds = new Set(todayQueue.map((u) => u.scheduleId).filter(Boolean));
    const savedSchedules = schedules.filter((s) => !queuedIds.has(s.id));

    return (
        <div className="space-y-8">
        <ConnectedAccounts accounts={accounts} onRefresh={refreshData} />

        <PublishForm accounts={accounts} listings={listings} onPublished={refreshData} />

        <PostQueue upcoming={todayQueue} jobs={jobs} />
        <SchedulesList schedules={savedSchedules}  />
        
        </div>
    );
}