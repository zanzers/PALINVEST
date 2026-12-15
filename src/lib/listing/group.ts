import { LISTING_TYPE_VALUES, ListingTypeValue } from "@/config/listingOptions";
import { ListingCardData } from "@/types/ListingTypes";



export type GroupedListings = Record<ListingTypeValue, ListingCardData[]> & { other: ListingCardData[] };

export function groupByListingType(listings: ListingCardData[]): GroupedListings {

    const groups: GroupedListings = { sale:[], rent:[], pre_selling:[], other:[]};

    for(const listing of listings){
        const type = listing.listingType ?? "";
        const key = (LISTING_TYPE_VALUES as readonly string[]).includes(type) ? (type as ListingTypeValue) : "other";
        groups[key].push(listing);
    }

    return groups;
}
