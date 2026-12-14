"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ImagePlus, Loader2, X } from "lucide-react";
import { IMAGE_TYPES, MAX_LISTING_IMAGES } from "@/config/listingOptions";
import type { ImageProps, PickedImage } from "@/types/ListingTypes";
import { prepareImage } from "@/lib/listing/uploadImages";



export function ImagePicker({ items, onChange, disabled }: ImageProps) {
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef(items);
  const [preparing, setPreparing] = useState(false);

  useEffect(() => {
    latest.current = items;
  });

  // free the preview URLs when the picker goes away
  useEffect(() => {
    return () => latest.current.forEach((i) => URL.revokeObjectURL(i.url));
  }, []);

  async function add(files: FileList | null) {
    if (!files || files.length === 0) return;

    const room = MAX_LISTING_IMAGES - items.length;
    if (files.length > room) toast.error(`You can add up to ${MAX_LISTING_IMAGES} photos.`);

    setPreparing(true);
    try {
      const next: PickedImage[] = [];
      for (const file of Array.from(files).slice(0, Math.max(room, 0))) {
        if (!(IMAGE_TYPES as readonly string[]).includes(file.type)) {
          toast.error(`${file.name}: use a JPG, PNG or WebP image.`);
          continue;
        }
        try {
          const prepared = await prepareImage(file);
          next.push({ id: crypto.randomUUID(), file: prepared, url: URL.createObjectURL(prepared) });
        } catch {
          toast.error(`${file.name}: could not read this image.`);
        }
      }
      if (next.length > 0) onChange([...items, ...next]);
    } finally {
      setPreparing(false);
      if (input.current) input.current.value = "";
    }
  }

  function remove(id: string) {
    const target = items.find((i) => i.id === id);
    if (target) URL.revokeObjectURL(target.url);
    onChange(items.filter((i) => i.id !== id));
  }

  const full = items.length >= MAX_LISTING_IMAGES;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground">Upload images (optional)</p>
        <p className="text-xs text-muted-foreground">
          {items.length}/{MAX_LISTING_IMAGES}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {items.map((item, index) => (
          <div key={item.id} className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
            <Image src={item.url} alt="" fill sizes="120px" unoptimized className="object-cover" />

            {index === 0 && (
              <span className="absolute bottom-1 left-1 rounded bg-background/90 px-1.5 py-0.5 text-[10px] font-medium">
                Cover
              </span>
            )}

            <button
              type="button"
              aria-label="Remove photo"
              disabled={disabled}
              onClick={() => remove(item.id)}
              className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-background/90 shadow-sm transition-colors hover:bg-background disabled:opacity-60"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}

        {!full && (
          <button
            type="button"
            disabled={disabled || preparing}
            onClick={() => input.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground disabled:opacity-60"
          >
            {preparing ? <Loader2 className="size-5 animate-spin" /> : <ImagePlus className="size-5" />}
            {preparing ? "Preparing…" : "Add photos"}
          </button>
        )}
      </div>

      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        onChange={(e) => add(e.target.files)}
      />

      <p className="text-[11px] text-muted-foreground">The first photo is the cover. Photos are resized automatically.</p>
    </div>
  );
}