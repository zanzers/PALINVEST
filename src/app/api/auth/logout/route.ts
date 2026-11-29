import { signOutUser } from "@/services/auth/session";
import { NextResponse } from "next/server";


export async function POST(){
    await signOutUser();
    return NextResponse.json({ ok: true });
}