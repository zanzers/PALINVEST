import { revokeAiGrant } from "@/services/ai/grants";
import { getCurrentUser } from "@/services/auth/session";
import { NextResponse } from "next/server";
import z from "zod";


export async function DELETE(_req: Request, { params} : { params: Promise<{ clientId: string }>}){
    const user = await getCurrentUser();
    if(!user) return NextResponse.json(
        {
            ok: false,
            error: "Unauthorized"
        },
        {
            status: 401
        }
    );

    const { clientId } = await params;
    
    if(!z.string().uuid().safeParse(clientId).success){
        return NextResponse.json(
            {
                ok: false,
                error: "Invalid app id."
            },
            {
                status: 400
            }
        );
    }

    const result = await revokeAiGrant(clientId);
    return NextResponse.json( result, { status: result.ok ? 200 : 400 });
}