import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { getCurrentUser } from "@/services/auth/session";
import { buildAuthUrl } from "@/services/social/facebook.oauth";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(new URL("/login", req.url));


  const state = randomBytes(16).toString("hex");

  let url: string;
  try{
    url = buildAuthUrl(state);
  } catch (err){
    console.error("Facebook connect config error:", err);
    return NextResponse.redirect(new URL("/dashboard/publishing?error=connect_failed", req.url));
  }

  const res = NextResponse.redirect(url);
  res.cookies.set("FACEBOOK_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 600,
    path: "/api/social/facebook",
  });
  return res;
}