import { PublishApiResult } from "@/types/GlobalTypes";


export async function publishPost(payload: { listingId: string; accountId: string; caption: string; }): Promise<PublishApiResult> {
    
  try {
    const res = await fetch("/api/social/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as PublishApiResult;
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}

export async function disconnectAccount(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/social/accounts/${id}`, { method: "DELETE" });
    return res.ok;
  } catch {
    return false;
  }
}