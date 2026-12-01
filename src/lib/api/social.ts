import { PublishApiResult } from "@/types/GlobalTypes";


export async function publishPost(payload: { listingId: string; accountId: string; caption: string; imageUrls: string[] }): Promise<PublishApiResult> {
    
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

export async function uploadImage( file: File): Promise<{ok: true, url: string} | { ok: false, error: string}>{

  const form = new FormData();
  form.append("file", file);

  try{
    const res = await fetch("/api/uploads/post-image", { method: "POST", body: form });
    return await res.json();
  } catch {
    return { ok: false, error: "Upload failed. Please try again." };
  }
}