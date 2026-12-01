import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth/session";
import { listAccounts } from "@/services/social/accounts";
import { listPublishJobs } from "@/services/social/publish";
import { listMyListings } from "@/services/listings/listings";
import { PublishingClient } from "@/components/publishing/PublishingClient";
import { ConnectionToast } from "@/components/publishing/ConnectionToast";
import { listSchedules, listUpcomingJobs } from "@/services/social/schedules";


export default async function PublishingPage({searchParams}: { searchParams: Promise<{ connected?: string; error?: string }> }) {
  
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [accounts, listings, jobs, schedules, upcoming, params] = await Promise.all([
    listAccounts(user.id),
    listMyListings(user.id),
    listPublishJobs(user.id),
    listSchedules(user.id),
    listUpcomingJobs(user.id),
    searchParams,
  ]);
  
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <ConnectionToast connected={params.connected} error={params.error} />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Publishing</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Connect your Facebook Page and post your listings in a few clicks.
        </p>
      </div>

      <PublishingClient accounts={accounts} listings={listings} jobs={jobs} schedules={schedules} upcoming={upcoming} />
    </div>
  );
}