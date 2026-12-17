"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ImagePlus, Loader2, Star, X } from "lucide-react";
import { IMAGE_TYPES, MAX_LISTING_IMAGES } from "@/config/listingOptions";
import { prepareImage } from "@/lib/listing/uploadImages";
import { deleteListingImage, setCoverImage, uploadListingImage } from "@/app/api/listings/listings";
import { useConfirm } from "../ui/useConfirm";

type Props = { listingId: string; photos: { id: string; url: string }[] };

export function ListingPhotos({ listingId, photos }: Props) {

  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const { confirm, confirmDialog } = useConfirm();

  async function run(label: string, task: () => Promise<void>) {
    setBusy(label);
    try {
      await task();
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setBusy(null);
    }
  }

  async function add(files: FileList | null) {
    if (!files || files.length === 0) return;

    const room = MAX_LISTING_IMAGES - photos.length;
    if (files.length > room) toast.error(`A listing can have up to ${MAX_LISTING_IMAGES} photos.`);
    const picked = Array.from(files).slice(0, Math.max(room, 0));

    await run("Uploading…", async () => {
      for (let i = 0; i < picked.length; i++) {
        const file = picked[i];
        setBusy(`Uploading ${i + 1}/${picked.length}…`);

        if (!(IMAGE_TYPES as readonly string[]).includes(file.type)) {
          toast.error(`${file.name}: use a JPG, PNG or WebP image.`);
          continue;
        }

        try {
          const res = await uploadListingImage(listingId, await prepareImage(file));
          if (!res.ok) toast.error(`${file.name}: ${res.error}`);
        } catch {
          toast.error(`${file.name}: upload failed.`);
        }
      }
    });

    if (input.current) input.current.value = "";
  }

  async function remove(imageId: string) {

    const sure = await confirm({
      title: "Remove this photo?",
      description: "It is deleted from the listing right away.",
      confirmLabel: "Remove photo",
      destructive: true,
    })
    if (!sure) return;
    

    await run("Removing…", async () => {
      const res = await deleteListingImage(listingId, imageId);
      if (!res.ok) toast.error(res.error);
    });
  }

  async function makeCover(imageId: string) {
    await run("Updating…", async () => {
      const res = await setCoverImage(listingId, imageId);
      if (!res.ok) toast.error(res.error);
    });
  }

  const full = photos.length >= MAX_LISTING_IMAGES;
  const disabled = busy !== null;

  const overlayButton =
    "flex size-6 items-center justify-center rounded-full bg-background/90 shadow-sm transition-colors hover:bg-background disabled:opacity-60";

  return (
    <section className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Photos</h2>
        <p className="text-xs text-muted-foreground">
          {photos.length}/{MAX_LISTING_IMAGES}
        </p>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">
        Photo changes are saved right away. The first photo is the cover.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {photos.map((photo, index) => (
          <div key={photo.id} className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
            <Image src={photo.url} alt="" fill sizes="120px" unoptimized className="object-cover" />

            {index === 0 ? (
              <span className="absolute bottom-1 left-1 rounded bg-background/90 px-1.5 py-0.5 text-[10px] font-medium">
                Cover
              </span>
            ) : (
              <button
                type="button"
                aria-label="Make cover photo"
                title="Make cover photo"
                disabled={disabled}
                onClick={() => makeCover(photo.id)}
                className={`${overlayButton} absolute bottom-1 left-1`}
              >
                <Star className="size-3.5" />
              </button>
            )}

            <button
              type="button"
              aria-label="Remove photo"
              disabled={disabled}
              onClick={() => remove(photo.id)}
              className={`${overlayButton} absolute right-1 top-1`}
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}

        {!full && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => input.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground disabled:opacity-60"
          >
            {busy ? <Loader2 className="size-5 animate-spin" /> : <ImagePlus className="size-5" />}
            {busy ?? "Add photos"}
          </button>
        )}
      </div>

      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(e) => add(e.target.files)} />

      { confirmDialog }
    </section>
  );
}