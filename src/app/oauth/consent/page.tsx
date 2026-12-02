import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ConsentActions } from "./ConsentActions";




export default async function ConsentPage({ searchParams }: { searchParams: Promise<{ authorization_id?: string }>; }) {

    const { authorization_id: authorizationId } = await searchParams;

    if(!authorizationId) return <Notice text="This authorization request is missing or has expired." />;

    const supabase = await createClient();
    const { data: { user }} = await supabase.auth.getUser();

    if(!user){
        const next  = `/oauth/consent?authorization_id=${encodeURIComponent(authorizationId)}`;
        redirect(`/login?next=${encodeURIComponent(next)}`);
    }

    const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
    if( error || !data) return <Notice text="This authorization request is missing or has expired." />;


    if("redirect_url" in data) redirect(data.redirect_url);

    const appName = data.client?.name ?? "An AI assistant";
    const scopes = data.scope ? data.scope.split(" ") : [];

    return(
         <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <div className="w-full space-y-5 rounded-xl border bg-card p-6">
        <div>
          <h1 className="text-xl font-semibold">Connect to PALINVEST</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{appName}</span> wants to access your PALINVEST
            account ({user.email}).
          </p>
        </div>

        {scopes.length > 0 && (
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {scopes.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}

        <p className="text-xs text-muted-foreground">
          It will be able to view your listings and schedules and create posts on your behalf.
          You can revoke access any time from your profile.
        </p>

        <ConsentActions authorizationId={authorizationId} />
      </div>
    </main>
  );
}









 





function Notice({ text} : { text: string }) {
    return(
        <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
            <p className="text-sm text-muted-foreground">{text}</p>
        </main>
    );
}