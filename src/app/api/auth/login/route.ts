import { loginWithPassword } from "@/services/auth/LoginServices";
import { NextResponse } from "next/server";



export async function POST(req: Request) {

    let body: Record<string, unknown>;

    try{
        body = await req.json();
    } catch {
        return NextResponse.json({ ok: false, error: "Invalid request"}, { status: 400 });
    }

    const { remember, ...credentials} = body;
    const result = await loginWithPassword( credentials, remember !== false);

    return NextResponse.json(result, {status: result.ok ? 200 : 401 });

}
