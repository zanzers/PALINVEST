import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { settingsNav } from "@/config/settingsNav";

export function SettingsMenu() {
  const row = "flex items-center gap-3 px-4 py-3.5";

  return (
    <div className="divide-y overflow-hidden rounded-2xl border bg-card md:hidden">
      {settingsNav.map(({ label, description, href, icon: Icon, ready }) => {
        const content = (
          <>
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
              <Icon className="size-4" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{label}</p>
              <p className="truncate text-xs text-muted-foreground">{description}</p>
            </div>

            {ready ? (
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            ) : (
              <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">Soon</span>
            )}
          </>
        );

        return ready ? (
          <Link key={href} href={href} className={cn(row, "transition-colors active:bg-muted/60")}>
            {content}
          </Link>
        ) : (
          <div key={href} aria-disabled="true" className={cn(row, "opacity-50")}>
            {content}
          </div>
        );
      })}
    </div>
  );
}