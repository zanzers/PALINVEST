import { notFound } from "next/navigation";
import CatalogLayout from "../../features/catalog/catalog-layout";
import { CatalogHeader } from "../../features/catalog/catalog-header";
import { CatalogHero } from "../../features/catalog/catalog-hero";
import { CatalogSearch } from "../../features/catalog/catalog-search";
import { CatalogCategories } from "../../features/catalog/catalog-categories";
import { CatalogFeatured } from "../../features/catalog/catalog-featured";
import { CatalogPage_Props } from "../../features/features.type/features.type";
import { getAgentListings, getAgentProfile, getLatestAgentListings } from "../../queries";
import { CatalogDiscover } from "../../features/catalog/catalog-discover";
import { CatalogNearby } from "../../features/catalog/catalog-nearby";
import { CatalogAgent } from "../../features/catalog/catalog-agent";
import { CatalogFooter } from "../../features/catalog/catalog-footer";


export default async function CatalogPage({ params, }: CatalogPage_Props) {


  
  const { slug } = await params;
  // const { purpose, q, location, budget } = await searchParams;

  const agent = await getAgentProfile(slug);

  console.log("AGENT PROFILE:", agent);

  if(!agent) notFound();

  const units = await getAgentListings(slug);
  const latestProperties = await getLatestAgentListings(slug);
  const discoverIds = latestProperties.map((property) => property.id);

  // const results = units
  //   .filter(
  //     (u) =>
  //       (!purpose || purpose === "all" || u.type === purpose) &&
  //       (!location || location === "any" || u.city === location) &&
  //       (!budget ||
  //         budget === "any" ||
  //         (u.price !== null && u.price <= Number(budget))) &&
  //       (!q ||
  //         `${u.title} ${u.unitType ?? ""} ${u.city ?? ""}`
  //           .toLowerCase()
  //           .includes(q.toLowerCase())),
  //   )
  //   .slice(0, 12);

  return (
    <CatalogLayout>
      <CatalogHeader/>

      <CatalogHero agentName={agent.full_name} agentImage={agent.avatar_url} />

      <CatalogSearch />

      <CatalogCategories />

      <CatalogFeatured properties={units} />

      <CatalogNearby properties={units} excludeIds={discoverIds} />

      <CatalogDiscover properties={latestProperties} />

      <CatalogAgent agent={agent} />

      <CatalogFooter/>



      {/* Search results */}
      {/* {(purpose || q || location || budget) && (
        <section id="properties" className="pb-12">
          <h2 className="mb-5 text-xl font-semibold text-[#263D32]">
            Search Results
          </h2>

          {results.length === 0 ? (
            <p className="text-sm text-[#777A72]">
              No matching listings yet, Boss.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((unit) => (
                <article
                  key={unit.id}
                  className="rounded-2xl border border-[#E8E6DF] bg-white p-5"
                >
                  <h3 className="font-semibold text-[#263D32]">
                    {unit.title}
                  </h3>

                  <p className="mt-1 text-sm text-[#777A72]">
                    {[unit.unitType, unit.city].filter(Boolean).join(", ")}
                  </p>

                  {unit.price !== null && (
                    <p className="mt-3 font-semibold text-[#A58B55]">
                      ₱{Number(unit.price).toLocaleString("en-PH")}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )} */}
    </CatalogLayout>
  );
}