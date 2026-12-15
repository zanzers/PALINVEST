import { LISTING_TYPE_LABELS, LISTING_TYPE_VALUES, listingTypeHref, type ListingTypeValue } from "@/config/listingOptions";
import { Building2, ChevronRight, KeyRound, LucideIcon, Tag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const ICONS: Record<ListingTypeValue, LucideIcon> = {sale: Tag,rent: KeyRound,pre_selling: Building2}



export function ListingStats({ counts } : { counts: Record<ListingTypeValue, number>}){

    return (
  <section className="relative isolate min-h-50 overflow-hidden rounded-2xl border bg-[#17263A] shadow-sm sm:min-h-50">

    {/* House Background */}
    <Image
      src="/assets/image/Modern.png"
      alt="Modern residential property"
      fill
      priority
      sizes="100vw"
      className="object-cover object-left"
    />

    {/* Background Overlay */}
    <div className="absolute inset-0 z-10 bg-linear-to-r from-transparent via-[#17263A]/70 to-[#17263A] max-sm:bg-linear-to-r max-sm:from-transparent max-sm:via-[#17263A]/80 max-sm:to-[#17263A]" />

    <div className="relative z-20 ml-auto flex min-h-50 w-full flex-col justify-center px-5 sm:w-[52%] sm:px-8 lg:px-9">
    <div className="divide-y divide-white/15">
        {LISTING_TYPE_VALUES.map((type) => {
        const Icon = ICONS[type];

        return (
            <Link
            key={type}
            href={listingTypeHref(type)}
            className="group flex items-center gap-3 py-2.5 transition-colors sm:py-3"
            >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition-colors group-hover:bg-white/25">
                <Icon className="size-4" />
            </div>

            <span className="flex-1 text-sm font-semibold text-white sm:text-base">
                {LISTING_TYPE_LABELS[type]}
            </span>

            <span className="text-base font-bold tabular-nums text-white sm:text-lg">
                {counts[type]}
            </span>

            <ChevronRight className="size-4 shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </Link>
        );
        })}
    </div>
    </div>



  </section>
);
}


