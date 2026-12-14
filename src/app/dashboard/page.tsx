import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getCurrentUser } from "@/services/auth/session";
import { listMyListings } from "@/services/listings/listings";
import { ROUTES } from "@/types/config/dashboard-nav";

export default async function DashboardHomePage() {
  const user = await getCurrentUser();

  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  // Only retrieve listings belonging to the current agent.
  const listings = user ? await listMyListings(user.id) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome back, {firstName}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with your listings.
        </p>
      </div>

      <Link
        href={ROUTES.createListing}
        className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
      >
        <PlusCircle className="h-4 w-4" />
        Create Listing
      </Link>

      <div>
        <h2 className="text-lg font-semibold">
          My Listings ({listings.length})
        </h2>

        {listings.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            You haven&apos;t created any listings yet.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {listings.map((listing) => (
              <div key={listing.id} className="rounded-lg border p-4">
                <h3 className="font-medium">{listing.title}</h3>
                <p className="text-sm text-muted-foreground">
                  Status: {listing.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}