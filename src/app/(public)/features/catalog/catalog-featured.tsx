"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BedDouble, Bath, Maximize, MapPin, Heart, Star } from "lucide-react";
import { Property_Props } from "../features.type/features.type";



export function CatalogFeatured({ properties }: Property_Props) {

    const featured = properties.filter(
        (property) =>
        property.isFeatured === true &&
        Boolean(property.imageUrl?.trim()),
    );

    const [activeIndex, setActiveIndex] = useState(0);


    useEffect(() => {
        if (featured.length <= 1) return;

        const timer = setInterval(() => {
        setActiveIndex((current) => (current + 1) % featured.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [featured.length]);

    if (featured.length === 0) return null;

    const property = featured[activeIndex] ?? featured[0];
    const bedrooms = property.specifications.find((item) => item.specification.toLowerCase().includes("bed"));
    const bathrooms = property.specifications.find((item) => item.specification.toLowerCase().includes("bath"));



    return (
        <section className="py-6">
        <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B55]">
            Handpicked for you
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#263D32]">
            Featured Properties
            </h2>
        </div>

        <article className="relative h-[340px] overflow-hidden rounded-3xl bg-[#263D32]">

            <Image
            key={property.id}
            src={property.imageUrl!}
            alt={property.title}
            fill
            priority
            unoptimized
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

            <div className="absolute left-4 right-4 top-4 flex justify-between">
            <span className="flex items-center gap-1 rounded-full bg-[#A58B55] px-3 py-1.5 text-xs font-semibold text-white">
                <Star size={13} />
                Featured
            </span>

            <button
                type="button"
                aria-label="Add to favorites"
                className="grid size-9 place-items-center rounded-full bg-white/90 text-[#263D32]"
            >
                <Heart size={18} />
            </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <div className="mb-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-white/70">
                    {property.type}
                </p>

                <h3 className="text-xl font-bold leading-tight">
                    {property.title}
                </h3>

                {property.city && (
                    <p className="mt-2 flex items-center gap-1 text-sm text-white/80">
                    <MapPin size={14} />
                    {property.city}
                    </p>
                )}
                </div>

                <p className="shrink-0 text-lg font-bold">
                ₱{Number(property.price).toLocaleString("en-PH")}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-white/20 pt-3 text-xs text-white/90">
                {bedrooms && (
                <span className="flex items-center gap-1.5">
                    <BedDouble size={16} />
                    {bedrooms.value} Beds
                </span>
                )}

                {bathrooms && (
                <span className="flex items-center gap-1.5">
                    <Bath size={16} />
                    {bathrooms.value} Baths
                </span>
                )}

                {property.floorArea !== null && (
                <span className="flex items-center gap-1.5">
                    <Maximize size={16} />
                    {property.floorArea} sqm
                </span>
                )}
            </div>
            </div>
        </article>

        {featured.length > 1 && (
            <div className="mt-4 flex justify-center gap-2">
            {featured.map((item, index) => (
                <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show featured property ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                    activeIndex === index
                    ? "w-6 bg-[#263D32]"
                    : "w-2 bg-[#D5D3CA]"
                }`}
                />
            ))}
            </div>
        )}
        </section>
    );
}