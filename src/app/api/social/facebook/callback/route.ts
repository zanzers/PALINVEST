import { NextResponse, type NextRequest } from "next/server";
import { getCurrentUser } from "@/services/auth/session";
import { exchangeCodeForLongLivedToken, listPages } from "@/services/social/facebook.oauth";
import { saveFacebookPage } from "@/services/social/accounts";



const COOKIE = "FACEBOOK_oauth_state";

export async function GET(req: NextRequest) {
  const done = (query: string) => {
    const res = NextResponse.redirect(new URL(`/dashboard/publishing?${query}`, req.url));
    res.cookies.delete({ name: COOKIE, path: "/api/social/facebook" });
    return res;
  };

  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(new URL("/login", req.url));

  const params = req.nextUrl.searchParams;
  if (params.get("error")) return done("error=denied");

  const code = params.get("code");
  const state = params.get("state");
  const expected = req.cookies.get(COOKIE)?.value;
  if (!code || !state || !expected || state !== expected) return done("error=invalid_state");

  let step = "exchange";

  try {
    const userToken = await exchangeCodeForLongLivedToken(code);

    step = "list pages";
    const pages = await listPages(userToken);
    if (pages.length === 0) return done("error=no_pages");

    step = "save";
    await saveFacebookPage(user.id, pages);
    return done("connected=facebook");
  } catch (err) {
    console.error(`Facebook connect failed at "${step}":`, err);
    return done("error=connect_failed");
  }
}