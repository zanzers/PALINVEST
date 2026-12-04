import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth/session";
import { listAccounts } from "@/services/social/accounts";
import { listAiGrants } from "@/services/ai/grants";
import { AiAssistants } from "@/components/settings/AiAssistants";
import { SocialAccounts } from "@/components/settings/SocialAccounts";

export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [accounts, grants] = await Promise.all([listAccounts(user.id), listAiGrants()]);

  return (
    <div className="space-y-10">
      <header>
        <h2 className="text-lg font-semibold">Integrations</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Connect AI assistants and social accounts to PALINVEST.
        </p>
      </header>

      <AiAssistants mcpUrl={`${process.env.APP_URL}/api/mcp`} grants={grants} />
      <SocialAccounts accounts={accounts} />
    </div>
  );
}