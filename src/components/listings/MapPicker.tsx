"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM } from "@/config/listingOptions";
import { MapProps } from "@/types/ListingTypes";
import { pinIcon } from "../../../public/assets/pinIcon/pinIcon";
import { round } from "@/lib/validation/MapValidate";





export default function MapPicker({ latitude, longitude, onChange, onAddressSelect }: MapProps) {

    
    const container = useRef<HTMLDivElement>(null);
    const map = useRef<L.Map | null>(null);
    const marker = useRef<L.Marker | null>(null);
    const onChangeRef = useRef(onChange);
    const onAddressSelectRef = useRef(onAddressSelect);
    const initial = useRef({ latitude, longitude });
    const requestId = useRef(0);


    const handleLocationSelected = async (lat: number, lng: number) => {
        const latitude = round(lat);
        const longitude = round(lng);
    

        onChangeRef.current(latitude, longitude);

        try {
            const currentRequest = ++requestId.current;

            const response = await fetch(`/api/reverse-geocode?lat=${latitude}&lng=${longitude}`);

            if (!response.ok) throw new Error("Address lookup failed");

            const data = await response.json();

            if(currentRequest !== requestId.current) return;

            onAddressSelectRef.current(data.address);

        } catch (error) {
            console.error("Address lookup failed:", error);
        }
    };


    useEffect(() => {
        onChangeRef.current = onChange;
        onAddressSelectRef.current = onAddressSelect;
    });



    useEffect(() => {

        if (!container.current || map.current) return;

        const { latitude: lat, longitude: lng } = initial.current;
        const hasPin = lat !== null && lng !== null;

        const instance = L.map(container.current, {
        center: hasPin ? [lat, lng] : MAP_DEFAULT_CENTER,
        zoom: hasPin ? 16 : MAP_DEFAULT_ZOOM,
        scrollWheelZoom: true,
        zoomControl: true,
        });

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(instance);

        instance.on("click", (e: L.LeafletMouseEvent) => { void handleLocationSelected(e.latlng.lat, e.latlng.lng)});

        map.current = instance;
        return () => {
        instance.remove();
        map.current = null;
        marker.current = null;
        };
    }, []);


    useEffect(() => {
        const instance = map.current;
        if (!instance) return;

        if (latitude === null || longitude === null) {
        marker.current?.remove();
        marker.current = null;
        return;
        }

        const position: L.LatLngExpression = [latitude, longitude];

        if (!marker.current) {
        const pin = L.marker(position, { icon: pinIcon, draggable: true }).addTo(instance);
        pin.on("dragend", () => {
            const p = pin.getLatLng();
            
            void handleLocationSelected(p.lat, p.lng);
        });

        marker.current = pin;
        } else {
        marker.current.setLatLng(position);
        }

        instance.panTo(position)
    }, [latitude, longitude]);

    return <div ref={container} className="relative isolate z-0 h-72 w-full overflow-hidden rounded-xl border" />;
    
    
  
}
