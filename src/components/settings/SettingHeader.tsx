"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { SETTINGS_BASE } from "@/types/SettingType";

export function SettingsHeader() {
  const pathname = usePathname();
  const isIndex = pathname === SETTINGS_BASE;

  return (
    <div className="mb-6">
      {!isIndex && (
        <Link
          href={SETTINGS_BASE}
          className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground md:hidden"
        >
          <ChevronLeft className="size-4" />
          Settings
        </Link>
      )}

      <div className={cn(!isIndex && "hidden md:block")}>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your account, connections and preferences.</p>
      </div>
    </div>
  );
}