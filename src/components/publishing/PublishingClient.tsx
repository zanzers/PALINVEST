"use client";

import { useRouter } from "next/navigation";
import { PublishForm } from "./PublishForm";
import { PublishHistory } from "./PublishHistory";
import { PublishingProps } from "@/types/GlobalTypes";
import { ConnectedAccounts } from "../ui/publishingUI/ConnectedAccounts";



export function PublishingClient({ accounts, listings, jobs}: PublishingProps) {

    const router = useRouter();
    function refreshData() { router.refresh(); }

    return (

        <div className="space-y-8">

            <ConnectedAccounts accounts={accounts} onRefresh={refreshData} />

            <PublishForm accounts={accounts} listings={listings} onPublished={refreshData} />

            <PublishHistory jobs={jobs} />

        </div>

    );
}


