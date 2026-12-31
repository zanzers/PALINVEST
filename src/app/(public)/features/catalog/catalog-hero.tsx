import Image from "next/image";
import { CatalogHero_Props } from "../features.type/features.type";


export function CatalogHero({ agentName, agentImage }: CatalogHero_Props) {

  const greeting = "Good Morning, Boss!"

  return (
    <section id="home" className="py-7">
      <div className="flex items-start gap-3">
        {/* Agent Profile */}
        {agentImage ? (
          <Image
            src={agentImage}
            alt={agentName}
            width={32}
            height={32}
            unoptimized
            className="size-18 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="grid size-13 shrink-0 place-items-center rounded-full bg-[#263D32] text-lg font-semibold text-white">
            {agentName.charAt(0).toUpperCase()}
          </div>
        )}

        {/* Welcome Message */}
        <div className="min-w-0">
          <h2 className="text-[14px] font-bold text-[#263D32]">
            {greeting}
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-[#777A72]">
            Discover your next investment.
          </p>
        </div>
      </div>
    </section>
  );
}