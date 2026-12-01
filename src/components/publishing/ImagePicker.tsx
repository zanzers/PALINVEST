"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ImagePlus, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/api/social";
import { MAX_POST_IMAGES } from "@/config/publishing";
import { ImageProps } from "@/types/GlobalTypes";



export function ImagePicker({ images, onChange, listingImages, disabled }: ImageProps) {
    
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const remaining = MAX_POST_IMAGES - images.length;

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    if (files.length > remaining) toast.info(`Only ${MAX_POST_IMAGES} photos per post.`);

    setUploading(true);
    const added: string[] = [];
    for (const file of Array.from(files).slice(0, remaining)) {
      const res = await uploadImage(file);
      if (res.ok) added.push(res.url);
      else toast.error(`${file.name}: ${res.error}`);
    }
    setUploading(false);

    if (added.length) onChange([...images, ...added]);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          Photos <span className="font-normal text-muted-foreground">({images.length}/{MAX_POST_IMAGES})</span>
        </span>
        {listingImages.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled || uploading}
            onClick={() => onChange(listingImages.slice(0, MAX_POST_IMAGES))}
          >
            Use listing photos
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {images.map((url) => (
          <div key={url} className="relative h-24 w-24 overflow-hidden rounded-lg border">
            <Image src={url} alt="Post photo" fill unoptimized sizes="96px" className="object-cover" />
            <button
              type="button"
              aria-label="Remove photo"
              disabled={disabled}
              onClick={() => onChange(images.filter((u) => u !== url))}
              className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        {remaining > 0 && (
          <button
            type="button"
            disabled={disabled || uploading}
            onClick={() => inputRef.current?.click()}
            className="grid h-24 w-24 place-items-center rounded-lg border border-dashed text-muted-foreground transition-colors hover:border-(--electric) hover:text-(--electric) disabled:opacity-50"
          >
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        multiple
        className="hidden"
        onChange={(e) => onFiles(e.target.files)}
      />
    </div>
  );
}