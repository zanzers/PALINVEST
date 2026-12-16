import { z } from "zod";
import { LISTING_TYPE_VALUES, MAX_AMENITIES, PROPERTY_TYPES } from "@/config/listingOptions";



const area = z.number().positive("0").max(10_000_000).nullable();
const count = z.number().int("0").min(0, "Can't be negative").max(50, "That seems too high.").nullable();


const fields = { propertyType: z
    .string()
    .refine((v) => (PROPERTY_TYPES as readonly string[]).includes(v), "Choose a property type."),
  listingType: z
    .string()
    .refine((v) => (LISTING_TYPE_VALUES as readonly string[]).includes(v), "Choose a listing type."),
  title: z.string().trim().min(3, "Add a title (at least 3 characters).").max(150),
  price: z.number().positive("Enter a price greater than zero.").max(100_000_000_000),
  description: z.string().trim().max(5000),
  bedrooms: count,
  bathrooms: count,
  lotArea: area,
  floorArea: area,
  furnished: z.boolean(),
  amenities: z.array(z.string().trim().min(1).max(40)).max(MAX_AMENITIES),
  address: z.string().trim().min(3, "Enter the address.").max(200),
  latitude: z.number().min(-90).max(90).nullable(),
  longitude: z.number().min(-180).max(180).nullable(),
};

const pinBothOrNeither = (v: { latitude: number | null; longitude: number | null }) =>
  (v.latitude === null) === (v.longitude === null);

const pinMessage = { message: "Drop the pin on the map again.", path: ["latitude"] };


export const listingSchema = z.object(fields).refine(pinBothOrNeither, pinMessage);

export const listingUpdateSchema = z
  .object({ ...fields, status: z.string().trim().min(1).max(30) })
  .refine(pinBothOrNeither, pinMessage);

export type ListingInput = z.infer<typeof listingSchema>;
export type ListingUpdateInput = z.infer<typeof listingUpdateSchema>;