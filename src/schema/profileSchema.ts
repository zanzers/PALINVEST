import { isValidSocial, SOCIAL_IDS, SOCIALS } from "@/config/socialConfig";
import { z } from "zod";

const socialLinkSchema = z
  .object({
    platform: z.enum(SOCIAL_IDS),
    value: z.string().trim().min(1).max(200),
  })
  .superRefine((l, ctx) => {
    if (!isValidSocial(l)) {
      ctx.addIssue({ code: "custom", path: ["value"], message: `Enter a valid ${SOCIALS[l.platform].label} link.` });
    }
  });

const optionalText = (max: number) => z.string().trim().max(max).transform((v) => v || null);

export const profileSchema = z.object({
  fullName: z.string().trim().min(1, "Name is required.").max(100),
  headline: optionalText(150),
  phone: z
    .string()
    .trim()
    .max(25)
    .regex(/^(\+?[\d\s()-]{6,25})?$/, "Enter a valid phone number.")
    .transform((v) => v || null),
  bio: optionalText(500),
  socials: z.array(socialLinkSchema).max(12),
});