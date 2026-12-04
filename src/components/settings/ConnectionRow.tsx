import type { ReactNode } from "react";

type Props = { icon: ReactNode; title: string; subtitle: string; action: ReactNode };

export function ConnectionRow({ icon, title, subtitle, action }: Props) {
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