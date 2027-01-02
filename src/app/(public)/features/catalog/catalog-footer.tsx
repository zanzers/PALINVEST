import Link from "next/link";

export function CatalogFooter() {
  return (
    <footer className="mt-16 bg-[#183b2b] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10">

        <div className="grid gap-10 sm:grid-cols-2">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold tracking-widest">
              PALINVEST
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
              Discover properties and find the right investment opportunity
              with a trusted real estate professional.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/90">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/65">
              <Link href="#categories" className="transition hover:text-white">
                Buy Properties
              </Link>

              <Link href="#categories" className="transition hover:text-white">
                Rent Properties
              </Link>

              <Link href="#categories" className="transition hover:text-white">
                Pre-selling
              </Link>

              <Link href="#discover" className="transition hover:text-white">
                Discover Properties
              </Link>
            </div>
          </div>

        </div>

        {/* Credits */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            © 2027 PALINVEST. All rights reserved.
          </p>

          <p className="mt-2 sm:mt-0">
            Developed by{" "}
            <a
              href="#"
              className="font-semibold text-white/80 transition hover:text-white"
            >
              Nowarie Studio
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}
