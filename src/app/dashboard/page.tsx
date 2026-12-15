import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { ListingBrowser } from "@/components/dashboard/ListingBrowser";
import { ListingStats } from "@/components/dashboard/ListingStats";
import { groupByListingType } from "@/lib/listing/group";
import { getCurrentUser } from "@/services/auth/session";
import { listListingCards } from "@/services/listings/listingCards";

export default async function DashboardHomePage() {
  const user = await getCurrentUser();

  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  // Only the current agent's listings.
  const listings = user ? await listListingCards(user.id) : [];
  const groups = groupByListingType(listings);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl text-muted-foreground tracking-tight sm:text-[16px]">Hi, Boss {firstName}!</h1>
        <p className="text-xl text-black font-semibold">
          Manage your listings Boss..
        </p>
      </div>

      <ListingStats
        counts={{ sale: groups.sale.length, rent: groups.rent.length, pre_selling: groups.pre_selling.length }}
      />

      <ListingBrowser listings={listings} mode="home" />

      <DashboardFooter />
    </div>
  );
}

