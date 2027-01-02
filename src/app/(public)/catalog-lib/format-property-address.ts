


export function formatPropertyAddress( address: string | null, city: string | null ): string {

    if (!address?.trim()) {
        return city?.trim() || "Location unavailable";
    }

    const parts = address
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);

    // Remove country name
    while (
        parts.length > 0 &&
        parts[parts.length - 1].toLowerCase() === "philippines"
    ) {
        parts.pop();
    }

    // Remove postal codes from the end
    while (
        parts.length > 0 &&
        /^\d{4}$/.test(parts[parts.length - 1])
    ) {
        parts.pop();
    }

    // Keep address components up to the city
    if (city?.trim()) {
        const cityIndex = parts.findIndex(
        (part) => part.toLowerCase() === city.trim().toLowerCase(),
        );

        if (cityIndex !== -1) {
        return parts.slice(0, cityIndex + 1).join(", ");
        }
    }

    return parts.join(", ") || city?.trim() || "Location unavailable";
}