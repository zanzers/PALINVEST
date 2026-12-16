import Link from "next/link";
import type { ReactNode } from "react";
import { propertyHref } from "@/config/listingOptions";
import Image from "next/image";
import { Home, MapPin } from "lucide-react";
import { LISTING_STATUS_ON_CREATE, LISTING_TYPE_LABELS, type ListingTypeValue } from "@/config/listingOptions";
import { formatPesoCompact, formatPesoFull } from "@/lib/listing/format";
import { cn } from "@/lib/utils";
import type { ListingCardData } from "@/types/ListingTypes";



export function ListingCard({ listing }: { listing: ListingCardData }) {

    const typeLabel = listing.listingType ? (LISTING_TYPE_LABELS[listing.listingType as ListingTypeValue] ?? null) : null;

    const statusLabel = listing.status && listing.status !== LISTING_STATUS_ON_CREATE
        ? listing.status.charAt(0).toUpperCase() + listing.status.slice(1)
        : null;

    const priceText = listing.price !== null
        ? `${listing.priceFrom ? "From " : ""}${formatPesoCompact(listing.price)}${listing.listingType === "rent" ? "/mo" : ""}`
        : "—";

    return (
        <Link href={propertyHref(listing.id)} className="group block rounded-2xl focus-visible:outline-none focus-visible:ring2 focus-visible:ring-ring/50">

                <article className="overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md">
            
            <div className="relative aspect-4/3 bg-muted">
                {listing.coverUrl ? (
                <Image
                    src={listing.coverUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
                    unoptimized
                    className="object-cover"
                />
                ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground/40">
                    <Home className="size-8" />
                </div>
                )}

                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                {listing.isNew && <Tag tone="new">New</Tag>}
                {typeLabel && <Tag tone="type">{typeLabel}</Tag>}
                </div>

                {statusLabel && (
                <div className="absolute right-3 top-3">
                    <Tag tone="status">{statusLabel}</Tag>
                </div>
                )}
            </div>

            <div className="space-y-1.5 p-4">
                <div className="flex items-start justify-between gap-3">
                <h3 className="line-clamp-1 min-w-0 font-medium">{listing.title}</h3>
                <p
                    className="shrink-0 text-sm font-semibold"
                    title={listing.price !== null ? formatPesoFull(listing.price) : undefined}
                >
                    {priceText}
                </p>
                </div>

                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" />
                <span className="line-clamp-1">{listing.address ?? "No address"}</span>
                </p>
            </div>
        </article>
        </Link>

  );




// Helpers -------------------------------------------------------------------------------------

    function Tag({ tone, children }: { tone: "new" | "type" | "status"; children: ReactNode }) {
    return (
        <span
        className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur",
            tone === "new" && "bg-emerald-500 text-white",
            tone === "type" && "bg-background/90 text-foreground",
            tone === "status" && "bg-amber-100 text-amber-900",
        )}
        >
        {children}
        </span>
    );
    }
}