import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getCurrentUser } from "@/services/auth/session";
import { getProfile } from "@/services/profile/profile";
import { ProfileSection } from "@/components/profile/ProfileSection";
import { SETTINGS_BASE } from "@/types/SettingType";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const profile = await getProfile(user.id, user.email);

  // point this at your real public catalog route
  const catalogHref = `/catalog/${user.id}`;

  return (
    <div>
      <ProfileSection profile={profile} role={user.role} catalogHref={catalogHref} />

      <div className="mx-auto mt-10 max-w-3xl">
        <Link
          href={`${SETTINGS_BASE}/integrations`}
          className="flex items-center justify-between rounded-2xl border bg-card px-4 py-3.5 transition-colors hover:bg-muted/40"
        >
          <div>
            <p className="text-sm font-medium">Connected accounts</p>
            <p className="text-xs text-muted-foreground">Manage AI assistants and social accounts in Settings.</p>
          </div>
          <ChevronRight className="size-4 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}