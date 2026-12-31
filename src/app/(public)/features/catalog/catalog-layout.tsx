import { CatalogLayout_Props } from "../features.type/features.type";




export default function CatalogLayout({children}: CatalogLayout_Props){

    return (
        <main className="min-h-screen bg-[#FAF9F6] text-[#252820">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </main>
    );
}