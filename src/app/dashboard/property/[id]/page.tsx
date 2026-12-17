import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Bath, BedDouble, Building2, ChevronLeft, LandPlot, MapPin, Pencil, Ruler, Send, Sofa, type LucideIcon } from "lucide-react";
import { ListingGallery } from "@/components/listings/ListingGallery";
import { LocationMap } from "@/components/listings/LocationMap";
import { SCHEDULE_TIME_ZONE } from "@/config/publishing";
import { formatPesoFull } from "@/lib/listing/format";
import { getCurrentUser } from "@/services/auth/session";
import { getListingDetail } from "@/services/listings/getListing";
import { ROUTES } from "@/types/config/dashboard-nav";
import { LISTING_STATUS_LABELS, LISTING_STATUS_ON_CREATE, LISTING_TYPE_LABELS, ListingTypeValue, propertyEditHref } from "@/config/listingOptions";
import { DeleteListingButton } from "@/components/ui/DeleteListingButton";



function Spec({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="size-4" />
        {label}
      </div>
      <p className="mt-1.5 text-sm font-medium">{value}</p>
    </div>
  );
}

const sqm = (n: number | null) => (n === null ? "—" : `${n} sqm`);
const count = (n: number | null) => (n === null ? "—" : String(n));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const listing = await getListingDetail(user.id, id);
  if (!listing) notFound();

  const typeLabel = listing.listingType ? (LISTING_TYPE_LABELS[listing.listingType as ListingTypeValue] ?? null) : null;
  const statusLabel =
    listing.status && listing.status !== LISTING_STATUS_ON_CREATE
      ? (LISTING_STATUS_LABELS[listing.status] ?? listing.status)
      : null;

  const created = new Date(listing.createdAt).toLocaleDateString("en-PH", {
    timeZone: SCHEDULE_TIME_ZONE,
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href={ROUTES.home}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Dashboard
      </Link>

      <ListingGallery images={listing.images} title={listing.title} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {typeLabel && <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold">{typeLabel}</span>}
            {statusLabel && (
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-900">
                {statusLabel}
              </span>
            )}
          </div>

          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{listing.title}</h1>

          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            {listing.address ?? "No address"}
          </p>
        </div>

        {listing.price !== null && (
          <p className="shrink-0 text-2xl font-semibold sm:text-right">
            {formatPesoFull(listing.price)}
            {listing.listingType === "rent" && <span className="text-sm font-normal text-muted-foreground"> /month</span>}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Link
          href={propertyEditHref(listing.id)}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
        >
          <Pencil className="size-4" />
          Edit
        </Link>
        <Link
          href={ROUTES.publishing}
          className="inline-flex h-9 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors hover:bg-muted"
        >
          <Send className="size-4" />
          Publishing
        </Link>
        <DeleteListingButton listingId={listing.id} title={listing.title} />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Spec icon={Building2} label="Property type" value={listing.propertyType ?? "—"} />
        <Spec icon={BedDouble} label="Bedrooms" value={count(listing.bedrooms)} />
        <Spec icon={Bath} label="Bathrooms" value={count(listing.bathrooms)} />
        <Spec icon={Ruler} label="Floor area" value={sqm(listing.floorArea)} />
        <Spec icon={LandPlot} label="Lot area" value={sqm(listing.lotArea)} />
        <Spec icon={Sofa} label="Furnished" value={listing.furnished ? "Yes" : "No"} />
      </div>

      {listing.description && (
        <section>
          <h2 className="text-sm font-semibold">Description</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{listing.description}</p>
        </section>
      )}

      {listing.amenities.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold">Amenities</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {listing.amenities.map((amenity) => (
              <span key={amenity} className="rounded-full border bg-muted/50 px-3 py-1 text-xs">
                {amenity}
              </span>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-sm font-semibold">Location</h2>
        <div className="mt-2">
          {listing.latitude !== null && listing.longitude !== null ? (
            <LocationMap latitude={listing.latitude} longitude={listing.longitude} />
          ) : (
            <p className="text-sm text-muted-foreground">
              No map pin yet.{" "}
              <Link href={propertyEditHref(listing.id)} className="font-medium text-foreground hover:underline">
                Add one
              </Link>
            </p>
          )}
        </div>
      </section>

      <p className="text-xs text-muted-foreground">Listed on {created}</p>
    </div>
  );
}