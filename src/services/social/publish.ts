import { createAdminClient } from "@/lib/supabase/admin";
import { Input, PublishJobResult, PublishJobSummary } from "@/types/GlobalTypes";
import "server-only";
import { getAccountAuth } from "./accounts";
import { publishToPage } from "./facebook";

export async function publishListing(input: Input): Promise<PublishJobResult> {

    const admin = createAdminClient();

    const { data: listing } = await admin 
        .from("listings")
        .select("id, created_by")
        .eq("id", input.listingId)
        .maybeSingle();

    if(!listing) return { ok: false, error: "Listing not found."}

    const auth = await getAccountAuth(input.userId, input.accountId);
    if(!auth) return { ok: false, error: "Account not found or needs reconnecting."};

    const { data: job, error: jobError } = await admin
        .from("publish_jobs")
        .insert({
              account_id: input.accountId,
              listing_id: input.listingId,
              caption: input.caption,
              image_urls: input.imageUrls,
              status: "publishing",
              claimed_at: new Date().toISOString(),
        })
        .select("id")
        .single();

    if (jobError || !job) {
        console.error("publish_jobs insert failed:", jobError?.message, jobError?.code);
        return { ok: false, error: "Could not create the post." };
    }
    const result = await publishToPage(auth, {message: input.caption, imageUrls: input.imageUrls});

    if(!result.ok){
        await admin.from("publish_jobs").update({ status: "failed", error: result.error}).eq("id", job.id);
        return { ok: false, error: result.error, jobId: job.id };
    }

    await admin
        .from("publish_jobs")
        .update({
            status: "published",
            external_post_id: result.postId,
            published_at: new Date().toDateString(),
        })
        .eq("id", job.id)
    
    return { ok: true, jobId: job.id, postId: result.postId };
}

export async function listPublishJobs(userId: string): Promise<PublishJobSummary[]>{

    const { data, error } = await createAdminClient()
        .from("publish_jobs")
        .select("id, caption, image_urls, status, external_post_id, error, published_at, created_at, listings(title), social_accounts!inner(user_id, name)")
        .neq("status", "scheduled")
        .eq("social_accounts.user_id", userId)
        .order("created_at", {ascending: false})
        .limit(50);

    if(error) throw new Error (error.message);

    return (data ?? []).map((j) => {
        const account = Array.isArray(j.social_accounts) ? j.social_accounts[0] : j.social_accounts;
        return {
            id: j.id,
            caption: j.caption,
            imageUrls: j.image_urls ?? [],
            status: j.status,
            externalPostId: j.external_post_id,
            error: j.error,
            publishedAt: j.published_at,
            listingTitle: (Array.isArray(j.listings) ? j.listings[0] : j.listings)?.title ?? null,
            createdAt: j.created_at,
            accountName: account?.name ?? null,
        };
    });
} 