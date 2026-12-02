import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth/session";
import { listAccounts } from "@/services/social/accounts";
import { getProfile } from "@/services/profile/profile";
import { ProfileSection } from "@/components/profile/ProfileSection";
import { ConnectedApps } from "@/components/profile/ConnectApps";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [profile, accounts] = await Promise.all([
    getProfile(user.id, user.email),
    listAccounts(user.id),
  ]);


  const catalogHref = `/catalog/${user.id}`;

  return (
    <div>
      <ProfileSection profile={profile} role={user.role} catalogHref={catalogHref} />

      <div className="mx-auto mt-10 max-w-3xl">
        <ConnectedApps accounts={accounts} mcpUrl={`${process.env.APP_URL}/api/mcp`} />
      </div>
    </div>
  );
}