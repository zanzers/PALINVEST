import type { ComponentType } from "react";
import { Globe } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTelegram, FaTiktok, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";

export const SOCIAL_IDS = [ "facebook", "instagram", "whatsapp", "telegram", "youtube", "tiktok", "x", "linkedin", "website" ] as const;

export type SocialPlatform = (typeof SOCIAL_IDS)[number];
export type SocialLink = { platform: SocialPlatform; value: string };

type Meta = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  hosts: string[];
  placeholder: string;
};

export const SOCIALS: Record<SocialPlatform, Meta> = {
  facebook: { label: "Facebook", icon: FaFacebook, hosts: ["facebook.com", "fb.com"], placeholder: "https://facebook.com/yourpage" },
  instagram: { label: "Instagram", icon: FaInstagram, hosts: ["instagram.com"], placeholder: "https://instagram.com/yourname" },
  whatsapp: { label: "WhatsApp", icon: FaWhatsapp, hosts: [], placeholder: "+63 917 123 4567" },
  telegram: { label: "Telegram", icon: FaTelegram, hosts: ["t.me"], placeholder: "@username" },
  youtube: { label: "YouTube", icon: FaYoutube, hosts: ["youtube.com", "youtu.be"], placeholder: "https://youtube.com/@channel" },
  tiktok: { label: "TikTok", icon: FaTiktok, hosts: ["tiktok.com"], placeholder: "https://tiktok.com/@username" },
  x: { label: "X", icon: FaXTwitter, hosts: ["x.com", "twitter.com"], placeholder: "https://x.com/username" },
  linkedin: { label: "LinkedIn", icon: FaLinkedin, hosts: ["linkedin.com"], placeholder: "https://linkedin.com/in/name" },
  website: { label: "Website", icon: Globe, hosts: [], placeholder: "https://yourwebsite.com" },
};

/** Safe to store and render as a link. Blocks javascript: and other non-https schemes. */
export function isValidSocial({ platform, value }: SocialLink): boolean {
  if (platform === "whatsapp") return /^\+?[\d\s-]{7,20}$/.test(value);
  if (platform === "telegram" && /^@[A-Za-z0-9_]{5,32}$/.test(value)) return true;
  try {
    const u = new URL(value);
    if (u.protocol !== "https:") return false;
    const { hosts } = SOCIALS[platform];
    return hosts.length === 0 || hosts.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

export function socialHref({ platform, value }: SocialLink): string | null {
  if (platform === "whatsapp") {
    const digits = value.replace(/\D/g, "");
    return digits ? `https://wa.me/${digits}` : null;
  }
  if (platform === "telegram" && value.startsWith("@")) return `https://t.me/${value.slice(1)}`;
  return value.startsWith("https://") ? value : null;
}