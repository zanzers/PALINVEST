import { PublishApiResult, ScheduleInput } from "@/types/GlobalTypes";


import type { Done, EditSchedule } from "@/types/GlobalTypes";

const json = { "Content-Type": "application/json" };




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


export async function schedulePost( input: ScheduleInput ): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/social/schedules", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    return await res.json();
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}




export async function updateScheduleRequest(id: string, input: EditSchedule): Promise<Done> {
  const res = await fetch(`/api/social/schedules/${id}`, { method: "PATCH", headers: json, body: JSON.stringify(input) });
  return res.json();
}

export async function deleteScheduleRequest(id: string): Promise<Done> {
  const res = await fetch(`/api/social/schedules/${id}`, { method: "DELETE" });
  return res.json();
}

export async function cancelJobRequest(id: string): Promise<Done> {
  const res = await fetch(`/api/social/upcoming/${id}`, { method: "DELETE" });
  return res.json();
}