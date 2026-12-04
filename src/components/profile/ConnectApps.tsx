"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Bot, Check, Copy, Sparkles } from "lucide-react";
import { FaFacebook, FaGoogle, FaInstagram } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import type { SocialAccountSummary } from "@/types/GlobalTypes";
import type { AiProvider } from "@/types/AITypes";
import { AI_CONNECT_READY, AI_PROVIDERS } from "@/config/aiProviders";

const actionLink = "inline-flex h-8 items-center rounded-md px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted";


function Row({ icon, title, subtitle, action,}: { icon: ReactNode; title: string; subtitle: string; action: ReactNode;}) {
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


export function ConnectedApps({ accounts, mcpUrl,}: { accounts: SocialAccountSummary[]; mcpUrl: string;}) {

  const [open, setOpen] = useState<AiProvider | null>(null);
  const [copied, setCopied] = useState(false);

  const pages = accounts.filter((account) => account.platform === "facebook" && account.status === "active");

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(mcpUrl);

      setCopied(true);
      toast.success("MCP URL copied.");

      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy MCP URL.");
    }
  }

  
  function aiRow(providerId: AiProvider, icon: ReactNode) {
    const provider = AI_PROVIDERS[providerId];
    const isOpen = open === providerId;

    return (
      <div key={providerId}>
        <Row
          icon={icon}
          title={provider.name}
          subtitle="Manage listings and schedules by chatting."
          action={
            <Button
              size="sm"
              variant="ghost"
              disabled={!AI_CONNECT_READY}
              onClick={() =>
                setOpen(isOpen ? null : providerId)
              }
            >
              {isOpen ? "Close" : "Connect"}
            </Button>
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

              <Button
                size="sm"
                variant="outline"
                onClick={copyUrl}
              >
                {copied ? <Check /> : <Copy />}
                Copy
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              {provider.note}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-3 text-sm font-medium text-muted-foreground">
        Connected accounts
      </h2>

      <div className="divide-y overflow-hidden rounded-2xl border bg-card">

        {/* AI ASSISTANTS */}
        <div>
          <div className="px-4 pb-2 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              AI Assistants
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Connect your preferred AI assistant to PALINVEST.
            </p>
          </div>

          {aiRow("claude", <Sparkles className="size-4" />)}
          {aiRow("chatgpt", <Bot className="size-4" />)}
          {aiRow("gemini", <FaGoogle className="size-4" />)}
        </div>

        {/* SOCIAL ACCOUNTS */}
        <div>
          <div className="px-4 pb-2 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Social Accounts
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Connect platforms for property publishing.
            </p>
          </div>

          <Row
            icon={<FaFacebook className="size-4" />}
            title="Facebook"
            subtitle={
              pages.length > 0
                ? pages.map((account) => account.name).join(", ")
                : "Post listings to your Page"
            }
            action={
              <a
                href="/api/social/facebook/connect"
                className={actionLink}
              >
                {pages.length > 0 ? "Reconnect" : "Connect"}
              </a>
            }
          />

          <Row
            icon={<FaInstagram className="size-4" />}
            title="Instagram"
            subtitle="Coming soon"
            action={
              <Button size="sm" variant="ghost" disabled>
                Connect
              </Button>
            }
          />
        </div>
      </div>
    </>
  );
}