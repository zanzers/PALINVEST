import { AiProvider, AiProviderConfig } from "@/types/AITypes";




export const AI_CONNECT_READY = true;

export const AI_PROVIDERS: Record<AiProvider, AiProviderConfig> = {
    claude: {
        name: "Claude",
        match:["claude", "anthropic"],
        steps: [
        "Open Claude and go to Settings → Connectors.",
        "Choose Add custom connector and paste the URL below.",
        "Click Connect, sign in to PALINVEST and press Approve.",
        ],
        note: "Free Claude accounts can add one custom connector.",
    },
    chatgpt: {
        name: "ChatGPT",
        match: ["chatgpt", "openai"],
        steps: [
        "In ChatGPT on the web, open Settings → Apps → Advanced settings and turn on Developer mode.",
        "Choose Create app, paste the URL below and pick OAuth.",
        "Sign in to PALINVEST and press Approve.",
        ],
        note: "Needs a paid ChatGPT plan with developer mode.",
    },
    gemini: {
        name: "Google Gemini",
        match: ["gemini", "google"],
        steps: [
        "Open Gemini on the web.",
        "Go to Settings → Connected Apps.",
        "Under Custom apps, enter your PALINVEST MCP URL.",
        "Follow the authentication instructions and authorize access.",
        ],
        note: "Google currently restricts custom MCP apps to eligible users in the United States.",
    },
};


export function providerOf(clientName: string): AiProvider | null {

    const name = clientName.toLowerCase();
    const ids = Object.keys(AI_PROVIDERS) as AiProvider[];
    return ids.find((id) => AI_PROVIDERS[id].match.some((m) => name.includes(m))) ?? null;
    
}