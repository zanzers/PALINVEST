"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { decideConsent } from "./actions";




export function ConsentActions({ authorizationId }: { authorizationId: string }) {

    const [busy, setBusy] = useState(false);

    async function decide(approve: boolean){
        setBusy(true);
        
        const res = await decideConsent(authorizationId, approve);
        if (res && !res.ok) toast.error(res.error);
        setBusy(false);
    }

    return (
        <div className="flex gap-2">
        <Button onClick={() => decide(true)} disabled={busy}>Approve</Button>
        <Button variant="outline" onClick={() => decide(false)} disabled={busy}>Deny</Button>
        </div>
    );
}