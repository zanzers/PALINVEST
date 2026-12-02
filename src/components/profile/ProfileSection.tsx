"use client";

import { useState } from "react";
import type { ProfileData } from "@/types/GlobalTypes";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileDetails } from "./ProfileDetails";

type Props = { profile: ProfileData; role: string | null; catalogHref: string };

export function ProfileSection({ profile, role, catalogHref }: Props) {
  const [editing, setEditing] = useState(false);

  return (
    <>
      <ProfileHeader
        profile={profile}
        role={role}
        catalogHref={catalogHref}
        onEditProfile={() => setEditing(true)}
      />

      <div className="mx-auto max-w-3xl">
        <ProfileDetails profile={profile} editing={editing} onEditingChange={setEditing} />
      </div>
    </>
  );
}