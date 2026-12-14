"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AMENITIES, MAX_AMENITIES } from "@/config/listingOptions";
import { cn } from "@/lib/utils";
import { fieldClass } from "@/types/GlobalTypes";
import { ListingsProps } from "@/types/ListingTypes";



export function AmenityPicker({ value, onChange, disabled, error }: ListingsProps) {

    const [custom, setCustom] = useState("");

    const remaining = AMENITIES.filter((a) => !value.some((v) => v.toLowerCase() === a.toLowerCase()));
    const full = value.length >= MAX_AMENITIES;

    function add(name: string) {
        const clean = name.trim();
        if (!clean || full) return;
        if (value.some((v) => v.toLowerCase() === clean.toLowerCase())) return;
        onChange([...value, clean]);
    }

    return (
        <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground">Amenities (optional)</p>

        {value.length > 0 && (
            <div className="flex flex-wrap gap-2">
            {value.map((a) => (
                <span
                key={a}
                className="inline-flex items-center gap-1 rounded-full border bg-muted/50 py-1 pl-3 pr-1.5 text-xs"
                >
                {a}
                <button
                    type="button"
                    aria-label={`Remove ${a}`}
                    disabled={disabled}
                    onClick={() => onChange(value.filter((v) => v !== a))}
                    className="flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
                >
                    <X className="size-3" />
                </button>
                </span>
            ))}
            </div>
        )}

        <div className="flex flex-col gap-2 sm:flex-row">
            <select
            className={cn(fieldClass, "h-10 text-foreground sm:w-56")}
            value=""
            disabled={disabled || full || remaining.length === 0}
            onChange={(e) => add(e.target.value)}
            aria-label="Add an amenity"
            >
            <option value="">+ Add amenity…</option>
            {remaining.map((a) => (
                <option key={a} value={a}>
                {a}
                </option>
            ))}
            </select>

            <div className="flex flex-1 gap-2">
            <input
                className={cn(fieldClass, "h-10 text-foreground")}
                value={custom}
                maxLength={40}
                disabled={disabled || full}
                placeholder="Or type your own"
                onChange={(e) => setCustom(e.target.value)}
                onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                e.preventDefault(); // Enter must not submit the whole form
                add(custom);
                setCustom("");
                }}
            />
            <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Add custom amenity"
                disabled={disabled || full || !custom.trim()}
                onClick={() => {
                add(custom);
                setCustom("");
                }}
            >
                <Plus />
            </Button>
            </div>
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    );
}