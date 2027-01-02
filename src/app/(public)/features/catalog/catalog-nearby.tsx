"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { CatalogNearbyProps, Coordinates } from "../queries_type/queries_types";



function getDistance(origin: Coordinates,destination: Coordinates ) {

    const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
    const earthRadius = 6371;
    const latDifference = toRadians(destination.latitude - origin.latitude,);
    const lngDifference = toRadians( destination.longitude - origin.longitude);




    const a =
        Math.sin(latDifference / 2) ** 2 +
        Math.cos(toRadians(origin.latitude)) *
        Math.cos(toRadians(destination.latitude)) *
        Math.sin(lngDifference / 2) ** 2;

    return (
        earthRadius *
        2 *
        Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    );
    }

    const currencyFormatter = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
});

export function CatalogNearby({ properties, excludeIds = [],}: CatalogNearbyProps) {

    const [visitorLocation, setVisitorLocation] = useState<Coordinates | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function handleFindNearby() {
        if (!navigator.geolocation) {
        setError("Your browser does not support location services.");
        return;
        }

        setLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(

            (position) => {
                setVisitorLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                });

                setLoading(false);
            },
            () => {
                setError(
                "Location access was denied or unavailable. Please enable location services to find nearby properties.",
                );

                setLoading(false);
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000,
            },
        );
    }

    const excludedIds = new Set(excludeIds);

    const nearbyProperties = visitorLocation
        ? properties
            .filter(
            (property) =>
                property.latitude !== null &&
                property.longitude !== null &&
                !excludedIds.has(property.id),
            )
            .map((property) => ({
            ...property,
            distance: getDistance(visitorLocation, {
                latitude: property.latitude!,
                longitude: property.longitude!,
            }),
            }))
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 4)
        : [];

    return (
        <section className="space-y-5 py-8">
        <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
            Around your location
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            Nearby Properties
            </h2>

            <p className="mt-1 text-sm text-stone-500">
            Discover properties closest to you.
            </p>
        </div>

        {!visitorLocation && (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <Navigation size={22} />
            </div>

            <p className="mt-3 text-sm font-medium text-stone-800">
                Find properties near you
            </p>

            <p className="mt-1 text-xs text-stone-500">
                Share your location to discover nearby properties.
            </p>

            <button
                type="button"
                onClick={handleFindNearby}
                disabled={loading}
                className="mt-4 rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? "Finding properties..." : "Use My Location"}
            </button>

            {error && (
                <p className="mt-3 text-xs text-red-600">
                {error}
                </p>
            )}
            </div>
        )}

        {visitorLocation && nearbyProperties.length === 0 && (
            <p className="rounded-xl bg-stone-100 p-5 text-center text-sm text-stone-500">
            No nearby properties are available at the moment.
            </p>
        )}

        {visitorLocation && nearbyProperties.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
            {nearbyProperties.map((property) => (
                <article
                key={property.id}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
                >
                <div className="relative h-44 bg-stone-100">
                    {property.imageUrl ? (
                    <Image
                        src={property.imageUrl}
                        alt={property.title}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                    />
                    ) : (
                    <div className="flex h-full items-center justify-center text-xs text-stone-400">
                        No image available
                    </div>
                    )}

                    <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
                    <MapPin size={13} />
                    {property.distance.toFixed(1)} km away
                    </span>
                </div>

                <div className="space-y-2 p-4">
                    <span className="text-xs font-semibold capitalize text-emerald-700">
                    {property.type}
                    </span>

                    <h3 className="line-clamp-1 font-bold text-stone-900">
                    {property.title}
                    </h3>

                    <p className="flex items-center gap-1 text-xs text-stone-500">
                    <MapPin size={13} />
                    {property.city || "Location unavailable"}
                    </p>

                    <p className="pt-2 text-lg font-bold text-stone-900">
                    {currencyFormatter.format(property.price)}
                    </p>
                </div>
                </article>
            ))}
            </div>
        )}
        </section>
    );
}
