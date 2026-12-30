import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CatalogGreeting } from "../../features/components/catalog-greeting";
import { getUnits } from "../../features/catalog/queries";


type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    purpose?: string;
    q?: string;
    location?: string;
    budget?: string;
  }>;
};

export default async function CatalogPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { purpose, q, location, budget } = await searchParams;

  const supabase = await createClient();
  const { data: agent } = await supabase
    .from("public_agents")
    .select("full_name, avatar_url")
    .eq("id", slug)
    .maybeSingle();

  if (!agent) notFound();

  const units = await getUnits(slug);

  if (!purpose && !q) {
    return (
      <CatalogGreeting
        agentName={agent.full_name}
        agentImage={agent.avatar_url}
        places={units.map(({ type, city }) => ({ type, city }))}
      />
    );
  }

  const results = units
    .filter(
      (u) =>
        (!purpose || purpose === "all" || u.type === purpose) &&
        (!location || location === "any" || u.city === location) &&
        (!budget || budget === "any" || (u.price !== null && u.price <= Number(budget))),
    )
    .slice(0, 12);

  return (
    <main className="mx-auto max-w-md space-y-3 px-4 py-6">
      {results.length === 0 && <p>No matching listings yet, Boss.</p>}
      {results.map((u) => (
        <div key={u.id} className="rounded-2xl border p-4">
          <p className="font-semibold">{u.title}</p>
          <p className="text-sm">{[u.unitType, u.city].filter(Boolean).join(", ")}</p>
          {u.price !== null && <p>₱{Number(u.price).toLocaleString("en-PH")}</p>}
        </div>
      ))}
    </main>
  );
}