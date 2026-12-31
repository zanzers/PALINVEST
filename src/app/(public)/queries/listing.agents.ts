import "server-only";
import { createClient } from "@/lib/supabase/server";

export async function getAgentProfile(agentId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("public_agents")
    .select("full_name, avatar_url")
    .eq("id", agentId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch agent profile: ${error.message}`);
  }

  return data;
}