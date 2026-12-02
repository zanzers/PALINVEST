"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Check, Copy, Sparkles } from "lucide-react";
import { FaFacebook, FaInstagram  } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import type { SocialAccountSummary } from "@/types/GlobalTypes";

// flip to true once /api/mcp and the OAuth consent page are live
const AI_CONNECT_READY = false;

type Provider = "claude" | "chatgpt";

const STEPS: Record<Provider, { steps: string[]; note: string }> = {
  claude: {
    steps: [
      "Open Claude and go to Settings → Connectors.",
      "Choose Add custom connector and paste the URL below.",
      "Click Connect, sign in to PALINVEST and press Approve.",
    ],
    note: "Free Claude accounts can add one custom connector.",
  },
  chatgpt: {
    steps: [
      "In ChatGPT on the web, open Settings → Apps → Advanced settings and turn on Developer mode.",
      "Choose Create app, paste the URL below and pick OAuth.",
      "Sign in to PALINVEST and press Approve.",
    ],
    note: "Needs a paid ChatGPT plan with developer mode.",
  },
};

const actionLink =
  "inline-flex h-8 items-center rounded-md px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted";

function Row({ icon, title, subtitle, action }: { icon: ReactNode; title: string; subtitle: string; action: ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function ConnectedApps({ accounts, mcpUrl }: { accounts: SocialAccountSummary[]; mcpUrl: string }) {
  const [open, setOpen] = useState<Provider | null>(null);
  const [copied, setCopied] = useState(false);

  const pages = accounts.filter((a) => a.platform === "facebook" && a.status === "active");

  async function copyUrl() {
    await navigator.clipboard.writeText(mcpUrl);
    setCopied(true);
    toast.success("URL copied.");
    setTimeout(() => setCopied(false), 2000);
  }

  function aiRow(p: Provider, title: string, icon: ReactNode) {
    return (
      <div>
        <Row
          icon={icon}
          title={title}
          subtitle={AI_CONNECT_READY ? "Manage listings and schedules by chatting." : "Coming soon"}
          action={
            <Button size="sm" variant="ghost" disabled={!AI_CONNECT_READY} onClick={() => setOpen(open === p ? null : p)}>
              {open === p ? "Close" : "Connect"}
            </Button>
          }
        />
        {open === p && (
          <div className="space-y-3 border-t bg-muted/30 px-4 py-4">
            <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
              {STEPS[p].steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <div className="flex gap-2">
              <input readOnly value={mcpUrl} className="h-9 w-full rounded-md border bg-background px-3 text-xs" />
              <Button size="sm" variant="outline" onClick={copyUrl}>
                {copied ? <Check /> : <Copy />} Copy
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">{STEPS[p].note}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <section>
      <h2 className="mb-3 text-sm font-medium text-muted-foreground">Connected accounts</h2>

      <div className="divide-y overflow-hidden rounded-2xl border bg-card">
        {aiRow("claude", "Claude", <Sparkles className="size-4" />)}
       
        <Row
          icon={<FaFacebook className="size-4" />}
          title="Facebook"
          subtitle={pages.length > 0 ? pages.map((a) => a.name).join(", ") : "Post listings to your Page"}
          action={
            // plain <a>, not <Link>: prefetching would trigger the OAuth redirect route
            <a href="/api/social/facebook/connect" className={actionLink}>
              {pages.length > 0 ? "Reconnect" : "Connect"}
            </a>
          }
        />

        <Row
          icon={<FaInstagram className="size-4" />}
          title="Instagram"
          subtitle="Coming soon"
          action={<Button size="sm" variant="ghost" disabled>Connect</Button>}
        />
      </div>
    </section>
  );
}