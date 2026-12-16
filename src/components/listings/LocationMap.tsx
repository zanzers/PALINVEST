"use client";

import dynamic from "next/dynamic";

// Leaflet needs the browser, so the map is never rendered on the server
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="h-64 w-full animate-pulse rounded-xl bg-muted" />,
});

export function LocationMap({ latitude, longitude }: { latitude: number; longitude: number }) {
  return (
    <div className="space-y-2">
      <MapView latitude={latitude} longitude={longitude} />
      <a
        href={`https://www.google.com/maps?q=${latitude},${longitude}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        Open in Google Maps
      </a>
    </div>
  );
}