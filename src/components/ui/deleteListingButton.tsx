"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/types/config/dashboard-nav";
import { deleteListingRequest } from "@/app/api/listings/listings";

export function DeleteListingButton({ listingId, title }: { listingId: string; title: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onDelete() {
    const sure = window.confirm(
      `Delete "${title}"?\n\nIts photos and any scheduled posts are removed too. Posts already on Facebook stay there. This can't be undone.`,
    );
    if (!sure) return;

    setBusy(true);
    try {
      const res = await deleteListingRequest(listingId);
      if (!res.ok) return toast.error(res.error);

      toast.success("Listing deleted.");
      router.push(ROUTES.home);
      router.refresh();
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button variant="outline" onClick={onDelete} disabled={busy} className="text-red-600 hover:text-red-700">
      <Trash2 /> {busy ? "Deleting…" : "Delete"}
    </Button>
  );
}