export type AiProvider = "claude" | "chatgpt" | "gemini";

export interface AiProviderConfig { 
    name: string; 
    steps: string[]; 
    note: string; 
    match: string[];
}

export type AiGrant = {
    id: string;
    clientId: string;
    clientName: string;
    connectedAt: string;
};

export interface Done {
    ok: boolean;
    error?: string;
}