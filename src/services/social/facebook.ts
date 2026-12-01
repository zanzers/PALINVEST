

import { MAX_POST_IMAGES } from "@/config/publishing";
import { GraphResponse, PageAuth, PostContent, PublishResult } from "@/types/GlobalTypes";
import "server-only";


const base  = () => `https://graph.facebook.com/${process.env.META_GRAPH_VERSION}`;



export async function publishToPage({ pageId, token}: PageAuth, {message, imageUrls = []}: PostContent): Promise<PublishResult> {

    const urls = imageUrls.slice(0, MAX_POST_IMAGES);
    const res = urls.length === 0 
        ? await publishTextPost(pageId, token, message) 
        : urls.length === 1 
            ? await publishSinglePhoto(pageId, token, urls[0], message)
            : await publishMultiplePhotos(pageId, token, urls, message)
    
    if (!res.ok) return res;

    const postId = res.json.post_id ?? res.json.id;

    if(!postId) return { ok: false, error: "Facebook did not return a post ID."}

    return { ok: true, postId };
}


async function graphPost(path: string, body: Record<string, unknown>): Promise<GraphResponse>{
    try{
        const res = await fetch(`${base()}/${path}`, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(body),
        });

        const json = await res.json();
        if (!res.ok) return { ok: false, error: json?.error?.message ?? "Facebook rejected the post." };
        return { ok: true, json}
    } catch {
        return { ok: false, error: "Could not reach Face"}
    } 
}

async function publishTextPost(pageId: string, token: string, message: string): Promise<GraphResponse> {
    return graphPost(`/${pageId}/feed`, {
        message,
        access_token: token,
    })
}

async function publishSinglePhoto( pageId: string, token: string, imageUrl: string, message: string,): Promise<GraphResponse> {
  return graphPost(`/${pageId}/photos`, {
    url: imageUrl,
    caption: message,
    access_token: token,
  });
}

async function publishMultiplePhotos( pageId: string, token: string, imageUrls: string[], message: string ): Promise<GraphResponse> {
  
    const mediaIds: string[] = [];

    for (const url of imageUrls) {
        const photo = await graphPost(`/${pageId}/photos`, {
        url,
        published: false,
        access_token: token,
        });

        if (!photo.ok) return photo;

        const mediaId = photo.json.id;

        if (!mediaId) {
        return {
            ok: false,
            error: "Facebook did not return a photo ID.",
        };
        }

        mediaIds.push(mediaId);
    }

    return graphPost(`/${pageId}/feed`, {
        message,
        attached_media: mediaIds.map((id) => ({
        media_fbid: id,
        })),
        access_token: token,
    });
}