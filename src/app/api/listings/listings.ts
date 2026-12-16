import type { ListingInput, ListingUpdateInput } from "@/schema/listingSchema";
import type { Done } from "@/types/GlobalTypes";

type CreateResult = { ok: true; id: string } | { ok: false; error: string };

/** Reads the reply as JSON. If it isn't JSON (a 404 page, a crash), says so with the status code. */
async function readJson<T>(res: Response): Promise<T | { ok: false; error: string }> {
  try {
    return (await res.json()) as T;
  } catch {
    return { ok: false, error: `Unexpected reply from the server (${res.status}).` };
  }
}

const json = { "Content-Type": "application/json" };

export async function createListingRequest(input: ListingInput): Promise<CreateResult> {
  const res = await fetch("/api/listings", { method: "POST", headers: json, body: JSON.stringify(input) });
  return readJson<CreateResult>(res);
}

export async function updateListingRequest(id: string, input: ListingUpdateInput): Promise<Done> {
  const res = await fetch(`/api/listings/${id}`, { method: "PATCH", headers: json, body: JSON.stringify(input) });
  return readJson<Done>(res);
}

export async function deleteListingRequest(id: string): Promise<Done> {
  const res = await fetch(`/api/listings/${id}`, { method: "DELETE" });
  return readJson<Done>(res);
}

export async function uploadListingImage(listingId: string, file: File): Promise<Done> {
  const body = new FormData();
  body.append("file", file);

  const res = await fetch(`/api/listings/${listingId}/images`, { method: "POST", body });
  return readJson<Done>(res);
}

export async function deleteListingImage(listingId: string, imageId: string): Promise<Done> {
  const res = await fetch(`/api/listings/${listingId}/images/${imageId}`, { method: "DELETE" });
  return readJson<Done>(res);
}

export async function setCoverImage(listingId: string, imageId: string): Promise<Done> {
  const res = await fetch(`/api/listings/${listingId}/images/${imageId}`, { method: "PATCH" });
  return readJson<Done>(res);
}