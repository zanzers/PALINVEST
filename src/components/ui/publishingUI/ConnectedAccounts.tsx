"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Link2, Loader2, Trash2 } from "lucide-react";
import { disconnectAccount } from "@/lib/api/social";
import { ConnectedProps } from "@/types/GlobalTypes";



export function ConnectedAccounts({ accounts, onRefresh }: ConnectedProps) {

    const [removingId, setRemovingId] = useState<string | null>(null);

    async function onDisconnect(id: string) {

        if (!window.confirm("Disconnect this Page? Its post history will be removed too.")) return;
    
        setRemovingId(id);
        const ok = await disconnectAccount(id);

        setRemovingId(null);
        if (!ok) return toast.error("Could not disconnect. Please try again.");

        toast.success("Page disconnected.");

        onRefresh();
    }

    
    return (
        <section className="rounded-xl border bg-card p-5">

            <div className="flex items-center justify-between gap-3">

                <h2 className="text-lg font-semibold">
                    Connected accounts
                </h2>

                <Button asChild variant="outline" size="sm">
                    <a href="/api/social/facebook/connect">
                        <Link2 />
                        {accounts.length ? "Add or reconnect Page" : "Connect Facebook"}
                    </a>
                </Button>

            </div>

            {accounts.length === 0 ? (

                <p className="mt-4 text-sm text-muted-foreground">
                    No accounts connected yet. Connect a Facebook Page to start posting your listings.
                </p>

            ) : (

                <ul className="mt-4 divide-y">

                    {accounts.map((a) => (

                        <li key={a.id} className="flex items-center justify-between gap-3 py-3">

                            <div className="min-w-0">

                                <p className="truncate text-sm font-medium">
                                    {a.name ?? "Facebook Page"}
                                </p>

                                <p className="text-xs text-muted-foreground">
                                    Facebook ·{" "}
                                    <span className={
                                        a.status === "active"
                                            ? "text-green-700"
                                            : "text-destructive"
                                    }>
                                        {a.status === "active"
                                            ? "Connected"
                                            : "Needs reconnecting"}
                                    </span>
                                </p>

                            </div>

                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onDisconnect(a.id)}
                                disabled={removingId === a.id}
                                aria-label={`Disconnect ${a.name ?? "Page"}`}
                            >
                                {removingId === a.id
                                    ? <Loader2 className="animate-spin" />
                                    : <Trash2 />
                                }

                                Disconnect
                            </Button>

                        </li>

                    ))}

                </ul>

            )}

        </section>
    );
}