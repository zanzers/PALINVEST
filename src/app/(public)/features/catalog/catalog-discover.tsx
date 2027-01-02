import Image from "next/image";
import { Heart, MapPin } from "lucide-react";

import type { Property } from "../features.type/features.type";
import { formatPropertyAddress } from "../../catalog-lib/format-property-address";

type CatalogDiscoverProps = {
  properties: Property[];
};

const currencyFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export function CatalogDiscover({ properties }: CatalogDiscoverProps) {
  const latestProperties = properties.slice(0, 8);

  if (latestProperties.length === 0) {
    return null;
  }

    return (
    <section className="space-y-5 py-8">
        {/* Section Header */}
        <div className="flex items-end justify-between">
        <div>
                
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
                Find your next property
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-stone-900">
                Discover Properties
            </h2>

            <p className="mt-1 text-sm text-stone-500">
                Explore properties waiting for you.
            </p>
        </div>

        <button type="button" className="shrik-0 text-sm font-semibold text-emerald-700 transition-colors hover:text-emeral-900" style={{scrollbarWidth: "none", msOverflowStyle: "none", }}>
            See All
        </button>
        </div>

        {/* Horizontal Property List */}
        <div className="hide-scrollbar  flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory " style={{scrollbarWidth: "none", msOverflowStyle: "none",}}>
        {latestProperties.map((property) => (
        
    <article key={property.id} className="group w-65 shrink-0 snap-start overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:border-emerald-200 hover:shadow-md sm:w-[290px]">
        <div className="relative h-43.75 w-full overflow-hidden bg-stone-100 sm:h-47.5">
            {property.imageUrl ? (
            <Image
                src={property.imageUrl}
                alt={property.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 260px, 290px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            ) : (
            <div className="flex h-full items-center justify-center text-xs text-stone-400">
                No image available
            </div>
            )}

            {/* Property Type Badge */}
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold capitalize text-stone-700 shadow-sm backdrop-blur sm:text-xs">
            {property.type}
            </span>

            {/* Favorite Button */}
            <button
            type="button"
            aria-label="Add property to favorites"
            className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-stone-700 shadow-sm backdrop-blur transition-colors hover:bg-white hover:text-red-500"
            >
            <Heart size={18} />
            </button>
        </div>

        {/* Property Information */}
        <div className="space-y-3 p-3.5 sm:p-4">
            {/* Title */}
            <h3 className="line-clamp-1 text-base font-bold text-stone-900">
            {property.title}
            </h3>

            {/* Location */}
            <div className="flex min-w-0 items-center gap-1.5 text-stone-500">
            <MapPin size={15} className="shrink-0 text-stone-400" />

            <span className="truncate text-xs sm:text-sm">
                {formatPropertyAddress(property.address, property.city)}
            </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-1 border-t border-stone-100 pt-3">
            <span className="text-lg font-bold text-stone-900">
                {currencyFormatter.format(property.price)}
            </span>

            {property.type === "rent" && (
                <span className="text-xs text-stone-500">/ Month</span>
            )}

            {property.floorArea !== null && (
                <span className="ml-auto text-xs text-stone-500">
                {property.floorArea} sqm
                </span>
            )}
            </div>
        </div>
    </article>
        ))}
        </div>
    </section>
    );
}