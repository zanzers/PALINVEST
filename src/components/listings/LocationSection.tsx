"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Crosshair, X, LoaderCircle} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SectionProps } from "@/types/ListingTypes";
import { Field, Section, inputClass } from "./FormSection";
import { cn } from "@/lib/utils";
import { round } from "@/lib/validation/MapValidate";



const MapPicker = dynamic(() => import("./MapPicker"), {
  ssr: false,
  loading: () => <div className="h-72 w-full animate-pulse rounded-xl bg-muted" />,
});


export function LocationSection({ draft, set, errors, disabled }: SectionProps) {

    const [locating, setLocating] = useState(false);
    const hasPin = draft.latitude !== null && draft.longitude !== null;
    const pinError = errors.latitude ?? errors.longitude;
    const [searchingAddress, setSearchingAddress] = useState(false);
    const searchTimeout = useRef<NodeJS.Timeout | null>(null);
    const searchRequest = useRef(0);

    function setPin(latitude: number, longitude: number) {
        set("latitude", latitude);
        set("longitude", longitude);
    }

    function useMyLocation() {
        if (!navigator.geolocation) return toast.error("Your browser can't share your location.");

        setLocating(true);
        navigator.geolocation.getCurrentPosition(
        (pos) => {
            setPin(round(pos.coords.latitude), round(pos.coords.longitude));
            setLocating(false);
        },
        () => {
            toast.error("Could not get your location. Click the map to drop the pin instead.");
            setLocating(false);
        },
        { enableHighAccuracy: true, timeout: 10_000 },
        );
    }

    async function searchAddress(address: string) {
        if (address.trim().length < 5) return;

        const requestId = ++searchRequest.current;

        setSearchingAddress(true);

        try {
            const response = await fetch( `/api/geocode?address=${encodeURIComponent(address)}`);

            if (!response.ok) throw new Error("Address not found");

            const data = await response.json();

 
            if (requestId !== searchRequest.current) return;

            setPin(data.latitude, data.longitude);

        } catch (error) {
            console.error("Address search failed:", error);
        } finally {
            if (requestId === searchRequest.current) {
            setSearchingAddress(false);
            }
        }
        }

    return (
        <Section title="Property location">

        <Field label="Address" error={errors.address} hint="Street, barangay and city">
            <div className="relative">
                <input
                className={cn(inputClass(errors.address), "pr-10")}
                value={draft.address}
                maxLength={200}
                disabled={disabled}
                placeholder="Sicsican Road, Puerto Princesa City"
                onChange={(e) => {
                    const address = e.target.value;

                    set("address", address);

                    if (searchTimeout.current) {
                    clearTimeout(searchTimeout.current);
                    }

                    searchTimeout.current = setTimeout(() => {
                    void searchAddress(address);
                    }, 1200);
                }}
                />

                {searchingAddress && (
                <LoaderCircle className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
                )}
            </div>

            {searchingAddress && (
                <p className="text-xs text-muted-foreground">
                Finding location on map...
                </p>
            )}
            </Field>

        <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Map pin</p>
            <div className="flex gap-1">
                <Button type="button" variant="ghost" size="sm" disabled={disabled || locating} onClick={useMyLocation}>
                <Crosshair /> {locating ? "Locating…" : "Use my location"}
                </Button>
                {hasPin && (
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={disabled}
                    onClick={() => {
                    set("latitude", null);
                    set("longitude", null);
                    }}
                >
                    <X /> Clear pin
                </Button>
                )}
            </div>
            </div>

            <MapPicker latitude={draft.latitude} longitude={draft.longitude} onChange={setPin} onAddressSelect={(address) => set("address", address)} />

            {pinError ? (
            <p className="text-xs text-red-600">{pinError}</p>
            ) : (
            <p className="text-[11px] text-muted-foreground">
                {hasPin
                ? `Pinned at ${draft.latitude}, ${draft.longitude}. Drag the pin to adjust it.`
                : "Click the map to drop a pin so buyers can find the property."}
            </p>
            )}
        </div>
        </Section>
    );
}