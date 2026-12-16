"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { propertyHref } from "@/config/listingOptions";
import { toFieldErrors, listingPayload } from "@/lib/listing/draft";
import { listingSchema, listingUpdateSchema } from "@/schema/listingSchema";
import { EMPTY_DRAFT, type FieldErrors, type ListingDraft, type PickedImage, type SetField } from "@/types/ListingTypes";
import { InformationSection } from "./InformationSection";
import { LocationSection } from "./LocationSection";
import { SpecificationSection } from "./SpecificationSection";
import { createListingRequest, updateListingRequest, uploadListingImage } from "@/app/api/listings/listings";

type Created = { id: string; failed: PickedImage[] };

/** Uploads one photo at a time so their order is kept. Returns the ones that failed. */
async function uploadAll(
  listingId: string,
  items: PickedImage[],
  onProgress: (done: number, total: number) => void,
): Promise<PickedImage[]> {
  const failed: PickedImage[] = [];

  for (let i = 0; i < items.length; i++) {
    onProgress(i + 1, items.length);
    try {
      const res = await uploadListingImage(listingId, items[i].file);
      if (!res.ok) failed.push(items[i]);
    } catch {
      failed.push(items[i]);
    }
  }
  return failed;
}

/** Pass `edit` to fill the form with an existing listing and save changes to it. */
type Props = { edit?: { listingId: string; initial: ListingDraft } };

export function ListingForm({ edit }: Props) {
  const router = useRouter();
  const [draft, setDraft] = useState<ListingDraft>(edit?.initial ?? EMPTY_DRAFT);
  const [images, setImages] = useState<PickedImage[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<string | null>(null);
  const [created, setCreated] = useState<Created | null>(null);

  const busy = status !== null;

  const set: SetField = (key, value) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const payload = listingPayload(draft);

    // ---- edit ----
    if (edit) {
      const parsed = listingUpdateSchema.safeParse(payload);
      if (!parsed.success) {
        setErrors(toFieldErrors(parsed.error.issues));
        toast.error("Please fix the highlighted fields.");
        return;
      }

      setStatus("Saving…");
      try {
        const res = await updateListingRequest(edit.listingId, parsed.data);
        if (!res.ok) return toast.error(res.error);

        toast.success("Changes saved.");
        router.push(propertyHref(edit.listingId));
        router.refresh();
      } catch {
        toast.error("Something went wrong.");
      } finally {
        setStatus(null);
      }
      return;
    }

    // ---- create ----
    const parsed = listingSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error.issues));
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setStatus("Creating…");
    try {
      const res = await createListingRequest(parsed.data);
      if (!res.ok) return toast.error(res.error);

      const failed = await uploadAll(res.id, images, (done, total) => setStatus(`Uploading photos ${done}/${total}…`));

      setCreated({ id: res.id, failed });
      setDraft(EMPTY_DRAFT);
      setImages([]);
      setErrors({});
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setStatus(null);
    }
  }

  async function retry() {
    if (!created) return;

    setStatus("Uploading photos…");
    try {
      const failed = await uploadAll(created.id, created.failed, (done, total) =>
        setStatus(`Uploading photos ${done}/${total}…`),
      );
      setCreated({ id: created.id, failed });
    } finally {
      setStatus(null);
    }
  }

  if (created) {
    return (
      <section className="rounded-2xl border bg-card p-6 text-center">
        <h2 className="text-lg font-semibold">Listing created</h2>

        {created.failed.length > 0 ? (
          <div className="mt-2 space-y-3">
            <p className="text-sm text-muted-foreground">
              {created.failed.length} {created.failed.length === 1 ? "photo" : "photos"} didn&apos;t upload.
            </p>
            <Button variant="outline" size="sm" onClick={retry} disabled={busy}>
              {busy ? status : "Retry upload"}
            </Button>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">You can view it now, or schedule it from the Publishing page.</p>
        )}

        <div className="mt-5 flex justify-center gap-2">
          <Button variant="outline" onClick={() => setCreated(null)} disabled={busy}>
            Add another
          </Button>
          <Link
            href={propertyHref(created.id)}
            className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            View listing
          </Link>
        </div>
      </section>
    );
  }

  const shared = { draft, set, errors, disabled: busy };

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
 

      {edit ? (
        <InformationSection {...shared} showStatus />
      ) : (
        <InformationSection {...shared} images={images} onImagesChange={setImages} />
      )}
      <SpecificationSection {...shared} />
      <LocationSection {...shared} />

      <div className="flex gap-2 pt-2 sm:justify-end">
        <Link
          href={edit ? propertyHref(edit.listingId) : "/dashboard"}
          className="inline-flex h-9 flex-1 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors hover:bg-muted sm:flex-none"
        >
          Cancel
        </Link>
        <Button type="submit" disabled={busy} className="flex-1 sm:flex-none">
          {status ?? (edit ? "Save changes" : "Create")}
        </Button>
      </div>
    </form>
  );
}