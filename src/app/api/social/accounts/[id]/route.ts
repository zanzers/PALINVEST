import { getCurrentUser } from "@/services/auth/session";
import { removeAccount } from "@/services/social/accounts";
import { NextResponse } from "next/server";



export async function DELETE(_req: Request, { params } : { params: Promise<{ id: string }>}){

    const user = await getCurrentUser();
    if(!user) return NextResponse.json({ ok: false, error: "Unauthorized"}, { status: 401 });

    const { id } = await params;
    await removeAccount(user.id, id)
    return NextResponse.json({ ok: true });
}