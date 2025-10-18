import { NextResponse } from "next/server"

// Simple forward geocoding via OpenStreetMap Nominatim (no API key).
// Note: Respect their usage policy. For production, add proper contact info to the User-Agent.
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q")
  if (!q) return NextResponse.json({ error: "Missing 'q' query parameter" }, { status: 400 })

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=5`
  const res = await fetch(url, {
    headers: { "User-Agent": "butcher-supply-demo/1.0 (contact: example@example.com)" },
    cache: "no-store",
  })
  if (!res.ok) return NextResponse.json({ error: "Geocoding failed" }, { status: res.status })
  const data = (await res.json()) as Array<{ display_name: string; lat: string; lon: string }>
  const results = data.map((d) => ({
    displayName: d.display_name,
    lat: Number.parseFloat(d.lat),
    lon: Number.parseFloat(d.lon),
  }))
  return NextResponse.json({ results })
}
