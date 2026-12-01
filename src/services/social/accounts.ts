import { FacebookPage, SocialAccountSummary } from "@/types/GlobalTypes";

import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { decrypt, encrypt } from "@/lib/crypto";


export async function saveFacebookPage(userId: string, pages: FacebookPage[]) {

    if(pages.length === 0) return;

    const rows = pages.map((p) => ({
        user_id: userId,
        platform: "facebook",
        external_id: p.id,
        name: p.name,
        token_encrypted: encrypt(p.access_token),
        status: "active",
        updated_at: new Date().toISOString(),
    }));

    const { error } = await createAdminClient()
        .from("social_accounts")
        .upsert(rows, { onConflict: "user_id,platform,external_id"});
    
    if (error) throw new Error(error.message);
}

export async function getAccountAuth(userId: string, accountId: string){
  
  const { data } = await createAdminClient()
    .from("social_accounts")
    .select("external_id, token_encrypted, status")
    .eq("id", accountId)
    .eq("user_id", userId)
    .maybeSingle();
  
  if(!data || data.status !== "active") return null;

  return { pageId: data.external_id as string, token: decrypt(data.token_encrypted)};
}

export async function listAccounts(userId: string): Promise<SocialAccountSummary[]> {
  const { data, error } = await createAdminClient()
    .from("social_accounts")
    .select("id, platform, name, external_id, status")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);


  console.log(`List of Accounts: ${data}`);

  return (data ?? []).map((a) => ({
    id: a.id,
    platform: a.platform,
    name: a.name,
    externalId: a.external_id,
    status: a.status,
  }));
}

export async function removeAccount(userId: string, accountId: string) {
  const { error } = await createAdminClient()
    .from("social_accounts")
    .delete()
    .eq("id", accountId)
    .eq("user_id", userId);

  if (error) throw new Error(error.message);
}

export async function getAccountAuthById(accountId: string) {

  const { data } = await createAdminClient()
    .from("social_accounts")
    .select("external_id, token_encrypted, status")
    .eq("id", accountId)
    .maybeSingle();

  if (!data || data.status !== "active") return null;
  return { pageId: data.external_id as string, token: decrypt(data.token_encrypted) };
}



