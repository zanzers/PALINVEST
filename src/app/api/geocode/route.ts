import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const address = request.nextUrl.searchParams.get("address");

  if (!address || address.trim().length < 3) {
    return NextResponse.json(
      { error: "Invalid address" },
      { status: 400 }
    );
  }

  try {
    const url = new URL(
      "https://nominatim.openstreetmap.org/search"
    );

    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("q", address);
    url.searchParams.set("limit", "1");
    url.searchParams.set("countrycodes", "ph");

    const response = await fetch(url, {
      headers: {
        "User-Agent": "PALINVEST/1.0 (Property Listing App)",
      },
    });

    if (!response.ok) {
      throw new Error("Geocoding service unavailable");
    }

    const data = await response.json();

    if (!data.length) {
      return NextResponse.json(
        { error: "Address not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      latitude: Number(data[0].lat),
      longitude: Number(data[0].lon),
      displayName: data[0].display_name,
    });

  } catch (error) {
    console.error("Geocoding error:", error);

    return NextResponse.json(
      { error: "Unable to locate address" },
      { status: 500 }
    );
  }
}