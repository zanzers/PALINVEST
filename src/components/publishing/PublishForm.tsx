"use client";

import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { publishPost } from "@/lib/api/social";
import { fieldClass, PublishFormProps } from "@/types/GlobalTypes";
import { buildCaption } from "@/utils/globalUtils";
import { ImagePicker } from "./ImagePicker";




export function PublishForm({ accounts, listings, onPublished }: PublishFormProps) {

    const activeAccounts = accounts.filter( (a) => a.status === "active");
    const [images, setImages] = useState<string[]>([]);
    const [listingId, setListingId] = useState("");
    const [accountId, setAccountId] = useState(activeAccounts[0]?.id ?? "");
    const [caption, setCaption] = useState("");
    const [publishing, setPublishing] = useState(false);


    function onSelectListing(id: string) {

        setListingId(id);

        const listing = listings.find((l) => l.id === id);

        if (listing) {
            setCaption(buildCaption(listing));
            setImages(listing.imageUrls ?? []);
        } else {
            setCaption("");
            setImages([]);
        }
    }


    async function onPublish() {
        setPublishing(true);

        try {
            const res = await publishPost({ listingId, accountId, caption, imageUrls: images });

            if (!res.ok)  return toast.error(res.error);


            toast.success("Posted to Facebook.");

            setCaption("");
            setListingId("");
            setImages([]);
            onPublished();

        } catch {

            toast.error("Something went wrong while publishing.");

        } finally {

            setPublishing(false);

        }
    }

    const canPublish = !!listingId && !!accountId && caption.trim().length > 0 && !publishing;

    return (

        <section className="rounded-xl border bg-card p-5">

            <h2 className="text-lg font-semibold">
                Publish a listing
            </h2>

            {activeAccounts.length === 0 ? (

                <p className="mt-4 text-sm text-muted-foreground">
                    Connect a Page above to enable publishing.
                </p>

            ) : listings.length === 0 ? (

                <p className="mt-4 text-sm text-muted-foreground">
                    You have no listings yet.{" "}
                    <Link
                        href="/dashboard/listings"
                        className="font-medium text-(--electric) hover:underline"
                    >
                        Create one first
                    </Link>
                    .
                </p>

            ) : (

                <div className="mt-4 space-y-4">

                    <div className="grid gap-4 sm:grid-cols-2">

                        <label className="space-y-1.5 text-sm font-medium">

                            Listing

                            <select
                                className={cn(fieldClass, "h-11")}
                                value={listingId}
                                onChange={(e) => onSelectListing(e.target.value)}
                            >

                                <option value="">Select a listing…</option>

                                {listings.map((l) => (
                                    <option key={l.id} value={l.id}>
                                        {l.code ? `${l.code} · ` : ""}
                                        {l.title ?? "Untitled"}
                                    </option>
                                ))}

                            </select>

                        </label>

                        <label className="space-y-1.5 text-sm font-medium">

                            Post to

                            <select
                                className={cn(fieldClass, "h-11")}
                                value={accountId}
                                onChange={(e) => setAccountId(e.target.value)}
                            >

                                {activeAccounts.map((a) => (
                                    <option key={a.id} value={a.id}>
                                        {a.name ?? "Facebook Page"}
                                    </option>
                                ))}

                            </select>

                        </label>

                    </div>

                    <label className="block space-y-1.5 text-sm font-medium">

                        Caption

                        <textarea
                            className={cn(fieldClass, "min-h-36 py-2.5")}
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            maxLength={5000}
                            placeholder="Write or edit the post before publishing…"
                        />

                        <span className="block text-right text-xs font-normal text-muted-foreground">
                            {caption.length}/5000
                        </span>

                    </label>

                    <ImagePicker 
                        images={images}
                        onChange={setImages}
                        listingImages = { listings.find((l) => l.id === listingId)?.imageUrls ?? []}
                        disabled={publishing}
                    />


                    <Button
                        onClick={onPublish}
                        disabled={!canPublish}
                        className="h-11"
                    >
                        {publishing
                            ? <Loader2 className="animate-spin" />
                            : <Send />
                        }

                        {publishing ? "Publishing…" : "Publish now"}

                    </Button>

                </div>

            )}

        </section>

    );
}