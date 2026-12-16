import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ListingForm } from "@/components/listings/ListingForm";
import { ListingPhotos } from "@/components/listings/ListingPhotos";
import { propertyHref } from "@/config/listingOptions";
import { getCurrentUser } from "@/services/auth/session";
import { getListingDetail } from "@/services/listings/getListing";
import { detailsToDraft } from "@/lib/listing/draft";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const listing = await getListingDetail(user.id, id);
  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href={propertyHref(listing.id)}
          className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          Back to listing
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">Edit listing</h1>
      </div>

      <ListingPhotos listingId={listing.id} photos={listing.images} />

      <ListingForm edit={{ listingId: listing.id, initial: detailsToDraft(listing) }} />
    </div>
  );
}