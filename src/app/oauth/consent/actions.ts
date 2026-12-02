"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function decideConsent(authorizationId: string, approve: boolean) {
  const supabase = await createClient();

  const { data, error } = approve
    ? await supabase.auth.oauth.approveAuthorization(authorizationId, { skipBrowserRedirect: true })
    : await supabase.auth.oauth.denyAuthorization(authorizationId, { skipBrowserRedirect: true });

  if (error || !data?.redirect_url) {
    return { ok: false as const, error: "Could not complete the request. Please try again." };
  }

  redirect(data.redirect_url); 
}