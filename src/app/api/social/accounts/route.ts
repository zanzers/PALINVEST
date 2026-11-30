import { getCurrentUser } from "@/services/auth/session";
import { listAccounts } from "@/services/social/accounts";
import { NextResponse } from "next/server";



export async function GET(){

    const user = await getCurrentUser();
    if(!user) return NextResponse.json({ ok: false, error: "Unauthorized."}, { status: 401 });

    return NextResponse.json({ ok: true, accounts: await listAccounts(user.id) });

}