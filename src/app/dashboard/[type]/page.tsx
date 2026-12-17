import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ListingBrowser } from "@/components/dashboard/ListingBrowser";
import { LISTING_TYPE_LABELS, listingTypeFromSlug } from "@/config/listingOptions";
import { getCurrentUser } from "@/services/auth/session";
import { listListingCards } from "@/services/listings/listingCards";
import { ROUTES } from "@/types/config/dashboard-nav";
import { PageParamsType } from "@/types/ListingTypes";




export default async function Page({ params }: PageParamsType) {

  const { type, listings } = await getListingPage(params);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={ROUTES.home}
          className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          Dashboard
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {LISTING_TYPE_LABELS[type]}{" "}
          <span className="text-lg font-normal text-muted-foreground">({listings.length})</span>
        </h1>
      </div>

      <ListingBrowser listings={listings} mode="type" />
    </div>
  );


  async function getListingPage(params: PageParamsType["params"]): Promise<{ type: NonNullable<ReturnType<typeof listingTypeFromSlug>>; listings: Awaited<ReturnType<typeof listListingCards>>}> {

    const { type: slug } = await params;
    const type = listingTypeFromSlug(slug);
    if(!type) notFound();

    const user = await getCurrentUser();
    if(!user) redirect("/login");

    const listings = (await listListingCards(user.id)).filter((listing) => listing.listingType === type);

    return { type, listings };
  }



}

