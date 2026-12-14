import { NextRequest, NextResponse } from "next/server"


export async function GET(request: NextRequest){

    const { searchParams } = new URL(request.url);

    const lat = Number(searchParams.get("lat"));
    const lng = Number(searchParams.get("lng"));


    if( !Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180 ){

        return NextResponse.json(
            { error: "Invalid coordinates"},
            { status: 400 }
        );
    }

    try{
        const url = new URL ( "https://nominatim.openstreetmap.org/reverse");

        url.searchParams.set("format", "jsonv2");
        url.searchParams.set("lat", String(lat));
        url.searchParams.set("lon", String(lng));
        url.searchParams.set("zoom", "18");
        url.searchParams.set("addressdetails", "1");

        const response = await fetch(url, {
            headers: {
                "User-Agent": "PALINVEST/1.0 (Property Listing App)",
            },
            next: { revalidate: 86400 },
            });

        if (!response.ok)  throw new Error("Geocoding service unavailable");
        

        const data = await response.json();

        if (!data.display_name) {
            return NextResponse.json(
                { error: "No address found for this location" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            address: data.display_name,
            latitude: data.lat,
            longitude: data.lon,
        });

    } catch (error) {
        console.error("Reverse geocoding error:", error);

        return NextResponse.json(
            { error: "Unable to retrieve address" },
            { status: 500 }
        );
    }
}