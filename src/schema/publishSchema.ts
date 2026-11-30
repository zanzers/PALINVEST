import { z } from "zod";

export const publishSchema = z.object({
  listingId: z.string().uuid(),
  accountId: z.string().uuid(),
  caption: z.string().trim().min(1).max(5000),
  imageUrl: z.string().url().optional(),
});