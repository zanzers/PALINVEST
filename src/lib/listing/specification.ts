export type SpecRow = { specification: string; value: string };

export const SPEC_KEYS = {
  bedrooms: "bedrooms",
  bathrooms: "bathrooms",
  furnished: "furnished",
  amenities: "amenities",
} as const;

const YES = "Yes";
const NO = "No";



type SpecInput = {
  bedrooms: number | null;
  bathrooms: number | null;
  furnished: boolean;
  amenities: string[];
};


export function toSpecRows(input: SpecInput): SpecRow[] {
    const rows: SpecRow[] = [];

    if (input.bedrooms !== null) rows.push({ specification: SPEC_KEYS.bedrooms, value: String(input.bedrooms) });
    if (input.bathrooms !== null) rows.push({ specification: SPEC_KEYS.bathrooms, value: String(input.bathrooms) });
    rows.push({ specification: SPEC_KEYS.furnished, value: input.furnished ? YES : NO });

    // duplicates are dropped, ignoring capitalization, because each amenity name is unique per listing
    const seen = new Set<string>();
    for (const raw of input.amenities) {
        const name = raw.trim();
        const key = name.toLowerCase();
        if (!name || seen.has(key)) continue;
        seen.add(key);
        rows.push({ specification: SPEC_KEYS.amenities, value: name });
    }

    return rows;
}

/** Rows read from the database -> the form's values (for the catalog and the edit page). */
export function fromSpecRows(rows: SpecRow[]): SpecInput {
    const find = (key: string) => rows.find((r) => r.specification === key)?.value;
    const toCount = (v: string | undefined) => (v === undefined || v === "" ? null : Number(v));

    return {
        bedrooms: toCount(find(SPEC_KEYS.bedrooms)),
        bathrooms: toCount(find(SPEC_KEYS.bathrooms)),
        furnished: find(SPEC_KEYS.furnished) === YES,
        amenities: rows.filter((r) => r.specification === SPEC_KEYS.amenities).map((r) => r.value),
    };
}