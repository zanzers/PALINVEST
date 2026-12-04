import { Done } from "@/types/GlobalTypes";


export async function disconnectedAiClient(clientId: string): Promise<Done> {
    const res = await fetch(`/api/ai/connections/${clientId}`, { method: "DELETE"});
    return res.json();
}