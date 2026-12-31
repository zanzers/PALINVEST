"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

export function CatalogSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (query.trim()) {
      params.set("q", query.trim());
    } else {
      params.delete("q");
    }

    const search = params.toString();

    router.push(search ? `${pathname}?${search}` : pathname);
  }

  return (
    <section className="pb-6">
      <form
        onSubmit={handleSearch}
        className="flex h-12 items-center gap-3 rounded-xl border border-[#E8E6DF] bg-white px-3 shadow-sm"
      >
        <Search className="size-5 shrink-0 text-[#92958D]" />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search location, property or agent"
          className="min-w-0 flex-1 bg-transparent text-sm text-[#263D32] outline-none placeholder:text-[#A3A59E]"
          aria-label="Search properties"
        />

        <button
          type="submit"
          aria-label="Search"
          className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#263D32] text-white"
        >
          <SlidersHorizontal className="size-4" />
        </button>
      </form>
    </section>
  );
}