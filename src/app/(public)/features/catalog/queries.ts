import "server-only";
import { createClient } from "@supabase/supabase-js";

export async function getUnits(agentId: string) {
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } },
  );

  // This key skips row security, so both .eq() filters are essential.
  const { data, error } = await supabase
    .from("listings")
    .select("id, title, property_details(id, listing_type, unit_type, price, locations(city))")
    .eq("created_by", agentId)
    .eq("status", "active");

  if (error) throw new Error(error.message);

  return data.flatMap((listing) =>
    listing.property_details.map((unit) => ({
      id: unit.id,
      title: listing.title,
      type: unit.listing_type,
      unitType: unit.unit_type,
      price: unit.price,
      city: [unit.locations].flat()[0]?.city?.trim() || null,
    })),
  );
}