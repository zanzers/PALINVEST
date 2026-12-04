import type { ReactNode } from "react";

import { SettingsNav } from "@/components/settings/SettingsNav";
import { SettingsHeader } from "@/components/settings/SettingHeader";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl">
      <SettingsHeader />

      <div className="flex gap-10">
        <SettingsNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}