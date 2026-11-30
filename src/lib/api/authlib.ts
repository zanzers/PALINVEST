import { LoginResult } from "@/types/session";


export async function login(email: string, password: string, remember: boolean) : Promise<LoginResult>{

    try{
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                email,
                password,
                remember
            }),
        });
        return (await res.json()) as LoginResult;
    } catch {
        return {ok: false, error: "Network error. Please try again."};
    }
}

export async function logout(): Promise<void>{
    try{
        await fetch("/api/auth/logout", { method: "POST"});
    } catch {
        console.log("Logging out");
    }
};