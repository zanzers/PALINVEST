import { ListingOption } from "@/types/GlobalTypes";


export function buildCaption(l: ListingOption) {
  const title = l.title ?? "";
  return l.description ? `${title}\n\n${l.description}` : title;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}