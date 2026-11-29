import Link from "next/link";
import { Bell, MessageSquare, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { SessionUser } from "@/types/session";
import { Wordmark } from "../brand/Wordmark";
import { ROUTES } from "@/types/config/dashboard-nav";

function IconLink({ href, label, icon: Icon, className,}: { href: string; label: string; icon: LucideIcon; className?: string; }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        className,
      )}
    >
      <Icon className="h-5 w-5" />
    </Link>
  );
}

export function TopBar({ user }: { user: SessionUser }) {
  const name = user.fullName ?? user.email;

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur lg:h-16 lg:justify-end lg:px-8">
      {/* mobile: wordmark on the left (the sidebar has it on desktop) */}
      <div className="lg:hidden">
        <Wordmark tone="black" />
      </div>

      <div className="flex items-center gap-1">
        <IconLink href={ROUTES.messages} label="Messages" icon={MessageSquare} className="hidden lg:grid" />
        <IconLink href={ROUTES.notifications} label="Notifications" icon={Bell} />

        <Link href={ROUTES.profile} aria-label="Profile" className="ml-2 hidden lg:block">
          {/* <Avatar name={name} src={user.avatarUrl} /> */}
          console.log(`${name}`)
        </Link>
      </div>
    </header>
  );
}