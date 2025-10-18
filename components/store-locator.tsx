"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { MapPin, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Location = {
  id: string
  name: string
  city: string
  state: string
  coords: { xPercent: number; yPercent: number } // relative to the map image
  mapsQuery: string
}

const LOCATIONS: Location[] = [
  {
    id: "sd",
    name: "Butcher Supply HQ",
    city: "San Diego",
    state: "CA",
    coords: { xPercent: 16, yPercent: 68 }, // Southwest corner area on USA map
    mapsQuery: "San Diego, CA",
  },
  {
    id: "la",
    name: "LA Pop-up (Monthly)",
    city: "Los Angeles",
    state: "CA",
    coords: { xPercent: 18.5, yPercent: 62.5 },
    mapsQuery: "Los Angeles, CA",
  },
  {
    id: "sf",
    name: "NorCal Partner",
    city: "San Francisco",
    state: "CA",
    coords: { xPercent: 18.5, yPercent: 54 },
    mapsQuery: "San Francisco, CA",
  },
]

export function StoreLocator() {
  const [active, setActive] = useState<string>(LOCATIONS[0].id)
  const activeLocation = useMemo(() => LOCATIONS.find((l) => l.id === active) ?? LOCATIONS[0], [active])

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="relative overflow-hidden lg:col-span-2">
        <div className="relative aspect-[16/9] w-full">
          {/* USA map background */}
          <Image
            src="/images/usa-map.png"
            alt="Map of the United States showing our locations"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 66vw, 100vw"
            priority={false}
          />
          {/* Pins */}
          {LOCATIONS.map((l) => {
            const isActive = active === l.id
            return (
              <button
                key={l.id}
                aria-label={`${l.name}, ${l.city} ${l.state}`}
                className={cn(
                  "group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none",
                  "focus:ring-2 focus:ring-rose-700",
                )}
                style={{
                  left: `${l.coords.xPercent}%`,
                  top: `${l.coords.yPercent}%`,
                }}
                onClick={() => setActive(l.id)}
              >
                {/* Pulse ring when active */}
                <span
                  className={cn(
                    "absolute inset-0 -z-10 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full",
                    "bg-rose-500/20 blur-[2px] opacity-0 transition-opacity",
                    isActive ? "opacity-100 animate-ping-slow" : "opacity-0",
                  )}
                  style={{ left: "50%", top: "50%" }}
                  aria-hidden="true"
                />
                <MapPin
                  className={cn(
                    "h-6 w-6 transition-transform",
                    isActive ? "text-rose-700 scale-110" : "text-zinc-800 scale-100",
                  )}
                />
              </button>
            )
          })}
        </div>
      </Card>
      {/* Details list */}
      <div className="space-y-3">
        {LOCATIONS.map((l) => {
          const isActive = active === l.id
          return (
            <button
              key={l.id}
              onClick={() => setActive(l.id)}
              className={cn(
                "w-full rounded-lg border p-4 text-left transition-colors hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-700",
                isActive ? "border-rose-700 bg-rose-50" : "bg-white",
              )}
              aria-current={isActive ? "true" : "false"}
            >
              <div className="font-medium">{l.name}</div>
              <div className="text-sm text-muted-foreground">
                {l.city}, {l.state}
              </div>
            </button>
          )
        })}
        <div className="rounded-lg border p-4 text-sm">
          Showing:
          <span className="ml-1 font-medium text-zinc-900">
            {activeLocation.name} — {activeLocation.city}, {activeLocation.state}
          </span>
          <div className="mt-3">
            <Button
              asChild
              variant="outline"
              className="border-rose-700 text-rose-700 hover:bg-rose-50 bg-transparent"
              aria-label={`Open ${activeLocation.city} in Google Maps`}
            >
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeLocation.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Open in Google Maps
              </a>
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Need another pickup spot? Tell us where—adding new locations based on demand.
        </p>
      </div>
    </div>
  )
}

/* Tailwind animation for the active pin pulse */
declare module "tailwindcss/types/config" {
  // no-op: just to avoid TS complaints if needed
}
