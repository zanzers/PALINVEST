"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Camera, ExternalLink, Loader2, Pencil, } from "lucide-react";
import { SOCIALS, socialHref } from "@/config/socialConfig";
import type { ProfileData } from "@/types/GlobalTypes";
import Image from "next/image";

const BLEED = "-mx-4 -mt-4 md:-mx-6 md:-mt-6 lg:-mx-8 lg:-mt-8";

type Props = {
  profile: ProfileData;
  role: string | null;
  catalogHref: string;
  onEditProfile: () => void;
};

export function ProfileHeader({ profile, role, catalogHref, onEditProfile }: Props) {
  const router = useRouter();
  const bannerInput = useRef<HTMLInputElement>(null);
  const avatarInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState<"avatar" | "cover" | null>(null);

  const { fullName: name, avatarUrl, bannerUrl } = profile;

  async function upload(kind: "avatar" | "cover", file: File | undefined) {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return toast.error("Image must be under 4 MB.");

    setUploading(kind);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("kind", kind);
      const res = await fetch("/api/profile/media", { method: "POST", body });
      const json = await res.json();
      if (!json.ok) return toast.error(json.error ?? "Upload failed.");
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setUploading(null);
    }
  }

  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?";

  const iconButton = "flex items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm backdrop-blur transition hover:bg-background disabled:opacity-60";

  const headlineLines = profile.headline ? profile.headline.split(",").map((s) => s.trim()).filter(Boolean) : [];

  return (
    <div>
      {/* Banner */}
      <div
        className={`relative h-42 overflow-hidden rounded-b-lg bg-linear-to-br from-muted to-muted/30 sm:h-90 ${BLEED}`}
      >
        {bannerUrl && <Image src={bannerUrl} alt="" fill priority sizes="100vw" className="absolute inset-0 h-full w-full object-fit" />}

        <button
          type="button"
          aria-label="Change banner"
          onClick={() => bannerInput.current?.click()}
          disabled={uploading !== null}
          className={`${iconButton} absolute right-4 bottom-4 size-9`}
        >
          {uploading === "cover" ? <Loader2 className="size-4 animate-spin" /> : <Camera className="size-4" />}
        </button>
        <input
          ref={bannerInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={(e) => { upload("cover", e.target.files?.[0]); e.target.value = ""; }}
        />
      </div>

      {/* Identity row */}
      <div className="mx-auto max-w-3xl">
        <div className="flex items-start gap-4">
          {/* Avatar overlaps the banner's bottom-left */}
          <div className="relative -mt-12 shrink-0 sm:-mt-16">
            <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-full bg-muted text-2xl font-medium text-muted-foreground ring-4 ring-background sm:size-34">
              {avatarUrl ? <Image src={avatarUrl} fill sizes="(max-width: 640px) 96px, 126px" alt={name} className="h-full w-full object-cover" /> : initials}
            </div>

            <button
              type="button"
              aria-label="Change photo"
              onClick={() => avatarInput.current?.click()}
              disabled={uploading !== null}
              className={`${iconButton} absolute right-0 bottom-0 size-8 border`}
            >
              {uploading === "avatar" ? <Loader2 className="size-3.5 animate-spin" /> : <Camera className="size-3.5" />}
            </button>
            <input
              ref={avatarInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              hidden
              onChange={(e) => { upload("avatar", e.target.files?.[0]); e.target.value = ""; }}
            />
          </div>

          {/* Name, headline, socials */}
          <div className="min-w-0 flex-1 space-y-1.5 pt-3">
            <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">{name || "Your name"}</h1>

            {role && (
              <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70">{role}</p>
            )}

            {headlineLines.length > 0 && (
              <div className="space-y-0.5 text-sm text-muted-foreground">
                {headlineLines.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1.5">
              {profile.socials.map((l, i) => {
                const href = socialHref(l);
                const Icon = SOCIALS[l.platform].icon;
                return href ? (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={SOCIALS[l.platform].label}
                    className="flex size-8 items-center justify-center rounded-full bg-muted/60 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                ) : null;
              })}

            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2 pt-3">
            <Link
              href={catalogHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View catalog"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-3 text-sm font-medium text-background transition hover:bg-foreground/90 sm:px-4"
            >
              <ExternalLink className="size-4" />
              <span className="hidden sm:inline">View catalog</span>
            </Link>

            <button
              type="button"
              onClick={onEditProfile}
              aria-label="Edit profile"
              className="inline-flex h-9 items-center gap-2 rounded-full border px-3 text-sm font-medium transition hover:bg-muted sm:px-4"
            >
              <Pencil className="size-4" />
              <span className="hidden sm:inline">Edit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}