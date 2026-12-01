import { MAX_POST_IMAGES } from "@/config/publishing";
import { isAllowedImageUrl } from "@/lib/image-urls/image-urls";
import { z } from "zod";

export const publishSchema = z.object({
  listingId: z.string().uuid(),
  accountId: z.string().uuid(),
  caption: z.string().trim().min(1).max(5000),
  imageUrls: z
    .array(z.string().url())
    .max(MAX_POST_IMAGES)
    .refine((urls) => urls.every(isAllowedImageUrl), "Images must be upload through the app.")
});