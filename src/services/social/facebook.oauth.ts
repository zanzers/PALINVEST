import "server-only";
import { FACEBOOK_SCOPES, FacebookPage } from "@/types/GlobalTypes";

const graph = () => `https://graph.facebook.com/${process.env.META_GRAPH_VERSION}`;
const dialog = () => `https://www.facebook.com/${process.env.META_GRAPH_VERSION}/dialog/oauth`;

export const redirectUri = () => `${process.env.APP_URL}/api/social/facebook/callback`;

const appId = () => {
    const id = process.env.FACEBOOK_APP_ID?.trim();
    if(!id || !/^\d+$/.test(id)){
        throw new Error("FACEBOOK_APP_ID is missing or not a numeric app ID.")
    }
    return id;
}

export function buildAuthUrl(state: string) {
  const params = new URLSearchParams({
    client_id: appId(),
    redirect_uri: redirectUri(),
    state,
    response_type: "code",
    scope: FACEBOOK_SCOPES.join(","),
  });
  return `${dialog()}?${params}`;
}


async function graphGet<T>(path: string, params: Record<string, string>): Promise<T> {
  const res = await fetch(`${graph()}${path}?${new URLSearchParams(params)}`, {
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error?.message ?? "Facebook request failed.");
  return json as T;
}

const appSecret = () => {
    const secret = process.env.FACEBOOK_APP_SECRET?.trim();
    if(!secret) throw new Error("FACEBOOK_APP_SECRET is missing.");
    return secret;
};

export async function exchangeCodeForLongLivedToken(code: string) {

    const client_id = appId();
    const client_secret = appSecret();
    
    
    const short = await graphGet<{ access_token: string }>("/oauth/access_token", {
        client_id,
        client_secret,
        redirect_uri: redirectUri(),
        code,
    });

    const long = await graphGet<{ access_token: string }>("/oauth/access_token", {
        grant_type: "fb_exchange_token",
        client_id,
        client_secret,
        fb_exchange_token: short.access_token,
    });

    return long.access_token;
}


export async function listPages(userToken: string) {
  const res = await graphGet<{ data: FacebookPage[] }>("/me/accounts", {
    access_token: userToken,
    fields: "id,name,access_token,tasks",
    limit: "100",
  });
  return res.data.filter((p) => p.tasks?.includes("CREATE_CONTENT"));
}