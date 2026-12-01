"use client";

import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Loader2, Send, CalendarClock } from "lucide-react";
import { cn } from "@/lib/utils";
import { publishPost, schedulePost } from "@/lib/api/social";
import { fieldClass, PublishFormProps } from "@/types/GlobalTypes";
import { buildCaption } from "@/utils/globalUtils";
import { ImagePicker } from "./ImagePicker";
import { SchedulePicker, EMPTY_RULE, chip, type ScheduleRule } from "./SchedulePicker";

export function PublishForm({ accounts, listings, onPublished }: PublishFormProps) {

    const activeAccounts = accounts.filter((a) => a.status === "active");
    const [images, setImages] = useState<string[]>([]);
    const [listingId, setListingId] = useState("");
    const [accountId, setAccountId] = useState(activeAccounts[0]?.id ?? "");
    const [caption, setCaption] = useState("");
    const [publishing, setPublishing] = useState(false);
    const [mode, setMode] = useState<"now" | "schedule">("now");
    const [rule, setRule] = useState<ScheduleRule>(EMPTY_RULE);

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

    function resetForm() {
        setCaption("");
        setListingId("");
        setImages([]);
        setRule(EMPTY_RULE);
        setMode("now");
    }

    async function onSubmit() {
        setPublishing(true);

        try {
            const base = { listingId, accountId, caption, imageUrls: images };

            const res =
                mode === "now"
                    ? await publishPost(base)
                    : await schedulePost({ ...base, ...rule });

            if (!res.ok) return toast.error(res.error);

            toast.success(mode === "now" ? "Posted to Facebook." : "Schedule saved.");

            resetForm();
            onPublished();
        } catch {
            toast.error(
                mode === "now"
                    ? "Something went wrong while publishing."
                    : "Something went wrong while saving the schedule.",
            );
        } finally {
            setPublishing(false);
        }
    }

    const hasContent = !!listingId && !!accountId && caption.trim().length > 0;
    const scheduleReady = rule.days.length > 0 && rule.windows.length > 0;
    const canSubmit = hasContent && !publishing && (mode === "now" || scheduleReady);

    return (
        <section className="rounded-xl border bg-card p-5">

            <h2 className="text-lg font-semibold">Publish a listing</h2>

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
                        listingImages={listings.find((l) => l.id === listingId)?.imageUrls ?? []}
                        disabled={publishing}
                    />

                    <div className="space-y-4 border-t pt-4">

                        <div className="flex gap-2">
                            <button
                                type="button"
                                aria-pressed={mode === "now"}
                                className={chip(mode === "now")}
                                onClick={() => setMode("now")}
                            >
                                Post now
                            </button>
                            <button
                                type="button"
                                aria-pressed={mode === "schedule"}
                                className={chip(mode === "schedule")}
                                onClick={() => setMode("schedule")}
                            >
                                Schedule
                            </button>
                        </div>

                        {mode === "schedule" && (
                            <SchedulePicker value={rule} onChange={setRule} />
                        )}

                    </div>

                    <Button onClick={onSubmit} disabled={!canSubmit} className="h-11">
                        {publishing ? (
                            <Loader2 className="animate-spin" />
                        ) : mode === "now" ? (
                            <Send />
                        ) : (
                            <CalendarClock />
                        )}

                        {publishing
                            ? mode === "now" ? "Publishing…" : "Saving…"
                            : mode === "now" ? "Publish now" : "Save schedule"}
                    </Button>

                </div>

            )}

        </section>
    );
}