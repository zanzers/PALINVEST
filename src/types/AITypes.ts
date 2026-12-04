export type AiProvider = "claude" | "chatgpt" | "gemini";

export interface AiProviderConfig { name: string; steps: string[]; note: string; }