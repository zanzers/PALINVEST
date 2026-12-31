import { CatalogHeader_Props } from "../features.type/features.type";



export function CatalogHeader({}: CatalogHeader_Props) {
  return (
    <header className="flex h-14 items-center justify-between">
      <h1 className="text-xl font-bold tracking-tight text-[#263D32]">
        PAL<span className="text-[#A58B55]">INVEST</span>
      </h1>

      {/* Theme toggle will go here */}
    </header>
  );
}