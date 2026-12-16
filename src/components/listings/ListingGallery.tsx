"use client";

import { useState } from "react";
import Image from "next/image";
import { Home } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { images: { id: string; url: string }[]; title: string };

export function ListingGallery({ images, title }: Props) {
  const [index, setIndex] = useState(0);
  const current = images[Math.min(index, images.length - 1)];

  if (!current) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border bg-muted text-muted-foreground/40">
        <Home className="size-10" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border bg-muted">
        <Image
          src={current.url}
          alt={title}
          fill
          priority
          unoptimized
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((image, i) => (
            <button
              key={image.id}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-lg border bg-muted transition",
                i === index ? "ring-2 ring-(--electric)" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image src={image.url} alt="" fill unoptimized sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}