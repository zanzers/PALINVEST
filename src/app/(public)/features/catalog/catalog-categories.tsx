"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "../features.type/features.type";




export function CatalogCategories() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleCategory(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    params.set("purpose", value);

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <section className="pb-7">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-bold text-[#263D32]">
          Explore Properties
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {CATEGORIES.map(({ label, value, icon: Icon }) => {
          const active = searchParams.get("purpose") === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => handleCategory(value)}
              className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border transition ${
                active
                  ? "border-[#263D32] bg-[#263D32] text-white"
                  : "border-[#E8E6DF] bg-white text-[#263D32] hover:border-[#263D32]"
              }`}
            >
              <Icon className="size-5" strokeWidth={1.8} />

              <span className="text-xs font-semibold">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}