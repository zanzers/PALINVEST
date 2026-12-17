"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Bot, Check, Copy, Sparkles } from "lucide-react";
import { FaGoogle } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { AI_CONNECT_READY, AI_PROVIDERS, providerOf } from "@/config/aiProviders";
import type { AiGrant, AiProvider } from "@/types/AITypes";
import { ConnectionRow } from "./ConnectionRow";
import { formatDate } from "@/utils/timeUtils";
import { disconnectedAiClient } from "@/lib/ai/ai";
import { useConfirm } from "../ui/useConfirm";


const ICONS: Record<AiProvider, ReactNode> = {
  claude: <Sparkles className="size-4" />,
  chatgpt: <Bot className="size-4" />,
  gemini: <FaGoogle className="size-4" />,
};

const PROVIDER_IDS = Object.keys(AI_PROVIDERS) as AiProvider[];



export function AiAssistants({ mcpUrl, grants }: { mcpUrl: string; grants: AiGrant[] }) {

    const router = useRouter();
    const [open, setOpen] = useState<AiProvider | null>(null);
    const [copied, setCopied] = useState(false);
    const [busy, setBusy] = useState<string | null>(null);
    const { confirm, confirmDialog } = useConfirm();

    // group grants by provider; anything we don't recognise goes under "other"
    const byProvider = new Map<AiProvider, AiGrant[]>();
    const others: AiGrant[] = [];
    for (const g of grants) {
        const id = providerOf(g.clientName);
        if (!id) others.push(g);
        else byProvider.set(id, [...(byProvider.get(id) ?? []), g]);
    }

    useEffect(() => {
        if (!open) return;
        const recheck = () => {
        if (document.visibilityState === "visible") router.refresh();
        };
        document.addEventListener("visibilitychange", recheck);
        window.addEventListener("focus", recheck);
        return () => {
        document.removeEventListener("visibilitychange", recheck);
        window.removeEventListener("focus", recheck);
        };
    }, [open, router]);

    async function copyUrl() {
        try {
        await navigator.clipboard.writeText(mcpUrl);
        setCopied(true);
        toast.success("MCP URL copied.");
        setTimeout(() => setCopied(false), 2000);
        } catch {
        toast.error("Unable to copy the URL.");
        }
    }

    async function disconnect(key: string, name: string, list: AiGrant[]) {
        const sure = await confirm({
            title: `Disconnect ${name}?`,
            description: "It will lose access to your PALINVEST data. You can connect it again any time.",
            confirmLabel: "Disconnect",
            destructive: true,
            });
        if (!sure) return;

        try {
        const results = await Promise.all(list.map((g) => disconnectedAiClient(g.clientId)));
        const failed = results.find((r) => !r.ok);
        if (failed && !failed.ok) return toast.error(failed.error);

        toast.success(`${name} disconnected.`);
        router.refresh();
        } catch {
        toast.error("Something went wrong.");
        } finally {
        setBusy(null);
        }
    }

    return (
        <section>
        <div className="mb-3">
            <h3 className="text-sm font-medium">AI assistants</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
            Manage your listings and schedules by chatting with your preferred assistant.
            </p>
        </div>

        <div className="divide-y overflow-hidden rounded-2xl border bg-card">
            {PROVIDER_IDS.map((id) => {
            const provider = AI_PROVIDERS[id];
            const list = byProvider.get(id) ?? [];
            const connected = list.length > 0;
            const isOpen = open === id && !connected;
            const since = connected ? formatDate([...list.map((g) => g.connectedAt)].sort()[0]) : null;

            return (
                <div key={id}>
                <ConnectionRow
                    icon={ICONS[id]}
                    title={provider.name}
                    subtitle={
                    connected
                        ? `Connected since ${since}`
                        : AI_CONNECT_READY
                        ? "Manage listings and schedules by chatting."
                        : "Coming soon"
                    }
                    action={
                    connected ? (
                        <div className="flex items-center gap-2">
                        <span className="hidden items-center gap-1.5 text-xs text-emerald-600 sm:inline-flex">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            Connected
                        </span>
                        <Button
                            size="sm"
                            variant="ghost"
                            disabled={busy === id}
                            onClick={() => disconnect(id, provider.name, list)}
                        >
                            {busy === id ? "Disconnecting…" : "Disconnect"}
                        </Button>
                        </div>
                    ) : (
                        <Button
                        size="sm"
                        variant="ghost"
                        disabled={!AI_CONNECT_READY}
                        onClick={() => setOpen(isOpen ? null : id)}
                        >
                        {isOpen ? "Close" : "Connect"}
                        </Button>
                    )
                    }
                />

                {isOpen && (
                    <div className="space-y-3 border-t bg-muted/30 px-4 py-4">
                    <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                        {provider.steps.map((step) => (
                        <li key={step}>{step}</li>
                        ))}
                    </ol>

                    <div className="flex gap-2">
                        <input
                        readOnly
                        value={mcpUrl}
                        className="h-9 w-full min-w-0 rounded-md border bg-background px-3 text-xs"
                        />
                        <Button size="sm" variant="outline" onClick={copyUrl}>
                        {copied ? <Check /> : <Copy />}
                        Copy
                        </Button>
                    </div>

                    <p className="text-xs text-muted-foreground">{provider.note}</p>
                    </div>
                )}
                </div>
            );
            })}
        </div>

        {others.length > 0 && (
            <div className="mt-6">
            <h4 className="mb-3 text-xs font-medium text-muted-foreground">Other authorized apps</h4>
            <div className="divide-y overflow-hidden rounded-2xl border bg-card">
                {others.map((g) => (
                <ConnectionRow
                    key={g.id}
                    icon={<Bot className="size-4" />}
                    title={g.clientName || "Unnamed app"}
                    subtitle={`Authorized ${formatDate(g.connectedAt)}`}
                    action={
                    <Button
                        size="sm"
                        variant="ghost"
                        disabled={busy === g.id}
                        onClick={() => disconnect(g.id, g.clientName || "this app", [g])}
                    >
                        {busy === g.id ? "Disconnecting…" : "Disconnect"}
                    </Button>
                    }
                />
                ))}
            </div>
            </div>
        )}
        { confirmDialog }
        </section>
    );
}


