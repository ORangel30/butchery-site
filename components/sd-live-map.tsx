"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

export type SDLocation = {
  id: string
  name: string
  position: [number, number] // [lat, lng]
  address?: string
  phone?: string
}

const MapInner = dynamic(() => import("./sd-live-map-inner"), { ssr: false })

const ADDRESS = "1161 Cushman Ave, San Diego, CA 92110, United States"

export default function SDLiveMap() {
  const [locations, setLocations] = useState<SDLocation[] | null>(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(ADDRESS)}`, { cache: "no-store" })
        if (!res.ok) throw new Error("geocode failed")
        const { results } = (await res.json()) as { results: Array<{ displayName: string; lat: number; lon: number }> }
        const first = results[0]
        const locs: SDLocation[] = first
          ? [
              {
                id: "hq",
                name: "Butcher Supply HQ",
                position: [first.lat, first.lon],
                address: ADDRESS,
                phone: "(619) 276-6100",
              },
            ]
          : [
              {
                id: "sd-fallback",
                name: "Butcher Supply (San Diego area)",
                position: [32.7157, -117.1611],
                address: ADDRESS,
                phone: "(619) 276-6100",
              },
            ]
        if (!cancelled) setLocations(locs)
      } catch {
        if (!cancelled) {
          setLocations([
            {
              id: "sd-fallback",
              name: "Butcher Supply (San Diego area)",
              position: [32.7157, -117.1611],
              address: ADDRESS,
              phone: "(619) 276-6100",
            },
          ])
        }
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  // Render once we have locations; fall back to center if still loading
  return (
    <MapInner
      locations={locations ?? [{ id: "loading", name: "Loading…", position: [32.7157, -117.1611], address: ADDRESS }]}
    />
  )
}
