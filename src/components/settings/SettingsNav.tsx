"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { settingsNav } from "@/config/settingsNav";

export function SettingsNav() {
  const pathname = usePathname();

  const base = "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors";

  return (
    <nav aria-label="Settings" className="hidden shrink-0 md:flex md:w-52 md:flex-col md:gap-1">
      {settingsNav.map(({ label, href, icon: Icon, ready }) => {
        if (!ready) {
          return (
            <span key={href} aria-disabled="true" className={cn(base, "cursor-not-allowed text-muted-foreground/50")}>
              <Icon className="size-4" />
              {label}
              <span className="ml-auto rounded-full bg-muted px-1.5 py-0.5 text-[10px]">Soon</span>
            </span>
          );
        }

        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              base,
              active
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}