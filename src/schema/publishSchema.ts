import { MAX_POST_IMAGES, MAX_POSTS_PER_WINDOW, WINDOW_STARTS, WINDOWS } from "@/config/publishing";
import { isAllowedImageUrl } from "@/lib/image-urls/image-urls";
import { z } from "zod";

export const imageUrlsSchema = z
  .array(z.string().url())
  .max(MAX_POST_IMAGES)
  .refine((urls) => urls.every(isAllowedImageUrl), "Images must be uploaded through the app.")
  .default([]);

export const publishNowSchema = z.object({
  listingId: z.string().uuid(),
  accountId: z.string().uuid(),
  caption: z.string().trim().min(1).max(5000),
  imageUrls: imageUrlsSchema,
});

export const scheduleSchema = publishNowSchema.extend({
  days: z.array(z.number().int().min(0).max(6)).min(1).max(7),
  windows: z
    .array(z.number().int())
    .min(1)
    .max(WINDOWS.length)
    .refine((ws) => ws.every((w) => WINDOW_STARTS.includes(w)), "Invalid time window."),
  postsPerWindow: z.number().int().min(1).max(MAX_POSTS_PER_WINDOW),
  endsOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date.").nullable().default(null),
});

export const createScheduleSchema = z.object({
  accountId: z.string().uuid(),
  listingId: z.string().uuid(),
  caption: z.string().min(1).max(5000),
  imageUrls: z.array(z.string().url()).max(10).default([]),
  days: z.array(z.number().int().min(0).max(6)).min(1, "Pick at least one day."),
  windows: z.array(z.number().int().min(0).max(23)).min(1, "Pick at least one time window."),
  postsPerWindow: z.number().int().min(1).max(5),
  endsOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
});



export const scheduleEditSchema = scheduleSchema.pick({
  caption: true,
  days: true,
  windows: true,
  postsPerWindow: true,
  endsOn: true,
});