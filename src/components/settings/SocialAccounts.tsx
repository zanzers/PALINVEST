"use client";

import { FaFacebook, FaInstagram } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import type { SocialAccountSummary } from "@/types/GlobalTypes";
import { ConnectionRow } from "./ConnectionRow";

const actionLink =
  "inline-flex h-8 items-center rounded-md px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted";

export function SocialAccounts({ accounts }: { accounts: SocialAccountSummary[] }) {
  const pages = accounts.filter((a) => a.platform === "facebook" && a.status === "active");

  return (
    <section>
      <div className="mb-3">
        <h3 className="text-sm font-medium">Social accounts</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">Connect platforms to publish your listings.</p>
      </div>

      <div className="divide-y overflow-hidden rounded-2xl border bg-card">
        <ConnectionRow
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

        <ConnectionRow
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
    </section>
  );
}