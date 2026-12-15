import Link from "next/link";
import { ListingCard } from "@/components/listings/ListingCard";
import type { ListingCardData } from "@/types/ListingTypes";
import { HorizontalScroller } from "./HorizontalScroller";

type Props = {
  id: string;
  title: string;
  listings: ListingCardData[];
  emptyText?: string;
  href?: string;
};

export function ListingSection({ id, title, listings, emptyText, href }: Props) {
  return (
    <section id={id} className="scroll-mt-20">
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-lg font-semibold">
          {title} <span className="text-sm font-normal text-muted-foreground">({listings.length})</span>
        </h2>

        {href && listings.length > 0 && (
          <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            See all
          </Link>
        )}
      </div>

      {listings.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">{emptyText ?? "Nothing here yet."}</p>
      ) : (
        <div className="mt-4">
          <HorizontalScroller label={`${title} listings`}>
            {listings.map((listing) => (
              <div key={listing.id} className="w-[16.5rem] shrink-0 snap-start sm:w-72">
                <ListingCard listing={listing} />
              </div>
            ))}
          </HorizontalScroller>
        </div>
      )}
    </section>
  );
}