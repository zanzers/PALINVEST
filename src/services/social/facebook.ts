

import { Content, PageAuth, PublishResult } from "@/types/GlobalTypes";
import "server-only";



const base  = () => `https://graph.facebook.com/${process.env.META_GRAPH_VERSION}`;

export async function publishToPage({ pageId, token}: PageAuth, {message, imageUrl}: Content): Promise<PublishResult> {

    const endpoint = imageUrl ? `${base()}/${pageId}/photos` : `${base()}/${pageId}/feed`;
    const body = imageUrl ? { url: imageUrl, caption: message, access_token: token} : { message, access_token: token};

    try{
        const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type" : "application/json"},
            body: JSON.stringify(body),
        });

        const json = await res.json();

        if(!res.ok) return { ok: false, error: json?.error?.message ?? "Facebook rejected the post."};

        return { ok: true, postId: json.post_id ?? json.id };
    } catch {
        return { ok: false, error: "Could not reach Facebook"}
    }

}

