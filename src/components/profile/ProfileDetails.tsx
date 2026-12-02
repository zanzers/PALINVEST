"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, Phone, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fieldClass, type ProfileData } from "@/types/GlobalTypes";
import { SOCIAL_IDS, SOCIALS, type SocialLink } from "@/config/socialConfig";

const label = "block space-y-1.5 text-xs font-medium text-muted-foreground";

type Props = {
  profile: ProfileData;
  editing: boolean;
  onEditingChange: (value: boolean) => void;
};

export function ProfileDetails({ profile, editing, onEditingChange }: Props) {
  if (editing) return <EditForm profile={profile} onDone={() => onEditingChange(false)} />;

  return (
    <section className="mt-10">
      <h2 className="text-sm font-medium text-muted-foreground">Details</h2>

      <div className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
        <div className="px-4 py-4">
          <p className="text-xs font-medium text-muted-foreground">Contact info</p>
          <dl className="mt-3 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <dd className="truncate">{profile.email}</dd>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-muted-foreground" />
              <dd className={cn(!profile.phone && "text-muted-foreground")}>{profile.phone ?? "No phone added"}</dd>
            </div>
          </dl>
        </div>

        {profile.bio && (
          <div className="px-4 py-4">
            <p className="text-xs font-medium text-muted-foreground">About</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
          </div>
        )}
      </div>
    </section>
  );
}


function EditForm({ profile, onDone }: { profile: ProfileData; onDone: () => void }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState(profile.fullName);
  const [headline, setHeadline] = useState(profile.headline ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [bio, setBio] = useState(profile.bio ?? "");
  const [socials, setSocials] = useState<SocialLink[]>(profile.socials);

  function updateLink(i: number, patch: Partial<SocialLink>) {
    setSocials((list) => list.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  }

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          headline,
          phone,
          bio,
          socials: socials.filter((s) => s.value.trim()),
        }),
      });
      const json = await res.json();
      if (!json.ok) return toast.error(json.error ?? "Could not save.");
      toast.success("Profile saved.");
      onDone();
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-10 space-y-5 rounded-2xl bg-muted/40 p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Full name
          <input className={cn(fieldClass, "h-10 text-foreground")} value={fullName} maxLength={100} onChange={(e) => setFullName(e.target.value)} disabled={saving} />
        </label>
        <label className={label}>
          Organization / headline (separate lines with a comma)
          <input className={cn(fieldClass, "h-10 text-foreground")} value={headline} maxLength={150} onChange={(e) => setHeadline(e.target.value)} disabled={saving} />
        </label>
        <label className={label}>
          Email
          <input className={cn(fieldClass, "h-10 text-foreground")} value={profile.email} readOnly disabled />
        </label>
        <label className={label}>
          Phone
          <input className={cn(fieldClass, "h-10 text-foreground")} value={phone} maxLength={25} placeholder="+63 917 123 4567" onChange={(e) => setPhone(e.target.value)} disabled={saving} />
        </label>
      </div>

      <label className={label}>
        Bio
        <textarea className={cn(fieldClass, "min-h-24 py-2.5 text-foreground")} value={bio} maxLength={500} onChange={(e) => setBio(e.target.value)} disabled={saving} />
      </label>

      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground">Links</p>
        {socials.map((l, i) => (
          <div key={i} className="flex gap-2">
            <select
              className={cn(fieldClass, "h-10 w-32 shrink-0 text-foreground")}
              value={l.platform}
              onChange={(e) => updateLink(i, { platform: e.target.value as SocialLink["platform"] })}
              disabled={saving}
            >
              {SOCIAL_IDS.map((id) => (
                <option key={id} value={id}>{SOCIALS[id].label}</option>
              ))}
            </select>
            <input
              className={cn(fieldClass, "h-10 text-foreground")}
              value={l.value}
              placeholder={SOCIALS[l.platform].placeholder}
              onChange={(e) => updateLink(i, { value: e.target.value })}
              disabled={saving}
            />
            <Button type="button" size="icon" variant="ghost" aria-label="Remove link" onClick={() => setSocials((list) => list.filter((_, idx) => idx !== i))} disabled={saving}>
              <X />
            </Button>
          </div>
        ))}
        {socials.length < 12 && (
          <Button type="button" variant="ghost" size="sm" onClick={() => setSocials((list) => [...list, { platform: "facebook", value: "" }])} disabled={saving}>
            <Plus /> Add link
          </Button>
        )}
      </div>

      <div className="flex gap-2">
        <Button onClick={save} disabled={saving || fullName.trim().length === 0}>
          {saving ? "Saving…" : "Save"}
        </Button>
        <Button variant="ghost" onClick={onDone} disabled={saving}>Cancel</Button>
      </div>
    </div>
  );
}